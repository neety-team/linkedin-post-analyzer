import type { CSSProperties, ReactNode } from 'react';
import type { Cadena, Fase } from './datos';
import { Flechita, IconoFaseSvg, IconoVuelta } from './Iconos';

/**
 * Las dos formas de dibujar una cadena en /cadena (2026-12-01):
 *
 * - `Fila`: la vista de conjunto en escritorio. Un bloque grande por fase, en
 *   fila, con una flecha entre cada dos y la flecha grande de vuelta debajo.
 *   La vuelta va en CSS: las columnas son iguales, así que su principio y su
 *   final se calculan con `calc()` sin medir nada.
 * - `Columna`: la misma cadena de arriba abajo. Es la vista de móvil y, en
 *   escritorio, la columna de la izquierda mientras se recorre paso a paso.
 *
 * El estado de cada bloque lo decide la página: activo (el paso abierto),
 * resaltado (parte de un bucle), atenuado o normal.
 */

export type Estado = 'normal' | 'activo' | 'resaltado' | 'atenuado';

const HUECO = 28; // px entre bloques de la fila
const COLOR_VUELTA = 'var(--color-accent)';
const COLOR_BUCLE = 'var(--color-linkedin)';

function clasesEstado(e: Estado): string {
  switch (e) {
    case 'activo':
      return 'border-accent ring-2 ring-accent/30 shadow-md';
    case 'resaltado':
      return 'border-linkedin ring-2 ring-linkedin/30 shadow-md';
    case 'atenuado':
      return 'border-border opacity-40 hover:opacity-100 focus-visible:opacity-100';
    default:
      return 'border-border hover:border-text-muted hover:-translate-y-0.5 hover:shadow-md';
  }
}

function Azulejo({ f, estado, grande }: { f: Fase; estado: Estado; grande?: boolean }) {
  const activo = estado === 'activo';
  return (
    <span
      className={`grid shrink-0 place-items-center rounded-xl transition-colors ${grande ? 'h-12 w-12' : 'h-10 w-10'} ${
        activo ? 'bg-accent text-on-accent' : 'bg-accent/10 text-accent'
      }`}
    >
      <IconoFaseSvg icono={f.icono} size={grande ? 26 : 22} />
    </span>
  );
}

interface PropsBloque {
  f: Fase;
  i: number;
  estado: Estado;
  onElegir: (id: string) => void;
}

/** El bloque grande de la fila de escritorio. */
function BloqueGrande({ f, i, estado, onElegir }: PropsBloque) {
  return (
    <button
      type="button"
      onClick={() => onElegir(f.id)}
      aria-label={`Paso ${i + 1}: ${f.nombre}. ${f.linea}. ${f.cuando}`}
      className={`group flex h-full w-full flex-col items-start rounded-2xl border bg-bg-card p-4 text-left shadow-sm transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${clasesEstado(estado)}`}
    >
      <span className="flex w-full items-start justify-between gap-2">
        <Azulejo f={f} estado={estado} grande />
        <span className="font-display text-[15px] font-semibold tabular-nums text-text-muted">{i + 1}</span>
      </span>
      <span className="mt-3.5 font-display text-[19px] font-semibold leading-[1.15] tracking-tight text-text-primary xl:text-[20px]">
        {f.nombre}
      </span>
      <span className="mt-1.5 text-[14px] leading-snug text-text-secondary">{f.linea}</span>
      <span className="mt-auto pt-3 text-[13px] font-semibold leading-snug text-accent">{f.cuando}</span>
    </button>
  );
}

/** El bloque de la columna: icono a la izquierda y el texto al lado. */
function BloqueFila({ f, i, estado, onElegir, sinLinea }: PropsBloque & { sinLinea?: boolean }) {
  return (
    <button
      type="button"
      onClick={() => onElegir(f.id)}
      aria-label={`Paso ${i + 1}: ${f.nombre}. ${f.linea}. ${f.cuando}`}
      aria-current={estado === 'activo' ? 'step' : undefined}
      className={`flex w-full items-center gap-3 rounded-2xl border bg-bg-card px-3.5 py-3 text-left shadow-sm transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${clasesEstado(estado)}`}
    >
      <Azulejo f={f} estado={estado} />
      <span className="min-w-0 flex-1">
        <span className="block font-display text-[17px] font-semibold leading-tight text-text-primary">{f.nombre}</span>
        {!sinLinea && <span className="mt-0.5 block text-[14px] leading-snug text-text-secondary">{f.linea}</span>}
        <span className="mt-0.5 block text-[13px] font-semibold text-accent">{f.cuando}</span>
      </span>
      <span className="self-start font-display text-[14px] font-semibold tabular-nums text-text-muted">{i + 1}</span>
    </button>
  );
}

interface PropsCadena {
  c: Cadena;
  estadoDe: (id: string) => Estado;
  onElegir: (id: string) => void;
  /** La vuelta está resaltada (se ha pulsado). */
  vueltaActiva: boolean;
  /** Hay otra cosa en foco (un paso o un bucle): la vuelta se atenúa. */
  vueltaAtenuada?: boolean;
  onVuelta: () => void;
}

