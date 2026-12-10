/**
 * VISITAS A NEETY.COM DESDE LINKEDIN, leídas de PostHog (2026-12-04).
 *
 * Por qué: los clics al enlace de la analítica Premium de LinkedIn se quedan muy
 * cortos. En noviembre de 2026 PostHog vio 1.138 visitas que llegaban con el UTM
 * de un post, y la analítica Premium contó 187 clics. Desde el 04/12 el embudo,
 * la tarjeta de LinkedIn y «Qué post trae qué» usan estas visitas.
 *
 * Qué cuenta:
 *  - Visita = sesión distinta de PostHog con al menos una página vista en neety.com.
 *  - Desde LinkedIn = llega con utm_source=linkedin (menos los mensajes privados de
 *    los comerciales, utm_medium=dm, igual que la atribución de demos de la web) o,
 *    sin UTM, con LinkedIn como web de origen (www.linkedin.com, la app de
 *    Android `com.linkedin.android` o lnkd.in).
 *  - Por post: las de utm_medium=post, casadas con su post por utm_campaign y
 *    utm_content con `buscarPost` (la misma regla que las demos).
 *  - Las visitas son del mes en que ocurren, aunque el post sea anterior.
 *
 * PostHog recoge neety.com desde el 07/11/2026: antes no hay dato.
 *
 * Entorno: POSTHOG_API_KEY (clave personal con permiso de lectura de consultas),
 * POSTHOG_PROJECT_ID (339546 por defecto) y POSTHOG_HOST (https://eu.posthog.com).
 * Sin la clave, `configurado: false` y la pantalla lo dice: nunca un 0 inventado.
 */
import { buscarPost, esValorUtm } from './conversionesWeb';

const HOST = () => (process.env.POSTHOG_HOST || 'https://eu.posthog.com').replace(/\/$/, '');
const PROYECTO = () => process.env.POSTHOG_PROJECT_ID || '339546';
const CLAVE = () => process.env.POSTHOG_API_KEY || '';
const CACHE_MS = 10 * 60 * 1000;

/** El primer día con datos de neety.com en PostHog. */
export const POSTHOG_DESDE = '2026-11-07';

export interface VisitasPorPublicacion {
  campana: string;
  cuenta: string | null;
  visitas: number;
  personas: number;
}

export interface ResumenVisitas {
  /** Sesiones desde LinkedIn (sin mensajes privados). */
  visitas: number;
  personas: number;
  /** De ellas, las que llegan con el UTM de un post (utm_medium=post). */
  desde_posts: number;
  por_publicacion: VisitasPorPublicacion[];
}

export type Visitas =
  | { configurado: false }
  | { configurado: true; error: string }
  | { configurado: true; current: ResumenVisitas; por_post: Record<string, { visitas: number; personas: number; campana: string }>; sin_casar: number };

const cache = new Map<string, { t: number; v: Visitas }>();

const fecha = (x: string) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(x)) throw new Error(`Fecha no válida: ${x}`);
  return x;
};

// Las condiciones comunes. Las fechas son días de Madrid, `hasta` incluido.
function filtro(desde: string, hasta: string): string {
  return `event = '$pageview'
    AND properties.$host = 'neety.com'
    AND timestamp >= toDateTime('${fecha(desde)} 00:00:00', 'Europe/Madrid')
    AND timestamp < toDateTime('${fecha(hasta)} 00:00:00', 'Europe/Madrid') + INTERVAL 1 DAY`;
}

const DESDE_LINKEDIN = `(
    (lower(properties.utm_source) = 'linkedin' AND coalesce(lower(properties.utm_medium), '') != 'dm')
    OR (properties.utm_source IS NULL
        AND (properties.$referring_domain ILIKE '%linkedin%' OR properties.$referring_domain = 'lnkd.in'))
  )`;

export function consultaTotal(desde: string, hasta: string): string {
  return `SELECT count(DISTINCT properties.$session_id) AS visitas, count(DISTINCT person_id) AS personas
    FROM events
   WHERE ${filtro(desde, hasta)} AND ${DESDE_LINKEDIN}`;
}

export function consultaPorPublicacion(desde: string, hasta: string): string {
  return `SELECT lower(properties.utm_campaign) AS campana, lower(properties.utm_content) AS cuenta,
         count(DISTINCT properties.$session_id) AS visitas, count(DISTINCT person_id) AS personas
    FROM events
   WHERE ${filtro(desde, hasta)}
     AND lower(properties.utm_source) = 'linkedin' AND lower(properties.utm_medium) = 'post'
   GROUP BY campana, cuenta
   ORDER BY visitas DESC
   LIMIT 500`;
}

async function hogql(query: string): Promise<any[][]> {
  const res = await fetch(`${HOST()}/api/projects/${PROYECTO()}/query/`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${CLAVE()}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ query: { kind: 'HogQLQuery', query } }),
    signal: AbortSignal.timeout(20000),
  });
  if (!res.ok) throw new Error(`PostHog respondió ${res.status}`);
  const d = (await res.json()) as any;
  if (!Array.isArray(d?.results)) throw new Error('PostHog: respuesta sin datos');
  return d.results;
}

/** Junta las filas de PostHog por publicación (campaña|cuenta), ya en minúsculas. */
export function leerFilasPublicacion(filas: any[][]): VisitasPorPublicacion[] {
  const out: VisitasPorPublicacion[] = [];
  for (const [campana, cuenta, visitas, personas] of filas) {
    out.push({
      campana: campana ? String(campana) : '',
      cuenta: cuenta ? String(cuenta) : null,
      visitas: Number(visitas) || 0,
      personas: Number(personas) || 0,
    });
  }
  return out;
}

export async function leerVisitas(desde: string, hasta: string): Promise<Visitas> {
  if (!CLAVE()) return { configurado: false };
  const clave = `${desde}:${hasta}`;
  const hit = cache.get(clave);
  if (hit && Date.now() - hit.t < CACHE_MS) return hit.v;
  let v: Visitas;
  try {
    const [total, filas] = await Promise.all([hogql(consultaTotal(desde, hasta)), hogql(consultaPorPublicacion(desde, hasta))]);
    const porPublicacion = leerFilasPublicacion(filas);
    const porPost: Record<string, { visitas: number; personas: number; campana: string }> = {};
    let sinCasar = 0;
    for (const f of porPublicacion) {
      const id = esValorUtm(f.campana) ? await buscarPost(f.campana, f.cuenta, hasta) : null;
      if (!id) {
        sinCasar += f.visitas;
        continue;
      }
      const prev = porPost[id];
      porPost[id] = {
        campana: f.campana,
        visitas: (prev?.visitas ?? 0) + f.visitas,
        personas: (prev?.personas ?? 0) + f.personas,
      };
    }
    v = {
      configurado: true,
      current: {
        visitas: Number(total[0]?.[0]) || 0,
        personas: Number(total[0]?.[1]) || 0,
        desde_posts: porPublicacion.reduce((s, f) => s + f.visitas, 0),
        por_publicacion: porPublicacion,
      },
      por_post: porPost,
      sin_casar: sinCasar,
    };
  } catch (err: any) {
    v = { configurado: true, error: err?.name === 'TimeoutError' ? 'PostHog no contesta' : String(err?.message || err) };
    // Los errores no se guardan: el siguiente intento vuelve a preguntar.
    return v;
  }
  cache.set(clave, { t: Date.now(), v });
  return v;
}
