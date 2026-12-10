/**
 * MÉTRICAS (2026-12-01): el contenido contra sus objetivos, por mes. Se llega por
 * el selector LinkedIn / Newsletter / Métricas de la cabecera, como la Newsletter.
 *
 * `?m=2026-11` elige el mes (por defecto, el de hoy en Madrid). Todo sale de
 * GET /api/metricas, que también leen las rutinas con API_TOKEN. El lápiz de los
 * objetivos solo sale cuando el backend dice `puedo_editar` (el mismo criterio
 * que aprobar correos), nunca por lo que elija el navegador.
 */
import { useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useApi } from '../hooks/useApi';
import CanalSelector from '../components/CanalSelector';
import TarjetaObjetivo from '../components/metricas/TarjetaObjetivo';
import Embudo from '../components/metricas/Embudo';
import Tendencia from '../components/metricas/Tendencia';
import { PostsQueTraen, LeadsPorPilar } from '../components/metricas/PostsQueTraen';
import NewsletterCorreos from '../components/metricas/NewsletterCorreos';
import ListasBrevo from '../components/metricas/ListasBrevo';
import type { RespuestaMetricas, Tarjeta } from '../components/metricas/tipos';
import { mesDeHoy, mesDeParam, mesVecino, tituloMes } from '../utils/calendarioMes';
import { diaCorto } from '../utils/metricas';

const GRUPOS: { titulo: string; claves: string[] }[] = [
  { titulo: 'LinkedIn', claves: ['impresiones', 'visitas_web'] },
  { titulo: 'Web', claves: ['leads', 'altas', 'altas_newsletter', 'demos_solicitudes', 'demos_con_hora'] },
  { titulo: 'Newsletter', claves: ['nl_apertura', 'nl_clic', 'nl_bajas'] },
];

const BOTON = 'inline-flex items-center justify-center h-9 rounded-full border border-border bg-bg-card text-text-primary text-[13px] font-semibold hover:border-text-muted transition-colors';

function Seccion({ id, titulo, subtitulo, children }: { id: string; titulo: string; subtitulo?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="space-y-4 min-w-0">
      <div>
        <h2 id={id} className="font-display text-xl sm:text-2xl font-semibold text-text-primary">
          {titulo}
        </h2>
        {subtitulo && <p className="text-[13px] text-text-muted">{subtitulo}</p>}
      </div>
      {children}
    </section>
  );
}

function estadoMes(d: RespuestaMetricas): string {
  const r = d.rango;
  if (r.estado === 'futuro') return 'Este mes aún no ha empezado';
  if (r.estado === 'pasado') return 'Mes cerrado';
  const [, , dia] = r.hasta_datos.split('-').map(Number);
  const dias = Number(r.hasta.slice(8, 10));
  return `Mes en curso · día ${dia} de ${dias} (${Math.round(r.avance * 100)} % del mes)`;
}

