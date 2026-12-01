import { Fragment, useCallback, useId, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react';
import { ACTORES, type Diagrama, type Paso } from './datos';
import { rutasEscritorio, rutasMovil, type Caja, type Trazado } from './rutas';

/**
 * Un diagrama de la cadena de montaje (2026-12-01).
 *
 * ESCRITORIO (1180 px o más): carriles de quién actúa (filas) por días o etapas
 * (columnas). Las tarjetas son HTML y las flechas un SVG encima, calculado con
 * la posición real de cada tarjeta (rutas.ts): si cambia el ancho o la fuente,
 * se vuelven a trazar.
 *
 * MÓVIL: una sola columna, por días o etapas, con el carril en cada tarjeta.
 * Se dibujan las flechas entre tarjetas seguidas; las demás se dicen debajo de
 * la tarjeta («Sigue en»). Los bucles van por el margen izquierdo.
 *
 * Colores: los tokens del tema (index.css), así se leen igual en claro y en
 * oscuro. Las flechas de la cadena en gris; los bucles, en azul y discontinuos.
 */

const HUECO = 26; // pasillo entre columnas, en px
const COLOR_FLUJO = 'var(--color-text-muted)';
const COLOR_BUCLE = 'var(--color-linkedin)';

// Por debajo de este ancho las seis columnas no caben con el texto legible: se apila.
const consulta = '(min-width: 1180px)';
function useAncho(): boolean {
  return useSyncExternalStore(
    (avisar) => {
      const m = window.matchMedia(consulta);
      m.addEventListener('change', avisar);
      return () => m.removeEventListener('change', avisar);
    },
    () => window.matchMedia(consulta).matches,
    () => true,
  );
}

function marca(p: Paso, carril: string): string {
  if (p.decide) return 'Decide';
  if (carril === 'lector') return 'Persona';
  return 'Automático';
}

function Senal({ decide, color }: { decide: boolean; color: string }) {
  return decide ? (
    <svg width="9" height="9" viewBox="0 0 10 10" aria-hidden="true" className="shrink-0">
      <path d="M5 0.5 9.5 5 5 9.5 0.5 5Z" style={{ fill: color }} />
    </svg>
  ) : (
    <svg width="9" height="9" viewBox="0 0 10 10" aria-hidden="true" className="shrink-0">
      <circle cx="5" cy="5" r="3.6" style={{ fill: 'none', stroke: color, strokeWidth: 1.6 }} />
    </svg>
  );
}

/** El bucle sobre la propia tarjeta (el validador): una flecha en círculo en la esquina, con su número. */
function BucleEnTarjeta({ n }: { n: number }) {
  return (
    <span className="absolute right-1.5 top-1.5 flex items-center gap-0.5" title={`Bucle ${n}`}>
      <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
        <path d="M15.5 6.2A6.6 6.6 0 1 0 16.6 11" fill="none" style={{ stroke: COLOR_BUCLE }} strokeWidth="1.6" strokeDasharray="3 2.4" />
        <path d="M17.6 2.8 16.2 7.4 11.8 6Z" style={{ fill: COLOR_BUCLE }} />
      </svg>
      <span className="text-[11px] font-bold leading-none" style={{ color: COLOR_BUCLE }}>
        <span className="sr-only">Bucle </span>
        {n}
      </span>
    </span>
  );
}

function Tarjeta({ p, carril, conCarril, sigue, propio }: { p: Paso; carril: string; conCarril?: string; sigue?: string[]; propio?: number }) {
  const a = ACTORES[p.actor];
  return (
    <div
      data-nodo={p.id}
      className="relative z-[2] min-w-0 rounded-xl border border-border bg-bg-card px-3 py-2.5 shadow-sm"
      style={{ borderLeft: `4px solid ${a.color}` }}
    >
      {propio != null && <BucleEnTarjeta n={propio} />}
      <p className={`m-0 flex ${propio != null ? 'pr-9' : ''} items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.06em]`} style={{ color: a.color }}>
        <Senal decide={!!p.decide} color={a.color} />
        <span className="truncate">
          {conCarril ? `${conCarril} · ` : ''}
          {marca(p, carril)}
        </span>
      </p>
      {p.cuando && <p className="m-0 mt-1 text-[11.5px] font-semibold leading-tight text-text-secondary tabular-nums">{p.cuando}</p>}
      <h4 className="m-0 mt-0.5 font-display text-[14.5px] font-semibold leading-snug text-text-primary">{p.titulo}</h4>
      <p className="m-0 mt-1 text-[12px] leading-snug text-text-muted">{p.detalle}</p>
      {sigue && sigue.length > 0 && (
        <p className="m-0 mt-1.5 text-[11.5px] font-medium leading-snug text-text-secondary">
          <span aria-hidden="true">→ </span>Sigue en: {sigue.join(', ')}
        </p>
      )}
    </div>
  );
}

/** El SVG de las flechas, encima de los carriles y debajo de las tarjetas. */
function Flechas({ trazados, ancho, alto, titulo }: { trazados: Trazado[]; ancho: number; alto: number; titulo: string }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg
      className="pointer-events-none absolute left-0 top-0 z-[1] overflow-visible"
      width={ancho}
      height={alto}
      viewBox={`0 0 ${ancho} ${alto}`}
      role="img"
      aria-label={`Flechas del diagrama de ${titulo}`}
    >
      <defs>
        <marker id={`f-${id}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,1 L9,5 L0,9 Z" style={{ fill: COLOR_FLUJO }} />
        </marker>
        <marker id={`b-${id}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,1 L9,5 L0,9 Z" style={{ fill: COLOR_BUCLE }} />
        </marker>
      </defs>
      {trazados
        .filter((t) => t.tipo === 'flujo')
        .map((t) => (
          <path key={t.clave} d={t.d} fill="none" style={{ stroke: COLOR_FLUJO }} strokeWidth="1.6" markerEnd={`url(#f-${id})`} />
        ))}
      {trazados
        .filter((t) => t.tipo === 'bucle')
        .map((t) => (
          <Fragment key={t.clave}>
            <path d={t.d} fill="none" style={{ stroke: COLOR_BUCLE }} strokeWidth="1.6" strokeDasharray="5 4" markerEnd={`url(#b-${id})`} />
            {t.marca && (
              <g transform={`translate(${t.marca[0]},${t.marca[1]})`}>
                <circle r="8.5" style={{ fill: 'var(--color-bg-card)', stroke: COLOR_BUCLE }} strokeWidth="1.5" />
                <text y="3.6" textAnchor="middle" fontSize="10.5" fontWeight="700" style={{ fill: COLOR_BUCLE }}>
                  {t.n}
                </text>
              </g>
            )}
          </Fragment>
        ))}
    </svg>
  );
}

/** Mide las tarjetas del contenedor y recalcula las flechas al cambiar de tamaño o al cargar la fuente. */
function useMedidas(calcular: (cajas: Map<string, Caja>) => void) {
  const ref = useRef<HTMLDivElement>(null);
  const [tam, setTam] = useState({ ancho: 0, alto: 0 });
  const medir = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const base = el.getBoundingClientRect();
    const cajas = new Map<string, Caja>();
    el.querySelectorAll<HTMLElement>('[data-nodo]').forEach((n) => {
      const r = n.getBoundingClientRect();
      const l = r.left - base.left;
      const t = r.top - base.top;
      cajas.set(n.dataset.nodo!, { l, t, r: l + r.width, b: t + r.height, cx: l + r.width / 2, cy: t + r.height / 2 });
    });
    setTam({ ancho: base.width, alto: base.height });
    calcular(cajas);
  }, [calcular]);
  useLayoutEffect(() => {
    medir();
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => medir());
    ro.observe(el);
    let vivo = true;
    document.fonts?.ready.then(() => vivo && medir());
    return () => {
      vivo = false;
      ro.disconnect();
    };
  }, [medir]);
  return { ref, ...tam };
}

