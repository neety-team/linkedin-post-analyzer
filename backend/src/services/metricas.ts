/**
 * MÉTRICAS CONTRA OBJETIVOS (2026-12-01, diseño aprobado por Iker el 01/12/2026).
 *
 * La pestaña Métricas junta, por mes, lo que ya cuentan otras pantallas:
 *  - Impresiones: la misma cuenta que /api/accounts/impressions-monthly
 *    (services/impresionesGanadas.ts).
 *  - Visitas a neety.com desde LinkedIn: PostHog (visitasWeb.ts). Sustituyen desde
 *    el 04/12/2026 a los clics al enlace de la analítica Premium, que se quedaban
 *    muy cortos (noviembre: 1.138 visitas con el UTM de un post frente a 187 clics).
 *  - Leads, altas a newsletter/Radar/mapas y solicitudes de demo: la web
 *    (conversionesWeb.ts), con el mismo cruce que la pantalla Cuentas.
 *  - Newsletter: apertura real y clic único de cada correo, como la página
 *    Newsletter (metricasNewsletter.ts).
 *  - Altas y bajas de las listas de Brevo: la foto diaria (listasBrevo.ts).
 *
 * Lo de arriba son funciones puras (se prueban sin base de datos); lo de abajo,
 * la lectura y el montaje.
 */
import pool from '../db';
import { impresionesGanadas } from './impresionesGanadas';
import { leerDemos, leerLeads, type Demos, type ResumenDemos } from './conversionesWeb';
import { leerVisitas, POSTHOG_DESDE, type Visitas, type ResumenVisitas } from './visitasWeb';
import { leerLeadsCombinados } from './conversionesEventos';
import { listarCorreos } from './newsletter';
import { conversionesDeEnviados } from './metricasNewsletter';
import { leerFotosDelMes, listasDeLaFoto, variacionDelMes, type VariacionLista } from './listasBrevo';

// ── Catálogo ──────────────────────────────────────────────────────────────────

export type Unidad = 'numero' | 'porcentaje';

export interface DefMetrica {
  clave: string;
  nombre: string;
  unidad: Unidad;
  /** 'min': hay que llegar (≥). 'max': no hay que pasarse (≤). */
  sentido: 'min' | 'max';
  /** Se acumula a lo largo del mes: tiene sentido el ritmo. Las tasas, no. */
  acumula: boolean;
  /** De dónde sale, en una línea. */
  fuente: string;
  /** Qué dice la tarjeta cuando el objetivo está sin fijar. */
  sin_objetivo?: string;
}

export const METRICAS: DefMetrica[] = [
  { clave: 'impresiones', nombre: 'Impresiones en LinkedIn', unidad: 'numero', sentido: 'min', acumula: true,
    fuente: 'Las cuentas gestionadas: la cifra oficial de LinkedIn en las conectadas y la reconstruida en las manuales' },
  { clave: 'visitas_web', nombre: 'Visitas a neety.com desde LinkedIn', unidad: 'numero', sentido: 'min', acumula: true,
    fuente: 'PostHog: visitas que llegan desde LinkedIn en el mes, sin los mensajes privados de los comerciales',
    sin_objetivo: 'Objetivo sin fijar hasta tener dos meses de dato' },
  { clave: 'leads', nombre: 'Leads de la web con permiso', unidad: 'numero', sentido: 'min', acumula: true,
    fuente: 'Personas nuevas que dejan el correo en neety.com con la casilla marcada' },
  { clave: 'altas', nombre: 'Altas a newsletter, Radar y mapas', unidad: 'numero', sentido: 'min', acumula: true,
    fuente: 'Leads de la web cuyo recurso es la newsletter, el Radar o los mapas' },
  { clave: 'altas_newsletter', nombre: 'Altas a la newsletter de los martes', unidad: 'numero', sentido: 'min', acumula: true,
    fuente: 'Leads de la web cuyo recurso es la newsletter' },
  { clave: 'demos_solicitudes', nombre: 'Solicitudes de demo desde contenido', unidad: 'numero', sentido: 'min', acumula: true,
    fuente: 'Demos que la web atribuye a LinkedIn orgánico, newsletter y recursos' },
  { clave: 'demos_con_hora', nombre: 'Demos con hora', unidad: 'numero', sentido: 'min', acumula: true,
    fuente: 'Solicitudes de demo que ya tienen reunión puesta (oportunidades)' },
  { clave: 'nl_apertura', nombre: 'Apertura real de la newsletter', unidad: 'porcentaje', sentido: 'min', acumula: false,
    fuente: 'Media de los correos enviados en el mes, ponderada por entregados (sin las aperturas de Apple)' },
  { clave: 'nl_clic', nombre: 'Clic único de la newsletter', unidad: 'porcentaje', sentido: 'min', acumula: false,
    fuente: 'Personas distintas que pulsan sobre entregados, media ponderada de los correos del mes' },
  { clave: 'nl_bajas', nombre: 'Bajas de la newsletter', unidad: 'numero', sentido: 'max', acumula: true,
    fuente: 'Suma de las bajas de los correos enviados en el mes',
    sin_objetivo: 'Sin objetivo: se vigila que no suba' },
];

