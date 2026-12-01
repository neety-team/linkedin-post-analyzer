import type { Ref } from 'react';
import { Link } from 'react-router-dom';
import { ACTORES, type Accion, type Bucle, type Cadena } from './datos';
import { Flechita, IconoFaseSvg, Senal } from './Iconos';

/**
 * El panel de detalle de una fase de /cadena (2026-12-01): qué pasa en ella,
 * quién actúa (rutina, persona, el analizador o Brevo), qué deja, a quién avisa
 * y la página del analizador que toca. Abajo, «Anterior» y «Siguiente» para
 * recorrer la cadena paso a paso (también con las flechas del teclado).
 */

function quienActua(a: Accion): string {
  const nombre = a.quien ?? ACTORES[a.actor].nombre;
  return a.decide ? `Decide: ${nombre}` : `Automático · ${nombre}`;
}

function TarjetaAccion({ a }: { a: Accion }) {
  const color = ACTORES[a.actor].color;
  return (
    <li className="rounded-xl border border-border bg-bg-primary/50 px-4 py-3.5" style={{ borderLeft: `4px solid ${color}` }}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
        <p className="m-0 text-[16px] font-semibold leading-snug text-text-primary">{a.titulo}</p>
        {a.cuando && <p className="m-0 text-[13.5px] font-semibold tabular-nums text-accent">{a.cuando}</p>}
      </div>
      <p className="m-0 mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[13px] text-text-muted">
        <span className="inline-flex items-center gap-1.5">
          <Senal decide={!!a.decide} color={color} />
          {quienActua(a)}
        </span>
        {a.tarea && <code className="break-all font-mono text-[11.5px] text-text-muted">{a.tarea}</code>}
      </p>
      <p className="m-0 mt-2 text-[15px] leading-relaxed text-text-secondary">{a.hace}</p>
      {(a.deja || a.avisa) && (
        <dl className="m-0 mt-3 grid gap-x-6 gap-y-2 border-t border-border pt-2.5 text-[13.5px] leading-snug sm:grid-cols-2">
          {a.deja && (
            <div>
              <dt className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-text-muted">Deja</dt>
              <dd className="m-0 mt-0.5 text-text-secondary">{a.deja}</dd>
            </div>
          )}
          {a.avisa && (
            <div>
              <dt className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-text-muted">Avisa</dt>
              <dd className="m-0 mt-0.5 text-text-secondary">{a.avisa}</dd>
            </div>
          )}
        </dl>
      )}
    </li>
  );
}

interface Props {
  c: Cadena;
  i: number;
  /** Los bucles en los que entra esta fase. */
  bucles: Bucle[];
  tituloRef?: Ref<HTMLHeadingElement>;
  onIr: (i: number) => void;
  onCerrar: () => void;
  onBucle: (id: string) => void;
  /** Va debajo de su bloque (móvil): el nombre y el icono ya se ven arriba. */
  compacto?: boolean;
}

