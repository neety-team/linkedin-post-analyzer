/**
 * FOTO DIARIA DE LAS LISTAS DE BREVO (2026-12-01).
 *
 * Brevo da el total de una lista hoy, pero no cuándo entró o salió cada uno. Para
 * tener altas y bajas por fecha en adelante, una vez al día se guarda el total de
 * las listas de la newsletter (`brevo_listas_diario`) y la pestaña Métricas resta
 * fotos. Lo anterior a la primera foto no se puede reconstruir.
 *
 * Listas: 15 (Recursos · Todos, la newsletter de los martes), 27 (Radar) y 28
 * (Avisos de mapas). Se cambian con BREVO_LISTAS_FOTO=15,27,28 sin desplegar.
 */
import pool from '../db';

const BREVO = 'https://api.brevo.com/v3';
export const LISTAS_POR_DEFECTO = [15, 27, 28];

export function listasDeLaFoto(env: string | undefined = process.env.BREVO_LISTAS_FOTO): number[] {
  const ls = (env || '')
    .split(',')
    .map((x) => Number(x.trim()))
    .filter((n) => Number.isInteger(n) && n > 0);
  return ls.length ? ls : LISTAS_POR_DEFECTO;
}

export interface FotoLista {
  lista: number;
  nombre: string | null;
  suscritos: number | null;
  unicos: number | null;
  bloqueados: number | null;
}

const num = (v: unknown): number | null => (typeof v === 'number' && Number.isFinite(v) ? v : null);

/** Lo que interesa de `GET /contacts/lists/{id}`. */
export function fotoDeRespuesta(lista: number, r: any): FotoLista {
  return {
    lista,
    nombre: typeof r?.name === 'string' ? r.name : null,
    suscritos: num(r?.totalSubscribers),
    unicos: num(r?.uniqueSubscribers),
    bloqueados: num(r?.totalBlacklisted),
  };
}

/** El día de hoy en Madrid, 'AAAA-MM-DD'. */
export function diaMadrid(d: Date = new Date()): string {
  return d.toLocaleDateString('en-CA', { timeZone: 'Europe/Madrid' });
}

type Fetcher = typeof fetch;

/** Lee las listas y guarda la foto de hoy (si ya la hay, la actualiza). */
export async function guardarFotoListas(
  opts: { fetcher?: Fetcher; listas?: number[]; hoy?: string } = {}
): Promise<{ guardadas: number; errores: string[] }> {
  if (!process.env.BREVO_API_KEY) return { guardadas: 0, errores: ['falta BREVO_API_KEY'] };
  const fetcher = opts.fetcher || fetch;
  const dia = opts.hoy || diaMadrid();
  const errores: string[] = [];
  let guardadas = 0;
  for (const lista of opts.listas || listasDeLaFoto()) {
    try {
      const res = await fetcher(`${BREVO}/contacts/lists/${lista}`, {
        headers: { 'api-key': process.env.BREVO_API_KEY || '', accept: 'application/json' },
        signal: AbortSignal.timeout(15000),
      });
      if (!res.ok) {
        errores.push(`lista ${lista}: Brevo ${res.status}`);
        continue;
      }
      const f = fotoDeRespuesta(lista, await res.json());
      await pool.query(
        `INSERT INTO brevo_listas_diario (dia, lista, nombre, suscritos, unicos, bloqueados, leido_at)
         VALUES ($1, $2, $3, $4, $5, $6, NOW())
         ON CONFLICT (dia, lista) DO UPDATE SET nombre = EXCLUDED.nombre, suscritos = EXCLUDED.suscritos,
           unicos = EXCLUDED.unicos, bloqueados = EXCLUDED.bloqueados, leido_at = NOW()`,
        [dia, f.lista, f.nombre, f.suscritos, f.unicos, f.bloqueados]
      );
      guardadas++;
    } catch (e: any) {
      errores.push(`lista ${lista}: ${e?.message || e}`);
    }
  }
  return { guardadas, errores };
}

/** ¿Falta la foto de hoy de alguna lista? */
async function faltaFotoDeHoy(listas: number[]): Promise<boolean> {
  const { rows } = await pool.query(
    `SELECT COUNT(DISTINCT lista)::int AS n FROM brevo_listas_diario WHERE dia = $1::date AND lista = ANY($2::int[])`,
    [diaMadrid(), listas]
  );
  return (rows[0]?.n ?? 0) < listas.length;
}