export const CLAVES_METRICAS = METRICAS.map((m) => m.clave);

// ── Fechas ────────────────────────────────────────────────────────────────────

const RE_MES = /^(\d{4})-(0[1-9]|1[0-2])$/;
export const esMes = (s: unknown): s is string => typeof s === 'string' && RE_MES.test(s);

const dos = (n: number) => String(n).padStart(2, '0');

/** Las partes de una fecha en Madrid. */
export function partesMadrid(d: Date): { dia: string; mes: string; d: number; hora: number; minuto: number } {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
    })
      .formatToParts(d)
      .map((x) => [x.type, x.value])
  );
  return { dia: `${p.year}-${p.month}-${p.day}`, mes: `${p.year}-${p.month}`, d: Number(p.day), hora: Number(p.hour), minuto: Number(p.minute) };
}

export function diasDelMes(mes: string): number {
  const [a, m] = mes.split('-').map(Number);
  return new Date(Date.UTC(a, m, 0)).getUTCDate();
}

export interface RangoMes {
  mes: string;
  desde: string;
  /** Último día del mes. */
  hasta: string;
  /** Hasta donde hay datos: hoy si el mes está en curso, el último día si ya pasó. */
  hasta_datos: string;
  estado: 'pasado' | 'en_curso' | 'futuro';
  /** Parte del mes ya transcurrida (0-1) en el mes en curso; 1 si pasó, 0 si no ha empezado. */
  avance: number;
}

export function rangoDelMes(mes: string, ahora: Date = new Date()): RangoMes {
  const dias = diasDelMes(mes);
  const desde = `${mes}-01`;
  const hasta = `${mes}-${dos(dias)}`;
  const hoy = partesMadrid(ahora);
  if (mes < hoy.mes) return { mes, desde, hasta, hasta_datos: hasta, estado: 'pasado', avance: 1 };
  if (mes > hoy.mes) return { mes, desde, hasta, hasta_datos: hasta, estado: 'futuro', avance: 0 };
  const avance = (hoy.d - 1 + (hoy.hora + hoy.minuto / 60) / 24) / dias;
  return { mes, desde, hasta, hasta_datos: hoy.dia, estado: 'en_curso', avance: Math.min(1, Math.max(0, avance)) };
}

/** 'AAAA-MM-DD' + n días. */
export function sumarDias(dia: string, n: number): string {
  const [a, m, d] = dia.split('-').map(Number);
  const t = new Date(Date.UTC(a, m - 1, d + n));
  return `${t.getUTCFullYear()}-${dos(t.getUTCMonth() + 1)}-${dos(t.getUTCDate())}`;
}

/** El lunes de la semana de un día. */
export function lunesDe(dia: string): string {
  const [a, m, d] = dia.split('-').map(Number);
  const dow = new Date(Date.UTC(a, m - 1, d)).getUTCDay(); // 0 domingo
  return sumarDias(dia, -((dow + 6) % 7));
}

export interface Semana {
  lunes: string;
  domingo: string;
  /** Hasta donde se piden datos: el domingo o, si la semana está en curso, hoy. */
  hasta_datos: string;
  en_curso: boolean;
}

/** Las `n` semanas (de lunes a domingo) que acaban en la que contiene `ref`, sin pasar de `hoy`. */
export function semanasHasta(ref: string, hoy: string, n = 8): Semana[] {
  const fin = ref > hoy ? hoy : ref;
  const ultimoLunes = lunesDe(fin);
  const out: Semana[] = [];
  for (let i = n - 1; i >= 0; i--) {
    const lunes = sumarDias(ultimoLunes, -7 * i);
    const domingo = sumarDias(lunes, 6);
    const enCurso = domingo >= hoy;
    out.push({ lunes, domingo, hasta_datos: enCurso ? hoy : domingo, en_curso: enCurso });
  }
  return out;
}

// ── Objetivos ─────────────────────────────────────────────────────────────────

export interface FilaObjetivo {
  metrica: string;
  /** 'AAAA-MM' (vale desde ese mes) o 'defecto'. */
  mes: string;
  valor: number | null;
  cambiado_por: string | null;
  cambiado_at: string | null;
}