export default function Metricas() {
  const [params] = useSearchParams();
  const hoy = mesDeHoy();
  const mes = mesDeParam(params.get('m'), hoy);
  const datos = useApi<RespuestaMetricas>(`/api/metricas?mes=${mes}`);
  const tituloRef = useRef<HTMLHeadingElement>(null);
  // Mientras llega el mes nuevo se sigue viendo el anterior, atenuado.
  const d = datos.data;
  const cargandoOtro = datos.loading && d && d.mes !== mes;
  const porClave = new Map<string, Tarjeta>((d?.tarjetas || []).map((t) => [t.clave, t]));
  const enCurso = d?.rango.estado === 'en_curso';
  const enlaceMes = (m: string) => `?m=${m}`;

  return (
    <div className="space-y-10 min-w-0">
      <header className="space-y-4">
        <CanalSelector actual="metricas" />
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[13px] text-text-muted">El contenido contra sus objetivos</p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-text-primary">Métricas</h1>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="sm:text-right">
              <p ref={tituloRef} className="font-display text-xl font-semibold text-text-primary" aria-live="polite">
                {tituloMes(mes)}
              </p>
              {d && d.mes === mes && <p className="text-[12px] text-text-muted">{estadoMes(d)}</p>}
            </div>
            <nav className="flex items-center gap-1.5" aria-label="Cambiar de mes">
              <Link to={enlaceMes(mesVecino(mes, -1))} className={`${BOTON} w-9`} aria-label={`Mes anterior: ${tituloMes(mesVecino(mes, -1))}`}>
                <span aria-hidden="true">‹</span>
              </Link>
              <Link to={enlaceMes(hoy)} className={`${BOTON} px-4`} aria-current={mes === hoy ? 'date' : undefined}>
                Este mes
              </Link>
              <Link to={enlaceMes(mesVecino(mes, 1))} className={`${BOTON} w-9`} aria-label={`Mes siguiente: ${tituloMes(mesVecino(mes, 1))}`}>
                <span aria-hidden="true">›</span>
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {datos.loading && !d && <p className="text-sm text-text-muted">Leyendo las métricas de {tituloMes(mes).toLowerCase()}… (la web y Brevo pueden tardar unos segundos)</p>}
      {datos.error && <p className="text-sm text-danger">No se han podido cargar: {datos.error}</p>}

      {d && (
        <div className={`space-y-10 transition-opacity ${cargandoOtro ? 'opacity-50' : ''}`} aria-busy={!!cargandoOtro}>
          {d.avisos.length > 0 && (
            <div role="status" className="rounded-xl border border-warning/40 bg-warning/10 px-4 py-3 text-[13px] text-warning space-y-0.5">
              <p className="font-semibold">Algunas fuentes no han contestado; esas cifras salen sin dato:</p>
              <ul className="list-disc pl-5">
                {d.avisos.map((a) => (
                  <li key={a} className="break-words">{a}</li>
                ))}
              </ul>
            </div>
          )}

          <Seccion
            id="m-objetivos"
            titulo="Contra objetivo"
            subtitulo={
              enCurso
                ? 'La raya negra de cada barra es lo que tocaría llevar hoy si el mes fuera a ritmo constante.'
                : 'Cada métrica contra el objetivo de su mes.'
            }
          >
            <div className="space-y-6">
              {GRUPOS.map((g) => (
                <div key={g.titulo} className="space-y-2.5">
                  <h3 className="text-[12px] font-semibold uppercase tracking-wide text-text-muted">{g.titulo}</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {g.claves
                      .map((k) => porClave.get(k))
                      .filter((t): t is Tarjeta => !!t)
                      .map((t) => (
                        <TarjetaObjetivo key={t.clave} t={t} mes={d.mes} enCurso={!!enCurso} puedoEditar={d.puedo_editar} onCambio={datos.refetch} />
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </Seccion>

          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 lg:gap-8">
            <Seccion id="m-embudo" titulo="El embudo del mes" subtitulo="Cada paso con su % sobre el anterior que tiene dato. Los punteados aún no se miden.">
              <div className="bg-bg-card border border-border rounded-xl p-4 sm:p-5">
                <Embudo pasos={d.embudo} />
              </div>
            </Seccion>

            <Seccion
              id="m-tendencia"
              titulo="Últimas 8 semanas"
              subtitulo={
                d.tendencia.semanas.length
                  ? `Del ${diaCorto(d.tendencia.semanas[0].lunes)} al ${diaCorto(d.tendencia.semanas[d.tendencia.semanas.length - 1].domingo)}, de lunes a domingo. La barra clara es la semana en curso.`
                  : undefined
              }
            >
              {d.tendencia.error ? (
                <p className="text-[14px] text-danger">No se ha podido leer: {d.tendencia.error}</p>
              ) : (
                <div className="[&>div]:xl:grid-cols-2">
                  <Tendencia semanas={d.tendencia.semanas} />
                </div>
              )}
            </Seccion>
          </div>

          <Seccion id="m-posts" titulo="Qué post trae qué" subtitulo="Los posts del mes por las demos que la web casa con cada uno, con sus impresiones y las visitas a neety.com que trae su enlace (PostHog).">
            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] gap-4 items-start">
              <PostsQueTraen posts={d.posts.lista} sinCasar={d.posts.sin_casar} visitasSinCasar={d.posts.visitas_sin_casar} error={d.posts.error} />
              <LeadsPorPilar porPilar={d.posts.leads_por_pilar} total={d.posts.leads_linkedin} />
            </div>
          </Seccion>

          <Seccion id="m-newsletter" titulo="Newsletter correo a correo">
            <NewsletterCorreos nl={d.newsletter} mes={d.mes} />
          </Seccion>

          <Seccion id="m-listas" titulo="Listas de Brevo" subtitulo="Altas y bajas del mes, de la foto diaria de cada lista.">
            <ListasBrevo listas={d.listas_brevo.listas} error={d.listas_brevo.error} />
          </Seccion>
        </div>
      )}
    </div>
  );
}