/** El número del bucle que vuelve sobre la misma tarjeta, si lo hay. */
function bucleSobre(d: Diagrama, id: string): number | undefined {
  return d.bucles.find((b) => b.de === b.a && (b.de === id || b.en?.includes(id)))?.n;
}

function Escritorio({ d }: { d: Diagrama }) {
  const [trazados, setTrazados] = useState<Trazado[]>([]);
  const calcular = useCallback((cajas: Map<string, Caja>) => setTrazados(rutasEscritorio(cajas, d.flechas, d.bucles, HUECO)), [d]);
  const { ref, ancho, alto } = useMedidas(calcular);

  // Filas de la cuadrícula: una de cabecera y, por carril, tantas como su sub-fila más alta.
  const filasCarril = d.carriles.map((c) => 1 + Math.max(0, ...d.pasos.filter((p) => p.carril === c.id).map((p) => p.fila || 0)));
  const inicio: number[] = [];
  filasCarril.reduce((acc, n, i) => {
    inicio[i] = acc;
    return acc + n;
  }, 2);
  const nCol = d.columnas.length;
  const bajos = d.bucles.filter((b) => b.de !== b.a).length;

  return (
    <div className="overflow-x-auto">
      <div
        ref={ref}
        className="relative min-w-[1060px]"
        style={{ paddingTop: 8, paddingBottom: 26 + bajos * 13, paddingRight: 26 }}
      >
        <div
          className="grid"
          style={{
            gridTemplateColumns: `22px repeat(${nCol}, minmax(0, 1fr))`,
            columnGap: HUECO,
            rowGap: 14,
          }}
        >
          {d.columnas.map((c, i) => (
            <div key={c.titulo} style={{ gridColumn: i + 2, gridRow: 1 }} className="pb-9">
              <p className="m-0 font-display text-[15px] font-semibold text-text-primary">{c.titulo}</p>
              {c.sub && <p className="m-0 text-[11.5px] text-text-muted">{c.sub}</p>}
            </div>
          ))}
          {d.carriles.map((c, i) => (
            <Fragment key={c.id}>
              {/* La banda del carril, detrás de todo. */}
              <div
                aria-hidden="true"
                className="rounded-2xl bg-bg-secondary/70 border border-border/60"
                style={{ gridColumn: `1 / span ${nCol + 1}`, gridRow: `${inicio[i]} / span ${filasCarril[i]}`, margin: '-5px -12px' }}
              />
              <div className="relative z-[2] flex items-center justify-center" style={{ gridColumn: 1, gridRow: `${inicio[i]} / span ${filasCarril[i]}` }}>
                <p className="m-0 rotate-180 whitespace-nowrap text-[12px] font-semibold uppercase tracking-[0.08em] text-text-secondary [writing-mode:vertical-rl]">{c.titulo}</p>
              </div>
            </Fragment>
          ))}
          {d.pasos.map((p) => {
            const i = d.carriles.findIndex((c) => c.id === p.carril);
            return (
              <div key={p.id} className="flex min-w-0 flex-col justify-center py-1" style={{ gridColumn: p.col + 2, gridRow: inicio[i] + (p.fila || 0) }}>
                <Tarjeta p={p} carril={p.carril} propio={bucleSobre(d, p.id)} />
              </div>
            );
          })}
        </div>
        {ancho > 0 && <Flechas trazados={trazados} ancho={ancho} alto={alto} titulo={d.titulo} />}
      </div>
    </div>
  );
}