/** El objetivo que vale en `mes`: la fila más reciente que no sea posterior; si no, la de 'defecto'. */
export function objetivoDelMes(filas: FilaObjetivo[], metrica: string, mes: string): FilaObjetivo | null {
  const deMetrica = filas.filter((f) => f.metrica === metrica);
  const conMes = deMetrica.filter((f) => esMes(f.mes) && f.mes <= mes).sort((a, b) => b.mes.localeCompare(a.mes));
  return conMes[0] || deMetrica.find((f) => f.mes === 'defecto') || null;
}

/** Valida lo que llega a PUT /api/metricas/objetivos. Devuelve el motivo si no vale. */
export function validarObjetivo(b: any): { metrica: string; mes: string; valor: number | null } | string {
  if (!b || typeof b !== 'object') return 'Falta el cuerpo';
  const def = METRICAS.find((m) => m.clave === b.metrica);
  if (!def) return `Métrica desconocida: usa una de ${CLAVES_METRICAS.join(', ')}`;
  const mes = b.mes == null ? 'defecto' : b.mes;
  if (mes !== 'defecto' && !esMes(mes)) return 'El mes va como AAAA-MM o «defecto»';
  if (b.valor !== null && (typeof b.valor !== 'number' || !Number.isFinite(b.valor) || b.valor < 0)) {
    return 'El valor es un número positivo o null (sin fijar)';
  }
  if (def.unidad === 'porcentaje' && b.valor !== null && b.valor > 1) {
    return 'Los porcentajes van en tanto por uno: 0.35 es un 35 %';
  }
  return { metrica: def.clave, mes, valor: b.valor };
}

// ── Tarjetas ──────────────────────────────────────────────────────────────────

export type EstadoRitmo = 'cumplido' | 'delante' | 'detras' | 'no_cumplido' | 'sin_objetivo' | 'sin_dato';

export interface Evaluacion {
  /** valor / objetivo (puede pasar de 1). */
  avance: number | null;
  /** Lo que tocaría llevar a esta altura del mes (solo métricas que se acumulan y mes en curso). */
  esperado: number | null;
  estado: EstadoRitmo;
}

export function evaluar(valor: number | null, objetivo: number | null, def: Pick<DefMetrica, 'sentido' | 'acumula'>, rango: Pick<RangoMes, 'estado' | 'avance'>): Evaluacion {
  if (valor == null) return { avance: null, esperado: null, estado: 'sin_dato' };
  if (objetivo == null) return { avance: null, esperado: null, estado: 'sin_objetivo' };
  const avance = objetivo > 0 ? valor / objetivo : null;
  const cumple = def.sentido === 'min' ? valor >= objetivo : valor <= objetivo;
  // Las tasas y los meses cerrados se juzgan contra el objetivo tal cual.
  if (!def.acumula || rango.estado !== 'en_curso') {
    return { avance, esperado: null, estado: cumple ? 'cumplido' : 'no_cumplido' };
  }
  const esperado = objetivo * rango.avance;
  if (def.sentido === 'min') {
    if (valor >= objetivo) return { avance, esperado, estado: 'cumplido' };
    return { avance, esperado, estado: valor >= esperado ? 'delante' : 'detras' };
  }
  // 'max': vamos bien mientras no pasemos del ritmo que toca.
  if (valor > objetivo) return { avance, esperado, estado: 'no_cumplido' };
  return { avance, esperado, estado: valor <= esperado ? 'delante' : 'detras' };
}

export interface Tarjeta {
  clave: string;
  nombre: string;
  unidad: Unidad;
  sentido: 'min' | 'max';
  fuente: string;
  valor: number | null;
  /** Por qué no hay valor, si no lo hay. */
  sin_dato: string | null;
  objetivo: { valor: number | null; desde: string; cambiado_por: string | null; cambiado_at: string | null } | null;
  sin_objetivo: string | null;
  evaluacion: Evaluacion;
  /** Detalle opcional (por ejemplo, de cuántos correos sale la media). */
  nota: string | null;
}

export function montarTarjeta(
  def: DefMetrica,
  valor: number | null,
  sinDato: string | null,
  filas: FilaObjetivo[],
  rango: RangoMes,
  nota: string | null = null
): Tarjeta {
  const fila = objetivoDelMes(filas, def.clave, rango.mes);
  const objetivo = fila ? { valor: fila.valor, desde: fila.mes, cambiado_por: fila.cambiado_por, cambiado_at: fila.cambiado_at } : null;
  return {
    clave: def.clave,
    nombre: def.nombre,
    unidad: def.unidad,
    sentido: def.sentido,
    fuente: def.fuente,
    valor,
    sin_dato: valor == null ? sinDato || 'sin dato' : null,
    objetivo,
    sin_objetivo: objetivo?.valor == null ? def.sin_objetivo || 'Objetivo sin fijar' : null,
    evaluacion: evaluar(valor, objetivo?.valor ?? null, def, rango),
    nota,
  };
}