function nombreDe(c: Cadena, id: string): string {
  return c.fases.find((f) => f.id === id)?.nombre ?? id;
}

/** La vista de conjunto de escritorio. */
export function Fila({ c, estadoDe, onElegir, vueltaActiva, vueltaAtenuada, onVuelta }: PropsCadena) {
  const n = c.fases.length;
  const desde = c.fases.findIndex((f) => f.id === c.vuelta.a);
  const hasta = c.fases.findIndex((f) => f.id === c.vuelta.de);
  const col = `((100% - ${(n - 1) * HUECO}px) / ${n})`;
  const x = (k: number) => `calc(${col} * ${k + 0.5} + ${k * HUECO}px)`;
  const izquierda = x(desde);
  const ancho = `calc((${col} + ${HUECO}px) * ${hasta - desde})`;
  const color = vueltaActiva ? COLOR_BUCLE : COLOR_VUELTA;
  const linea: CSSProperties = { left: izquierda, width: ancho, borderColor: color };

  return (
    <div>
      <ol className="m-0 grid list-none p-0" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))`, columnGap: HUECO }}>
        {c.fases.map((f, i) => (
          <li key={f.id} className="relative min-w-0">
            <BloqueGrande f={f} i={i} estado={estadoDe(f.id)} onElegir={onElegir} />
            {i < n - 1 && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 grid -translate-y-1/2 place-items-center text-text-muted"
                style={{ right: -HUECO, width: HUECO }}
              >
                <Flechita size={18} />
              </span>
            )}
          </li>
        ))}
      </ol>
      {/* La vuelta: sale de debajo de la última fase y entra por debajo de la que decide. */}
      <div className={`relative h-[72px] transition-opacity ${vueltaAtenuada ? 'opacity-40 hover:opacity-100' : ''}`}>
        <div aria-hidden="true" className="absolute top-0 h-8 rounded-b-[20px] border-[2.5px] border-t-0 transition-colors" style={linea} />
        <svg
          aria-hidden="true"
          width="16"
          height="12"
          viewBox="0 0 16 12"
          className="absolute -top-[3px] -translate-x-1/2"
          style={{ left: `calc(${izquierda} + 1px)` }}
        >
          <path d="M8 0 15.5 12H0.5Z" style={{ fill: color }} />
        </svg>
        <button
          type="button"
          onClick={onVuelta}
          aria-pressed={vueltaActiva}
          className="absolute top-[18px] inline-flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border-2 bg-bg-primary px-4 py-1.5 text-[14px] font-semibold transition-colors hover:bg-bg-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          style={{ left: x((desde + hasta) / 2), borderColor: color, color }}
        >
          <IconoVuelta size={15} />
          <span>
            <span className="sr-only">
              Vuelta de {nombreDe(c, c.vuelta.de)} a {nombreDe(c, c.vuelta.a)}:{' '}
            </span>
            {c.vuelta.texto}
          </span>
        </button>
      </div>
    </div>
  );
}

/** La cadena de arriba abajo. `debajo` pinta algo bajo un paso (el detalle, en móvil). */
export function Columna({
  c,
  estadoDe,
  onElegir,
  vueltaActiva,
  vueltaAtenuada,
  onVuelta,
  sinLinea,
  debajo,
}: PropsCadena & { sinLinea?: boolean; debajo?: (f: Fase) => ReactNode }) {
  const color = vueltaActiva ? COLOR_BUCLE : COLOR_VUELTA;
  return (
    <div>
      <ol className="m-0 list-none space-y-0 p-0">
        {c.fases.map((f, i) => (
          <li key={f.id} id={`fase-${f.id}`} className="scroll-mt-24">
            <BloqueFila f={f} i={i} estado={estadoDe(f.id)} onElegir={onElegir} sinLinea={sinLinea} />
            {debajo?.(f)}
            {i < c.fases.length - 1 && (
              <span aria-hidden="true" className="flex h-7 items-center pl-[25px] text-text-muted">
                <Flechita dir="abajo" size={16} />
              </span>
            )}
          </li>
        ))}
      </ol>
      <button
        type="button"
        onClick={onVuelta}
        aria-pressed={vueltaActiva}
        className={`mt-3 flex w-full items-center gap-2.5 rounded-2xl border-2 border-dashed ${vueltaAtenuada ? 'opacity-40 hover:opacity-100' : ''} px-3.5 py-2.5 text-left text-[14px] font-semibold leading-snug transition-colors hover:bg-bg-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent`}
        style={{ borderColor: color, color }}
      >
        <IconoVuelta size={18} />
        <span>
          <span className="block text-[12px] font-semibold uppercase tracking-[0.06em] opacity-80">
            {nombreDe(c, c.vuelta.de)} vuelve a {nombreDe(c, c.vuelta.a)}
          </span>
          {c.vuelta.texto}
        </span>
      </button>
    </div>
  );
}