export default function Detalle({ c, i, bucles, tituloRef, onIr, onCerrar, onBucle, compacto }: Props) {
  const f = c.fases[i];
  const n = c.fases.length;
  const anterior = i > 0 ? c.fases[i - 1] : null;
  const siguiente = i < n - 1 ? c.fases[i + 1] : null;

  return (
    <section aria-labelledby={`detalle-${f.id}`} className="min-w-0 overflow-hidden rounded-2xl border border-border bg-bg-card shadow-sm">
      <header className="border-b border-border px-5 pb-5 pt-4 sm:px-7 sm:pt-5">
        <div className="flex items-center justify-between gap-3">
          <p className="m-0 text-[13px] font-semibold text-text-muted">
            Paso {i + 1} de {n} <span aria-hidden="true">·</span> <span className="text-accent">{f.cuando}</span>
          </p>
          <button
            type="button"
            onClick={onCerrar}
            className="inline-flex h-8 shrink-0 items-center rounded-full px-3 text-[13px] font-semibold text-text-secondary hover:bg-bg-hover hover:text-text-primary"
          >
            {compacto ? 'Cerrar' : 'Ver la cadena entera'}
          </button>
        </div>
        <h3
          id={`detalle-${f.id}`}
          ref={tituloRef}
          tabIndex={-1}
          className={
            compacto
              ? 'sr-only'
              : 'm-0 mt-2 flex items-center gap-3 font-display text-[26px] font-semibold leading-tight tracking-tight text-text-primary outline-none sm:text-[30px]'
          }
        >
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent text-on-accent">
            <IconoFaseSvg icono={f.icono} size={24} />
          </span>
          {f.nombre}
        </h3>
        <p className={`m-0 max-w-2xl text-[16px] leading-relaxed text-text-secondary ${compacto ? 'mt-2' : 'mt-3'}`}>{f.resumen}</p>
      </header>

      <div className="space-y-5 px-5 py-5 sm:px-7">
        <div>
          <div className="mb-2.5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h4 className="m-0 text-[12px] font-semibold uppercase tracking-[0.07em] text-text-secondary">Quién actúa</h4>
            <p className="m-0 flex items-center gap-3 text-[12.5px] text-text-muted">
              <span className="inline-flex items-center gap-1.5">
                <Senal decide={false} color="var(--color-text-muted)" /> Automático
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Senal decide color="var(--color-text-muted)" /> Decide una persona
              </span>
            </p>
          </div>
          <ul className="m-0 list-none space-y-2.5 p-0">
            {f.acciones.map((a) => (
              <TarjetaAccion key={a.titulo + (a.cuando ?? '')} a={a} />
            ))}
          </ul>
        </div>

        {(f.enlaces?.length || bucles.length > 0) && (
          <div className="grid gap-4 sm:grid-cols-2">
            {f.enlaces && f.enlaces.length > 0 && (
              <div>
                <h4 className="m-0 mb-2 text-[12px] font-semibold uppercase tracking-[0.07em] text-text-secondary">En el analizador</h4>
                <div className="flex flex-wrap gap-2">
                  {f.enlaces.map((e) => (
                    <Link
                      key={e.to}
                      to={e.to}
                      className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-bg-primary px-3.5 text-[14px] font-semibold text-text-primary hover:border-accent hover:text-accent"
                    >
                      {e.texto}
                      <Flechita size={14} />
                    </Link>
                  ))}
                </div>
              </div>
            )}
            {bucles.length > 0 && (
              <div>
                <h4 className="m-0 mb-2 text-[12px] font-semibold uppercase tracking-[0.07em] text-text-secondary">Bucles de esta fase</h4>
                <div className="flex flex-wrap gap-2">
                  {bucles.map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => onBucle(b.id)}
                      className="inline-flex min-h-9 items-center rounded-full border border-linkedin/40 px-3.5 py-1 text-left text-[13.5px] font-semibold text-linkedin hover:bg-linkedin/10"
                    >
                      {b.titulo}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <footer className="flex items-stretch justify-between gap-3 border-t border-border bg-bg-secondary/60 px-4 py-3 sm:px-6">
        <button
          type="button"
          onClick={() => onIr(i - 1)}
          disabled={!anterior}
          className="inline-flex min-h-11 items-center gap-2 rounded-xl px-3 text-left text-[14px] font-semibold text-text-primary hover:bg-bg-hover disabled:pointer-events-none disabled:opacity-35"
        >
          <Flechita dir="izq" size={18} />
          <span>
            <span className="block text-[11.5px] font-semibold uppercase tracking-[0.06em] text-text-muted">Anterior</span>
            {anterior ? anterior.nombre : 'Es el primero'}
          </span>
        </button>
        {siguiente ? (
          <button
            type="button"
            onClick={() => onIr(i + 1)}
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-accent px-4 text-right text-[14px] font-semibold text-on-accent hover:bg-accent-strong"
          >
            <span>
              <span className="block text-[11.5px] font-semibold uppercase tracking-[0.06em] opacity-85">Siguiente</span>
              {siguiente.nombre}
            </span>
            <Flechita size={18} />
          </button>
        ) : (
          <button
            type="button"
            onClick={onCerrar}
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-accent px-4 text-[14px] font-semibold text-on-accent hover:bg-accent-strong"
          >
            Terminar el recorrido
          </button>
        )}
      </footer>
    </section>
  );
}