// ── Embudo ────────────────────────────────────────────────────────────────────

export interface PasoEmbudo {
  clave: string;
  nombre: string;
  valor: number | null;
  /** Si el paso no tiene dato: por qué y qué falta conectar. */
  sin_dato: string | null;
  /** % sobre el último paso anterior que sí tiene dato (0-1). */
  pct: number | null;
  /** El paso sobre el que se calcula `pct`. */
  sobre: string | null;
}

// Los clics al enlace de LinkedIn ya no son un paso (04/12/2026): se quedaban muy
// por debajo de las visitas que de verdad llegan con su UTM.
export function montarEmbudo(v: {
  impresiones: number | null;
  visitas: number | null;
  /** Por qué no hay visitas, si no las hay. */
  sin_visitas?: string | null;
  leads: number | null;
  solicitudes: number | null;
  con_hora: number | null;
}): PasoEmbudo[] {
  const pasos: Omit<PasoEmbudo, 'pct' | 'sobre'>[] = [
    { clave: 'impresiones', nombre: 'Impresiones', valor: v.impresiones, sin_dato: v.impresiones == null ? 'sin dato de LinkedIn' : null },
    { clave: 'visitas', nombre: 'Visitas a neety.com', valor: v.visitas, sin_dato: v.visitas == null ? v.sin_visitas || 'sin dato de PostHog' : null },
    { clave: 'leads', nombre: 'Leads', valor: v.leads, sin_dato: v.leads == null ? 'sin dato: la web no ha contestado' : null },
    { clave: 'solicitudes', nombre: 'Solicitudes de demo', valor: v.solicitudes, sin_dato: v.solicitudes == null ? 'sin dato: la web no ha contestado' : null },
    { clave: 'con_hora', nombre: 'Demos con hora', valor: v.con_hora, sin_dato: v.con_hora == null ? 'sin dato: la web no ha contestado' : null },
    { clave: 'celebrada', nombre: 'Demo celebrada', valor: null, sin_dato: 'sin dato, el CRM no guarda el post' },
  ];
  let anterior: { nombre: string; valor: number } | null = null;
  return pasos.map((p) => {
    let pct: number | null = null;
    let sobre: string | null = null;
    if (p.valor != null && anterior) {
      pct = anterior.valor > 0 ? p.valor / anterior.valor : null;
      sobre = anterior.nombre;
    }
    if (p.valor != null) anterior = { nombre: p.nombre, valor: p.valor };
    return { ...p, pct, sobre };
  });
}

// ── Newsletter ────────────────────────────────────────────────────────────────

export interface CorreoMes {
  id: string;
  clave: string;
  numero: number | null;
  fecha: string;
  hora: string | null;
  asunto: string;
  remitente: string;
  listas: number[] | null;
  entregados: number | null;
  apertura_real: number | null;
  clic: number | null;
  bajas: number | null;
  demos: number | null;
  /** true / false contra el objetivo del mes; null si no hay dato u objetivo. */
  cumple_apertura: boolean | null;
  cumple_clic: boolean | null;
}

export interface ResumenNewsletter {
  correos: CorreoMes[];
  entregados: number;
  apertura_media: number | null;
  clic_medio: number | null;
  bajas: number | null;
  demos: number | null;
}

/**
 * Los correos enviados en el mes y sus medias. Las medias van PONDERADAS por
 * entregados (aperturas reales / entregados de todos): un envío de 17 personas
 * no pesa lo mismo que uno de 195.
 */
