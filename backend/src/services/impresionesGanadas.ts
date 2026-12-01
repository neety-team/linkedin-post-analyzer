// IMPRESIONES GANADAS POR PERIODO (sacado de /api/accounts/impressions-monthly el
// 2026-12-01 para que la pestaña Métricas use EXACTAMENTE la misma cuenta, por mes y
// por semana). Los comentarios de cada regla siguen aquí, junto al SQL.
import pool from '../db';

export type Unidad = 'month' | 'week';

export interface PuntoImpresiones {
  /** 'AAAA-MM' por mes; 'AAAA-MM-DD' (el lunes) por semana. */
  periodo: string;
  impressions: number;
  posts: number;
}

export interface OpcionesImpresiones {
  /** 'AAAA-MM-DD'. Se redondea al principio del mes o de la semana que lo contiene. */
  desde: string;
  /** 'AAAA-MM-DD'. Se redondea al final del mes o de la semana que lo contiene. */
  hasta: string;
  unidad?: Unidad;
  creatorId?: string | null;
  incluirManual?: boolean;
}

export async function impresionesGanadas(o: OpcionesImpresiones): Promise<PuntoImpresiones[]> {
  // La unidad va en el SQL: solo puede ser una de las dos de la lista.
  const unidad: Unidad = o.unidad === 'week' ? 'week' : 'month';
  const paso = unidad === 'week' ? `interval '1 week'` : `interval '1 month'`;
  const formato = unidad === 'week' ? 'YYYY-MM-DD' : 'YYYY-MM';
  const creatorId = o.creatorId || null;

  // El interruptor de cuentas manuales tiene que llegar TAMBIEN aqui. Sin
  // esto, apagarlo bajaba los totales de arriba pero dejaba intacta la barra
  // de "Impressions per month": dos numeros que se contradicen en la misma
  // pantalla, que es justo lo que el interruptor existia para evitar.
  const incluirManual = o.incluirManual !== false;
  const filtroManual = incluirManual ? '' : ' AND is_manual IS NOT TRUE';

  const params: any[] = [];
  let scopeSql = `p.creator_id IN (SELECT id FROM creators WHERE is_managed = TRUE${filtroManual})`;
  if (creatorId) {
    params.push(creatorId);
    scopeSql = `p.creator_id = $${params.length}`;
  }

  params.push(o.desde, o.hasta);
  const startIdx = params.length - 1;
  const endIdx = params.length;
  // ⭐ IMPRESIONES GANADAS EN CADA MES (Iker, 2026-09-17). Antes era la suma
  // de las impresiones DE POR VIDA de los posts publicados ese mes, y un mes
  // cerrado seguia subiendo. Ahora: cada post aporta a un mes lo que crecio
  // entre dos lecturas suyas (snapshots de la primera semana + lecturas
  // periodicas despues), y el crecimiento cae en el mes de la lectura.
  //  - MAX acumulado y no el valor a pelo: Unipile devuelve ceros a ratos y
  //    un 0 seguido del valor real contaria el post dos veces.
  //  - La primera lectura cuenta entera solo si se hizo en la primera semana
  //    del post (post seguido desde que nacio). Si no, es una linea base: un
  //    post de 2025 no "gana" hoy toda su vida.
  //  - Septiembre de 2026 incluye lo que crecieron desde mayo los posts que
  //    estuvieron congelados (no hay lecturas intermedias para repartirlo).
  // ⭐⭐ CUENTAS CONECTADAS: la cifra OFICIAL de LinkedIn (impresiones diarias
  // de Content analytics, tabla creator_daily_impressions). La reconstruccion
  // de abajo queda SOLO para las cuentas manuales, que no tienen pagina que
  // leer: se quedaba entre un 10% y un 15% corta por mes y metia en
  // septiembre lo acumulado desde mayo.
  const oficialParams: any[] = [o.desde, o.hasta];
  let oficialScope = `c.is_managed = TRUE AND c.unipile_account_id IS NOT NULL AND c.is_manual IS NOT TRUE`;
  if (creatorId) {
    oficialParams.push(creatorId);
    oficialScope += ` AND c.id = $3`;
  }
  const { rows: oficial } = await pool.query(
    `SELECT to_char(date_trunc('${unidad}', d.day), '${formato}') AS periodo,
            SUM(d.impressions)::bigint AS impressions
       FROM creator_daily_impressions d
       JOIN creators c ON c.id = d.creator_id
      WHERE ${oficialScope}
        AND d.day >= date_trunc('${unidad}', $1::date)
        AND d.day < date_trunc('${unidad}', $2::date) + ${paso}
      GROUP BY 1`,
    oficialParams
  );

  const { rows } = await pool.query(
    `WITH posts_todos AS (
       SELECT p.id, p.published_at, p.creator_id
         FROM posts p
        WHERE ${scopeSql}
          AND p.published_at IS NOT NULL
          AND p.linkedin_post_id <> 'DEMO_LIVE_POST'
          AND p.deleted_from_linkedin_at IS NULL
     ),
     posts_ambito AS (
       SELECT pt.id, pt.published_at
         FROM posts_todos pt
         JOIN creators c ON c.id = pt.creator_id
        WHERE c.is_manual = TRUE
     ),
     lecturas AS (
       SELECT s.post_id, s.captured_at, COALESCE(s.impressions_count, 0) AS imp
         FROM post_snapshots s JOIN posts_ambito pa ON pa.id = s.post_id
       UNION ALL
       SELECT r.post_id, r.captured_at, COALESCE(r.impressions_count, 0)
         FROM post_metric_readings r JOIN posts_ambito pa ON pa.id = r.post_id
     ),
     acumulado AS (
       SELECT l.post_id, l.captured_at, pa.published_at,
              MAX(l.imp) OVER w AS imp_max,
              ROW_NUMBER() OVER w AS rn
         FROM lecturas l JOIN posts_ambito pa ON pa.id = l.post_id
       WINDOW w AS (PARTITION BY l.post_id ORDER BY l.captured_at
                    ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)
     ),
     deltas AS (
       SELECT captured_at,
              CASE WHEN rn = 1
                THEN CASE WHEN captured_at <= published_at + INTERVAL '8 days' THEN imp_max ELSE 0 END
                ELSE imp_max - LAG(imp_max) OVER (PARTITION BY post_id ORDER BY rn)
              END AS ganadas
         FROM acumulado
     ),
     por_periodo AS (
       SELECT date_trunc('${unidad}', captured_at) AS periodo, SUM(ganadas)::bigint AS impressions
         FROM deltas
        WHERE captured_at >= date_trunc('${unidad}', $${startIdx}::date)
          AND captured_at < date_trunc('${unidad}', $${endIdx}::date) + ${paso}
        GROUP BY 1
     ),
     publicados AS (
       SELECT date_trunc('${unidad}', published_at) AS periodo, COUNT(*)::int AS posts
         FROM posts_todos
        WHERE published_at >= date_trunc('${unidad}', $${startIdx}::date)
          AND published_at < date_trunc('${unidad}', $${endIdx}::date) + ${paso}
        GROUP BY 1
     )
     SELECT to_char(COALESCE(m.periodo, pb.periodo), '${formato}') AS periodo,
            COALESCE(m.impressions, 0)::bigint AS impressions,
            COALESCE(pb.posts, 0)::int AS posts
       FROM por_periodo m
       FULL JOIN publicados pb ON pb.periodo = m.periodo
      ORDER BY COALESCE(m.periodo, pb.periodo) ASC`,
    params
  );
  const porPeriodo = new Map<string, PuntoImpresiones>();
  for (const r of rows) porPeriodo.set(r.periodo, { periodo: r.periodo, impressions: Number(r.impressions), posts: r.posts });
  for (const x of oficial) {
    const p = porPeriodo.get(x.periodo) || { periodo: x.periodo, impressions: 0, posts: 0 };
    p.impressions += Number(x.impressions);
    porPeriodo.set(x.periodo, p);
  }
  return [...porPeriodo.values()].sort((a, b) => a.periodo.localeCompare(b.periodo));
}