/**
 * El trabajo diario: cada 30 min mira si falta la foto de hoy y, si falta, la hace.
 * Así un reinicio no duplica nada y un fallo de Brevo se reintenta solo.
 */
export function startFotoListasBrevo(): void {
  if (!process.env.BREVO_API_KEY) {
    console.log('[listas-brevo] sin BREVO_API_KEY: no se guarda la foto diaria');
    return;
  }
  const tick = () => {
    void (async () => {
      const listas = listasDeLaFoto();
      if (!(await faltaFotoDeHoy(listas))) return;
      const r = await guardarFotoListas({ listas });
      if (r.errores.length) console.warn('[listas-brevo]', r.errores.join(' · '));
      else console.log(`[listas-brevo] foto de ${diaMadrid()}: ${r.guardadas} listas`);
    })().catch((e) => console.warn('[listas-brevo]', e?.message || e));
  };
  setTimeout(tick, 90_000);
  setInterval(tick, 30 * 60 * 1000);
}

export interface FilaFoto {
  dia: string;
  lista: number;
  nombre: string | null;
  suscritos: number | null;
  bloqueados: number | null;
}

export interface VariacionLista {
  lista: number;
  nombre: string | null;
  /** La foto de partida: la última antes del mes o, si no hay, la primera del mes. */
  desde: { dia: string; suscritos: number | null; bloqueados: number | null } | null;
  hasta: { dia: string; suscritos: number | null; bloqueados: number | null } | null;
  /** Suscritos al final menos al principio; null si no hay dos fotos. */
  variacion: number | null;
  /** Bloqueados (bajas y rebotes duros) al final menos al principio. */
  variacion_bloqueados: number | null;
  /** true si la primera foto es de dentro del mes: la variación no cubre el mes entero. */
  parcial: boolean;
}

/**
 * La variación de cada lista en el mes, de las fotos de `filas` (de cualquier fecha).
 * `desde`/`hasta` son el primer y el último día del mes, 'AAAA-MM-DD'.
 */
export function variacionDelMes(filas: FilaFoto[], listas: number[], desde: string, hasta: string): VariacionLista[] {
  return listas.map((lista) => {
    const deLista = filas.filter((f) => f.lista === lista).sort((a, b) => a.dia.localeCompare(b.dia));
    const antes = deLista.filter((f) => f.dia < desde);
    const dentro = deLista.filter((f) => f.dia >= desde && f.dia <= hasta);
    const inicio = antes.length ? antes[antes.length - 1] : dentro[0] || null;
    const fin = dentro.length ? dentro[dentro.length - 1] : null;
    const dos = !!inicio && !!fin && inicio.dia !== fin.dia;
    const resta = (a: number | null | undefined, b: number | null | undefined) => (dos && a != null && b != null ? a - b : null);
    const nombre = (fin || inicio)?.nombre ?? null;
    const foto = (f: FilaFoto | null) => (f ? { dia: f.dia, suscritos: f.suscritos, bloqueados: f.bloqueados } : null);
    return {
      lista,
      nombre,
      desde: foto(inicio),
      hasta: foto(fin),
      variacion: resta(fin?.suscritos, inicio?.suscritos),
      variacion_bloqueados: resta(fin?.bloqueados, inicio?.bloqueados),
      parcial: !antes.length,
    };
  });
}

/** Las fotos que hacen falta para el mes: la última anterior y todas las de dentro. */
export async function leerFotosDelMes(listas: number[], desde: string, hasta: string): Promise<FilaFoto[]> {
  const { rows } = await pool.query(
    `SELECT to_char(dia, 'YYYY-MM-DD') AS dia, lista, nombre, suscritos, bloqueados
       FROM brevo_listas_diario
      WHERE lista = ANY($1::int[])
        AND (dia BETWEEN $2::date AND $3::date
             OR dia = (SELECT MAX(d2.dia) FROM brevo_listas_diario d2
                        WHERE d2.lista = brevo_listas_diario.lista AND d2.dia < $2::date))`,
    [listas, desde, hasta]
  );
  return rows;
}