export function resumirNewsletter(
  enviados: any[],
  conversiones: ({ demos: number | null } | undefined)[],
  rango: Pick<RangoMes, 'desde' | 'hasta'>,
  objetivos: { apertura: number | null; clic: number | null }
): ResumenNewsletter {
  const correos: CorreoMes[] = [];
  let entregados = 0;
  let aperturas = 0;
  let personas = 0;
  let bajas: number | null = null;
  let demos: number | null = null;
  enviados.forEach((c, i) => {
    if (!c?.fecha || c.fecha < rango.desde || c.fecha > rango.hasta) return;
    const m = c.metricas || null;
    const d = conversiones[i]?.demos ?? null;
    const ent = m?.entregados ?? null;
    if (m && ent) {
      entregados += ent;
      aperturas += m.aperturas_reales ?? 0;
      personas += m.personas ?? 0;
    }
    if (m && m.bajas != null) bajas = (bajas ?? 0) + m.bajas;
    if (d != null) demos = (demos ?? 0) + d;
    const ap = m?.apertura_real ?? null;
    const cl = m?.clic ?? null;
    correos.push({
      id: c.id,
      clave: c.clave,
      numero: c.numero ?? null,
      fecha: c.fecha,
      hora: c.hora ? String(c.hora).slice(0, 5) : null,
      asunto: c.asunto || '',
      remitente: c.remitente || '',
      listas: Array.isArray(c.listas) ? c.listas : null,
      entregados: ent,
      apertura_real: ap,
      clic: cl,
      bajas: m?.bajas ?? null,
      demos: d,
      cumple_apertura: ap == null || objetivos.apertura == null ? null : ap >= objetivos.apertura,
      cumple_clic: cl == null || objetivos.clic == null ? null : cl >= objetivos.clic,
    });
  });
  correos.sort((a, b) => a.fecha.localeCompare(b.fecha) || (a.hora || '').localeCompare(b.hora || ''));
  return {
    correos,
    entregados,
    apertura_media: entregados > 0 ? aperturas / entregados : null,
    clic_medio: entregados > 0 ? personas / entregados : null,
    bajas,
    demos,
  };
}

// ── Posts ─────────────────────────────────────────────────────────────────────

export interface PostMes {
  id: string;
  cuenta: string;
  publicado: string;
  /** false si se publicó antes del mes y trajo demos en este. */
  del_mes: boolean;
  pilar: string | null;
  gancho: string;
  url: string | null;
  impresiones: number | null;
  /** Visitas a neety.com en el mes con el UTM de este post (PostHog); null si no hay dato de PostHog. */
  visitas: number | null;
  solicitudes: number;
  con_hora: number;
}

/** Por demos (solicitudes y luego con hora), después visitas y después impresiones. */
export function ordenarPorDemos(posts: PostMes[]): PostMes[] {
  return [...posts].sort(
    (a, b) =>
      b.solicitudes - a.solicitudes ||
      b.con_hora - a.con_hora ||
      (b.visitas ?? -1) - (a.visitas ?? -1) ||
      (b.impresiones ?? -1) - (a.impresiones ?? -1)
  );
}

// ── Altas por recurso ─────────────────────────────────────────────────────────

/** Las claves de `por_recurso` que cuentan como alta a cada cosa. */
export const RECURSOS_ALTA = ['newsletter', 'radar', 'mapas'] as const;

export function altasDe(porRecurso: Record<string, number> | null | undefined): { total: number; newsletter: number; radar: number; mapas: number } | null {
  if (!porRecurso) return null;
  const n = (k: string) => Number(porRecurso[k] ?? 0) || 0;
  return { total: n('newsletter') + n('radar') + n('mapas'), newsletter: n('newsletter'), radar: n('radar'), mapas: n('mapas') };
}

// ══ Lectura y montaje ══════════════════════════════════════════════════════════

export async function leerObjetivos(): Promise<FilaObjetivo[]> {
  const { rows } = await pool.query(
    `SELECT metrica, mes, valor::float8 AS valor, cambiado_por, cambiado_at FROM objetivos_metricas`
  );
  return rows.map((r) => ({
    metrica: r.metrica,
    mes: r.mes,
    valor: r.valor == null ? null : Number(r.valor),
    cambiado_por: r.cambiado_por ?? null,
    cambiado_at: r.cambiado_at ? new Date(r.cambiado_at).toISOString() : null,
  }));
}

export async function guardarObjetivo(o: { metrica: string; mes: string; valor: number | null }, quien: string): Promise<FilaObjetivo> {
  const { rows } = await pool.query(
    `INSERT INTO objetivos_metricas (metrica, mes, valor, cambiado_por, cambiado_at) VALUES ($1, $2, $3, $4, NOW())
     ON CONFLICT (metrica, mes) DO UPDATE SET valor = EXCLUDED.valor, cambiado_por = EXCLUDED.cambiado_por, cambiado_at = NOW()
     RETURNING metrica, mes, valor::float8 AS valor, cambiado_por, cambiado_at`,
    [o.metrica, o.mes, o.valor, quien]
  );
  const r = rows[0];
  return { metrica: r.metrica, mes: r.mes, valor: r.valor == null ? null : Number(r.valor), cambiado_por: r.cambiado_por, cambiado_at: new Date(r.cambiado_at).toISOString() };
}