function Movil({ d }: { d: Diagrama }) {
  // Orden de lectura: por columna y, dentro, por carril y sub-fila.
  const orden = [...d.pasos].sort((a, b) => {
    if (a.col !== b.col) return a.col - b.col;
    const ca = d.carriles.findIndex((c) => c.id === a.carril);
    const cb = d.carriles.findIndex((c) => c.id === b.carril);
    if (ca !== cb) return ca - cb;
    return (a.fila || 0) - (b.fila || 0);
  });
  const ids = orden.map((p) => p.id);
  const [estado, setEstado] = useState<{ trazados: Trazado[]; dibujadas: Set<string> }>({ trazados: [], dibujadas: new Set() });
  const calcular = useCallback(
    (cajas: Map<string, Caja>) => setEstado(rutasMovil(cajas, ids, d.flechas, d.bucles)),
    // ids sale de d: basta con d.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [d],
  );
  const { ref, ancho, alto } = useMedidas(calcular);
  const titulo = (id: string) => d.pasos.find((p) => p.id === id)?.titulo || id;
  const carril = (id: string) => d.carriles.find((c) => c.id === id)?.titulo || id;
  const bucles = d.bucles.filter((b) => b.de !== b.a).length;

  return (
    <div ref={ref} className="relative mx-auto max-w-2xl" style={{ paddingLeft: 14 + bucles * 7, paddingRight: 22, paddingTop: 18 }}>
      {d.columnas.map((c, ci) => {
        const pasos = orden.filter((p) => p.col === ci);
        if (pasos.length === 0) return null;
        return (
          <section key={c.titulo} aria-label={c.titulo} className="mb-1">
            {/* pr-14: el título no llega a la flecha que baja por la derecha de las tarjetas. */}
            <p className="m-0 mb-2 mt-3 pr-14 font-display text-[15px] font-semibold text-text-primary">
              {c.titulo}
              {c.sub && <span className="ml-1.5 text-[12px] font-normal text-text-muted">{c.sub}</span>}
            </p>
            <div className="flex flex-col gap-6">
              {pasos.map((p) => {
                const sigue = d.flechas.filter((f) => f.de === p.id && !estado.dibujadas.has(`${f.de}>${f.a}`)).map((f) => titulo(f.a));
                return <Tarjeta key={p.id} p={p} carril={p.carril} conCarril={carril(p.carril)} sigue={ancho > 0 ? sigue : []} propio={bucleSobre(d, p.id)} />;
              })}
            </div>
          </section>
        );
      })}
      {ancho > 0 && <Flechas trazados={estado.trazados} ancho={ancho} alto={alto} titulo={d.titulo} />}
    </div>
  );
}

export default function DiagramaCadena({ d }: { d: Diagrama }) {
  const ancho = useAncho();
  return ancho ? <Escritorio d={d} /> : <Movil d={d} />;
}