const AMBITO = `c.is_managed = TRUE AND p.linkedin_post_id <> 'DEMO_LIVE_POST' AND p.deleted_from_linkedin_at IS NULL`;

async function leerPosts(desde: string, hasta: string, ids: string[]): Promise<any[]> {
  const { rows } = await pool.query(
    `SELECT p.id, c.name AS cuenta, p.published_at, p.pillar, p.hook_text, LEFT(p.content_text, 160) AS texto,
            p.post_url, p.impressions_count,
            (p.published_at >= $1::date) AS del_mes
       FROM posts p JOIN creators c ON c.id = p.creator_id
      WHERE ${AMBITO}
        AND ((p.published_at >= $1::date AND p.published_at < $2::date + interval '1 day') OR p.id = ANY($3::uuid[]))
      ORDER BY p.published_at`,
    [desde, hasta, ids]
  );
  return rows;
}

const primeraLinea = (s: string | null | undefined) => (s || '').split('\n').map((x) => x.trim()).find(Boolean) || '';
const mensajeError = (e: unknown) => (e instanceof Error ? e.message : String(e));

function errorDeFuente(x: { configurado: boolean; error?: string } | any): string | null {
  if (!x) return 'sin respuesta';
  if (x.configurado === false) return 'falta conectar la web (LANDING_ANALYZER_TOKEN)';
  if (x.error) return `la web: ${x.error}`;
  return null;
}

/** Por qué no hay visitas de PostHog, o null si las hay. */
export function errorDeVisitas(x: Visitas | null, rango: Pick<RangoMes, 'estado' | 'hasta'>): string | null {
  if (rango.estado === 'futuro') return 'el mes no ha empezado';
  if (rango.hasta < POSTHOG_DESDE) return 'sin dato: PostHog mide neety.com desde el 07/11/2026';
  if (!x) return 'sin respuesta de PostHog';
  if (x.configurado === false) return 'sin dato, falta la clave de PostHog (POSTHOG_API_KEY)';
  if ('error' in x) return `PostHog: ${x.error}`;
  return null;
}

/** La línea de detalle de la tarjeta de visitas. */
export function notaVisitas(v: ResumenVisitas, rango: Pick<RangoMes, 'desde'>): string {
  // Con punto de millar también en las de 4 cifras (es-ES no lo pone en 1073).
  const miles = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const partes = [`${miles(v.personas)} personas`, `${miles(v.desde_posts)} con el enlace de un post`];
  if (rango.desde < POSTHOG_DESDE) partes.push('PostHog mide desde el 07/11');
  return partes.join(' · ');
}

export interface RespuestaMetricas {
  mes: string;
  rango: RangoMes;
  generado_at: string;
  puedo_editar: boolean;
  avisos: string[];
  tarjetas: Tarjeta[];
  embudo: PasoEmbudo[];
  tendencia: {
    semanas: { lunes: string; domingo: string; en_curso: boolean; impresiones: number | null; leads: number | null; altas: number | null; solicitudes: number | null }[];
    error: string | null;
  };
  posts: { lista: PostMes[]; sin_casar: number | null; visitas_sin_casar: number | null; leads_por_pilar: Record<string, number> | null; leads_linkedin: number | null; error: string | null };
  newsletter: ResumenNewsletter & { objetivo_apertura: number | null; objetivo_clic: number | null; error: string | null };
  altas: { newsletter: number; radar: number; mapas: number; total: number } | null;
  listas_brevo: { listas: VariacionLista[]; error: string | null };
}

/** Lo que devuelve GET /api/metricas?mes=AAAA-MM. Cada fuente que falla deja su hueco y su aviso. */
export async function construirMetricas(mes: string, opts: { ahora?: Date; puedoEditar?: boolean } = {}): Promise<RespuestaMetricas> {
  const ahora = opts.ahora || new Date();
  const rango = rangoDelMes(mes, ahora);
  const hoy = partesMadrid(ahora).dia;
  const avisos: string[] = [];
  const { desde, hasta_datos } = rango;
  const futuro = rango.estado === 'futuro';

  const sinPostHog = futuro || rango.hasta < POSTHOG_DESDE;
  const [objetivos, impresiones, visitas, demos, leadsWeb] = await Promise.all([
    leerObjetivos().catch((e) => { avisos.push(`Objetivos: ${mensajeError(e)}`); return [] as FilaObjetivo[]; }),
    futuro ? Promise.resolve(null) : impresionesGanadas({ desde, hasta: hasta_datos, unidad: 'month' })
      .then((ps) => ps.find((p) => p.periodo === mes)?.impressions ?? 0)
      .catch((e) => { avisos.push(`Impresiones: ${mensajeError(e)}`); return null; }),
    sinPostHog ? Promise.resolve(null) : leerVisitas(desde, hasta_datos).catch((e): Visitas => ({ configurado: true, error: mensajeError(e) })),
    futuro ? Promise.resolve(null) : leerDemos(desde, hasta_datos).catch((e): Demos => ({ configurado: true, error: mensajeError(e) })),
    futuro ? Promise.resolve(null) : leerLeads(desde, hasta_datos)
      .then((w) => leerLeadsCombinados(desde, hasta_datos, w))
      .catch((e) => { avisos.push(`Leads: ${mensajeError(e)}`); return null; }),
  ]);

  const demosOk: Extract<Demos, { current: ResumenDemos }> | null = demos && 'current' in demos ? demos : null;
  const errDemos = futuro ? 'el mes no ha empezado' : errorDeFuente(demos);
  if (!futuro && errDemos) avisos.push(`Demos: ${errDemos}`);
  const leadsOk = leadsWeb && !leadsWeb.error_web ? leadsWeb : null;
  const errLeads = futuro ? 'el mes no ha empezado' : leadsWeb?.error_web ? `la web: ${leadsWeb.error_web}` : leadsWeb ? null : 'sin respuesta';
  if (!futuro && errLeads) avisos.push(`Leads: ${errLeads}`);
  const altas = leadsOk ? altasDe(leadsOk.current.por_recurso) : null;
  const visitasOk = visitas && 'current' in visitas ? visitas : null;
  const errVisitas = errorDeVisitas(visitas, rango);
  if (!sinPostHog && errVisitas) avisos.push(`Visitas: ${errVisitas}`);

  // Newsletter
  const objApertura = objetivoDelMes(objetivos, 'nl_apertura', mes)?.valor ?? null;
  const objClic = objetivoDelMes(objetivos, 'nl_clic', mes)?.valor ?? null;
  let newsletter: RespuestaMetricas['newsletter'];
  try {
    const { enviados } = await listarCorreos();
    const delMes = enviados.filter((c: any) => c.fecha && c.fecha >= rango.desde && c.fecha <= rango.hasta);
    const conv = delMes.length ? await conversionesDeEnviados(delMes).catch(() => []) : [];
    newsletter = { ...resumirNewsletter(delMes, conv, rango, { apertura: objApertura, clic: objClic }), objetivo_apertura: objApertura, objetivo_clic: objClic, error: null };
  } catch (e) {
    avisos.push(`Newsletter: ${mensajeError(e)}`);
    newsletter = { correos: [], entregados: 0, apertura_media: null, clic_medio: null, bajas: null, demos: null, objetivo_apertura: objApertura, objetivo_clic: objClic, error: mensajeError(e) };
  }
  const sinCorreos = newsletter.correos.length ? null : 'sin correos enviados este mes';

  const def = (k: string) => METRICAS.find((m) => m.clave === k)!;
  const fut = futuro ? 'el mes no ha empezado' : null;
  const tarjetas: Tarjeta[] = [
    montarTarjeta(def('impresiones'), impresiones, fut || 'no se ha podido leer', objetivos, rango),
    montarTarjeta(def('visitas_web'), visitasOk ? visitasOk.current.visitas : null, errVisitas, objetivos, rango,
      visitasOk ? notaVisitas(visitasOk.current, rango) : null),
    montarTarjeta(def('leads'), leadsOk ? leadsOk.current.web : null, errLeads, objetivos, rango),
    montarTarjeta(def('altas'), altas ? altas.total : null, errLeads, objetivos, rango,
      altas ? `Newsletter ${altas.newsletter} · Radar ${altas.radar} · mapas ${altas.mapas}` : null),
    montarTarjeta(def('altas_newsletter'), altas ? altas.newsletter : null, errLeads, objetivos, rango),
    montarTarjeta(def('demos_solicitudes'), demosOk ? demosOk.current.solicitudes : null, errDemos, objetivos, rango),
    montarTarjeta(def('demos_con_hora'), demosOk ? demosOk.current.oportunidades : null, errDemos, objetivos, rango),
    montarTarjeta(def('nl_apertura'), newsletter.apertura_media, fut || sinCorreos || 'sin métricas de Brevo', objetivos, rango,
      newsletter.correos.length ? `${newsletter.correos.length} correos, ${newsletter.entregados.toLocaleString('es-ES')} entregados` : null),
    montarTarjeta(def('nl_clic'), newsletter.clic_medio, fut || sinCorreos || 'sin métricas de Brevo', objetivos, rango),
    montarTarjeta(def('nl_bajas'), newsletter.bajas, fut || sinCorreos || 'sin métricas de Brevo', objetivos, rango),
  ];

  const embudo = montarEmbudo({
    impresiones,
    visitas: visitasOk ? visitasOk.current.visitas : null,
    sin_visitas: errVisitas,
    leads: leadsOk ? leadsOk.current.web : null,
    solicitudes: demosOk ? demosOk.current.solicitudes : null,
    con_hora: demosOk ? demosOk.current.oportunidades : null,
  });

  // Qué post trae qué
  let posts: RespuestaMetricas['posts'];
  try {
    const porPost = demosOk ? demosOk.por_post : {};
    const visitasPost = visitasOk ? visitasOk.por_post : {};
    const ids = [...new Set([...Object.keys(porPost), ...Object.keys(visitasPost)])];
    const filas = futuro ? [] : await leerPosts(desde, hasta_datos, ids);
    const lista = ordenarPorDemos(
      filas.map((r) => ({
        id: r.id,
        cuenta: r.cuenta || '',
        publicado: new Date(r.published_at).toISOString(),
        del_mes: !!r.del_mes,
        pilar: r.pillar ?? null,
        gancho: primeraLinea(r.hook_text) || primeraLinea(r.texto),
        url: r.post_url ?? null,
        impresiones: r.impressions_count == null ? null : Number(r.impressions_count),
        visitas: visitasOk ? visitasPost[r.id]?.visitas ?? 0 : null,
        solicitudes: porPost[r.id]?.solicitudes ?? 0,
        con_hora: porPost[r.id]?.oportunidades ?? 0,
      }))
    );
    const linkedin = leadsOk?.current.origenes?.linkedin;
    posts = {
      lista,
      sin_casar: demosOk ? demosOk.sin_casar : null,
      visitas_sin_casar: visitasOk ? visitasOk.sin_casar : null,
      leads_por_pilar: linkedin ? linkedin.detalle : null,
      leads_linkedin: linkedin ? linkedin.total : null,
      error: errDemos,
    };
  } catch (e) {
    avisos.push(`Posts: ${mensajeError(e)}`);
    posts = { lista: [], sin_casar: null, visitas_sin_casar: null, leads_por_pilar: null, leads_linkedin: null, error: mensajeError(e) };
  }

  // Tendencia de 8 semanas, terminando en la del final del mes (o en la de hoy).
  const semanas = semanasHasta(rango.hasta, hoy, 8);
  let tendencia: RespuestaMetricas['tendencia'];
  try {
    const imp = await impresionesGanadas({ desde: semanas[0].lunes, hasta: semanas[semanas.length - 1].domingo, unidad: 'week' });
    const porSemana = await Promise.all(
      semanas.map(async (s) => {
        const [d, w] = await Promise.all([
          leerDemos(s.lunes, s.hasta_datos).catch((): Demos => ({ configurado: true, error: 'fallo' })),
          leerLeads(s.lunes, s.hasta_datos).then((x) => leerLeadsCombinados(s.lunes, s.hasta_datos, x)).catch(() => null),
        ]);
        const l = w && !w.error_web ? w : null;
        return {
          lunes: s.lunes,
          domingo: s.domingo,
          en_curso: s.en_curso,
          impresiones: imp.find((p) => p.periodo === s.lunes)?.impressions ?? 0,
          leads: l ? l.current.web : null,
          altas: l ? altasDe(l.current.por_recurso)?.total ?? null : null,
          solicitudes: 'current' in d ? d.current.solicitudes : null,
        };
      })
    );
    tendencia = { semanas: porSemana, error: null };
  } catch (e) {
    avisos.push(`Tendencia: ${mensajeError(e)}`);
    tendencia = { semanas: [], error: mensajeError(e) };
  }

  // Altas y bajas de las listas de Brevo, de la foto diaria.
  let listasBrevo: RespuestaMetricas['listas_brevo'];
  try {
    const listas = listasDeLaFoto();
    const fotos = await leerFotosDelMes(listas, rango.desde, rango.hasta);
    listasBrevo = { listas: variacionDelMes(fotos, listas, rango.desde, rango.hasta), error: null };
  } catch (e) {
    listasBrevo = { listas: [], error: mensajeError(e) };
  }

  return {
    mes,
    rango,
    generado_at: ahora.toISOString(),
    puedo_editar: !!opts.puedoEditar,
    avisos,
    tarjetas,
    embudo,
    tendencia,
    posts,
    newsletter,
    altas,
    listas_brevo: listasBrevo,
  };
}
