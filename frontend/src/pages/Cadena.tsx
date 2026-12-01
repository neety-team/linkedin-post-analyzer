/**
 * CADENA DE MONTAJE (rehecha el 2026-12-01): cómo sale cada semana el
 * contenido de LinkedIn y la newsletter, por fases.
 *
 * - Vista de conjunto: una cadena por canal (pestañas), con 6 o 7 bloques
 *   grandes en fila y una sola flecha de vuelta.
 * - Al pulsar un bloque se abre su detalle (al lado en escritorio, debajo del
 *   bloque en móvil): qué rutinas actúan, a qué hora, qué dejan, quién decide
 *   y la página del analizador que toca. «Anterior», «Siguiente» y las flechas
 *   del teclado recorren la cadena; Escape vuelve a la vista de conjunto.
 * - Los bucles de aprendizaje, en tarjetas: al pulsar una se resaltan sus fases.
 * - La tabla de rutinas, plegada al final.
 *
 * El estado va en la URL (`?c=newsletter&f=radar` o `&b=<bucle>`), así cada
 * paso tiene su enlace. Es una página de lectura: no llama al backend. Los
 * datos están en components/cadena/datos.ts, que dice de qué ficheros salen.
 */
import { useCallback, useEffect, useRef, useSyncExternalStore } from 'react';
import { useSearchParams } from 'react-router-dom';
import CanalSelector from '../components/CanalSelector';
import Detalle from '../components/cadena/Detalle';
import { Flechita } from '../components/cadena/Iconos';
import { Columna, Fila, type Estado } from '../components/cadena/Vista';
import { ACTUALIZADO, CADENAS, LINKEDIN, NEWSLETTER, type Bucle, type Cadena as TCadena } from '../components/cadena/datos';

// Por debajo de este ancho la fila no cabe con letra grande: se apila.
const CONSULTA = '(min-width: 1024px)';
function useAncho(): boolean {
  return useSyncExternalStore(
    (avisar) => {
      const m = window.matchMedia(CONSULTA);
      m.addEventListener('change', avisar);
      return () => m.removeEventListener('change', avisar);
    },
    () => window.matchMedia(CONSULTA).matches,
    () => true,
  );
}

function bucleVuelta(c: TCadena): Bucle {
  return { id: 'vuelta', titulo: 'La vuelta', texto: c.vuelta.texto, fases: [c.vuelta.de, c.vuelta.a] };
}

function nombreFase(c: TCadena, id: string): string {
  return c.fases.find((f) => f.id === id)?.nombre ?? id;
}

function Bucles({ c, activo, onBucle }: { c: TCadena; activo: string | null; onBucle: (id: string) => void }) {
  return (
    <section aria-labelledby="bucles-t" className="space-y-3">
      <div>
        <h2 id="bucles-t" className="m-0 font-display text-[22px] font-semibold text-text-primary">
          Bucles de aprendizaje
        </h2>
        <p className="m-0 mt-0.5 text-[14px] text-text-muted">Qué fase alimenta a cuál. Pulsa uno para verlo en la cadena.</p>
      </div>
      <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2 xl:grid-cols-3">
        {c.bucles.map((b) => {
          const on = activo === b.id;
          return (
            <li key={b.id}>
              <button
                type="button"
                onClick={() => onBucle(b.id)}
                aria-pressed={on}
                className={`flex h-full w-full flex-col items-start rounded-2xl border bg-bg-card px-4 py-3.5 text-left shadow-sm transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  on ? 'border-linkedin ring-2 ring-linkedin/30' : 'border-border hover:border-text-muted'
                }`}
              >
                <span className="text-[16px] font-semibold leading-snug text-text-primary">{b.titulo}</span>
                <span className="mt-1 text-[14px] leading-snug text-text-secondary">{b.texto}</span>
                <span className="mt-auto flex flex-wrap items-center gap-1.5 pt-3">
                  {b.fases.map((id, k) => (
                    <span key={id} className="inline-flex items-center gap-1.5">
                      {k > 0 && (
                        <span className="text-linkedin">
                          <Flechita size={13} />
                        </span>
                      )}
                      <span className="rounded-full bg-linkedin/10 px-2.5 py-0.5 text-[12.5px] font-semibold text-linkedin">{nombreFase(c, id)}</span>
                    </span>
                  ))}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function TablaRutinas({ c }: { c: TCadena }) {
  return (
    <details className="group rounded-2xl border border-border bg-bg-card shadow-sm">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-4 [&::-webkit-details-marker]:hidden">
        <span>
          <span className="block font-display text-[18px] font-semibold text-text-primary">Las {c.rutinas.length} rutinas de {c.titulo}, una a una</span>
          <span className="block text-[13.5px] text-text-muted">Hora, qué deja y a quién avisa cada una</span>
        </span>
        <span aria-hidden="true" className="text-text-muted transition-transform group-open:rotate-90">
          <Flechita size={18} />
        </span>
      </summary>
      <div className="border-t border-border">
        {/* Escritorio: tabla. */}
        <table className="hidden w-full border-collapse text-left text-[13.5px] md:table">
          <thead className="bg-bg-secondary text-[11.5px] uppercase tracking-[0.05em] text-text-secondary">
            <tr>
              <th scope="col" className="px-5 py-2.5 font-semibold">Rutina</th>
              <th scope="col" className="px-4 py-2.5 font-semibold">Cuándo</th>
              <th scope="col" className="px-4 py-2.5 font-semibold">Qué deja</th>
              <th scope="col" className="px-4 py-2.5 font-semibold">A quién avisa</th>
            </tr>
          </thead>
          <tbody>
            {c.rutinas.map((r) => (
              <tr key={r.tarea} className="border-t border-border align-top">
                <th scope="row" className="px-5 py-2.5 font-semibold text-text-primary">
                  {r.rutina}
                  <span className="block font-mono text-[11px] font-normal text-text-muted">{r.tarea}</span>
                </th>
                <td className="px-4 py-2.5 text-text-secondary tabular-nums">{r.cuando}</td>
                <td className="px-4 py-2.5 text-text-secondary">{r.deja}</td>
                <td className="px-4 py-2.5 text-text-secondary">{r.avisa}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {/* Móvil: una ficha por rutina. */}
        <ul className="m-0 list-none divide-y divide-border p-0 md:hidden">
          {c.rutinas.map((r) => (
            <li key={r.tarea} className="px-4 py-3">
              <p className="m-0 text-[15px] font-semibold text-text-primary">{r.rutina}</p>
              <p className="m-0 break-all font-mono text-[11px] text-text-muted">{r.tarea}</p>
              <dl className="m-0 mt-2 space-y-1.5 text-[13.5px]">
                <div>
                  <dt className="inline font-semibold text-text-secondary">Cuándo: </dt>
                  <dd className="m-0 inline text-text-secondary">{r.cuando}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-text-secondary">Qué deja: </dt>
                  <dd className="m-0 inline text-text-muted">{r.deja}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-text-secondary">Avisa: </dt>
                  <dd className="m-0 inline text-text-muted">{r.avisa}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>
      </div>
    </details>
  );
}

export default function Cadena() {
  const ancho = useAncho();
  const [params, setParams] = useSearchParams();
  const c = params.get('c') === 'newsletter' ? NEWSLETTER : LINKEDIN;
  const i = c.fases.findIndex((f) => f.id === params.get('f'));
  const abierta = i >= 0 ? c.fases[i] : null;
  const bucleId = params.get('b');
  const bucle = bucleId === 'vuelta' ? bucleVuelta(c) : (c.bucles.find((b) => b.id === bucleId) ?? null);

  const cadenaRef = useRef<HTMLDivElement>(null);
  const tituloRef = useRef<HTMLHeadingElement>(null);
  const enfocar = useRef(false);

  const cambiar = useCallback(
    (cambios: Record<string, string | null>) => {
      // Se parte de la URL de ahora y no de la del último render: así dos
      // pulsaciones seguidas de la flecha avanzan dos pasos.
      setParams(
        () => {
          const p = new URLSearchParams(window.location.search);
          for (const [k, v] of Object.entries(cambios)) {
            if (v === null) p.delete(k);
            else p.set(k, v);
          }
          return p;
        },
        { replace: true },
      );
    },
    [setParams],
  );

  const abrir = useCallback(
    (id: string) => {
      enfocar.current = true;
      cambiar({ f: id, b: null });
    },
    [cambiar],
  );
  const ir = useCallback(
    (k: number) => {
      if (k < 0 || k >= c.fases.length) return;
      cambiar({ f: c.fases[k].id, b: null });
    },
    [c, cambiar],
  );
  const cerrar = useCallback(() => cambiar({ f: null }), [cambiar]);

  /** Lleva la vista a la cadena si se ha quedado por encima de la pantalla. */
  const verCadena = useCallback(() => {
    const el = cadenaRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top;
    if (top < 72 || top > window.innerHeight * 0.6) window.scrollTo({ top: window.scrollY + top - 88, behavior: 'smooth' });
  }, []);

  const elegirBucle = useCallback(
    (id: string) => {
      cambiar({ b: bucleId === id ? null : id, f: null });
      verCadena();
    },
    [bucleId, cambiar, verCadena],
  );

  // Las flechas del teclado recorren la cadena mientras hay un paso abierto.
  useEffect(() => {
    if (i < 0) return;
    const ahora = () => c.fases.findIndex((f) => f.id === new URLSearchParams(window.location.search).get('f'));
    const tecla = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(t.tagName))) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        ir(ahora() + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const k = ahora();
        if (k > 0) ir(k - 1);
      } else if (e.key === 'Escape') {
        cerrar();
      }
    };
    window.addEventListener('keydown', tecla);
    return () => window.removeEventListener('keydown', tecla);
  }, [i, c, ir, cerrar]);

  // Al cambiar de paso: el foco al título si se acaba de abrir, y la vista donde toca.
  const faseAbierta = abierta?.id ?? null;
  useEffect(() => {
    if (!faseAbierta) return;
    if (enfocar.current) {
      enfocar.current = false;
      tituloRef.current?.focus({ preventScroll: true });
    }
    if (ancho) verCadena();
    else document.getElementById(`fase-${faseAbierta}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [faseAbierta, ancho, verCadena]);

  const estadoDe = (id: string): Estado => {
    if (abierta) return abierta.id === id ? 'activo' : 'atenuado';
    if (bucle) return bucle.fases.includes(id) ? 'resaltado' : 'atenuado';
    return 'normal';
  };
  const propsCadena = {
    c,
    estadoDe,
    onElegir: abrir,
    vueltaActiva: bucle?.id === 'vuelta',
    vueltaAtenuada: !!abierta || (!!bucle && bucle.id !== 'vuelta'),
    onVuelta: () => elegirBucle('vuelta'),
  };
  const detalle = abierta ? (
    <Detalle
      compacto={!ancho}
      c={c}
      i={i}
      bucles={c.bucles.filter((b) => b.fases.includes(abierta.id))}
      tituloRef={tituloRef}
      onIr={ir}
      onCerrar={cerrar}
      onBucle={elegirBucle}
    />
  ) : null;

  return (
    <div className="min-w-0 space-y-8">
      <header className="space-y-4">
        <CanalSelector actual="cadena" />
        <div className="max-w-3xl">
          <h1 className="m-0 font-display text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">Cadena de montaje</h1>
          <p className="m-0 mt-1.5 text-[15px] leading-relaxed text-text-secondary">
            Cómo sale cada semana el contenido, fase a fase. Pulsa una fase para ver qué pasa en ella, o recórrela entera.
          </p>
          <p className="m-0 mt-1 text-[12.5px] text-text-muted">Al día del {ACTUALIZADO}. Sale de las rutinas de la carpeta de contenido y de las tareas programadas.</p>
        </div>
      </header>

      <section aria-label={`Cadena de ${c.titulo}`} className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex gap-1 rounded-2xl border border-border bg-bg-card p-1 shadow-sm" role="group" aria-label="Canal de la cadena">
            {CADENAS.map((k) => {
              const on = k.id === c.id;
              return (
                <button
                  key={k.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => cambiar({ c: k.id === 'linkedin' ? null : k.id, f: null, b: null })}
                  className={`rounded-xl px-4 py-2 text-left transition-colors sm:px-5 ${on ? 'bg-text-primary text-bg-primary' : 'text-text-secondary hover:bg-bg-hover hover:text-text-primary'}`}
                >
                  <span className="block font-display text-[17px] font-semibold leading-tight">{k.titulo}</span>
                  <span className={`block text-[12px] ${on ? 'opacity-80' : 'text-text-muted'}`}>{k.fases.length} fases</span>
                </button>
              );
            })}
          </div>
          {abierta ? (
            <p className="m-0 hidden text-[13px] text-text-muted lg:block">
              Paso {i + 1} de {c.fases.length}. Muévete con <kbd className="rounded border border-border bg-bg-card px-1.5 font-sans">←</kbd>{' '}
              <kbd className="rounded border border-border bg-bg-card px-1.5 font-sans">→</kbd> y sal con{' '}
              <kbd className="rounded border border-border bg-bg-card px-1.5 font-sans">Esc</kbd>
            </p>
          ) : (
            <button
              type="button"
              onClick={() => abrir(c.fases[0].id)}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-accent px-5 text-[15px] font-semibold text-on-accent shadow-sm hover:bg-accent-strong"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                <path d="M3 1.5v11l9.5-5.5Z" fill="currentColor" />
              </svg>
              Recorrer paso a paso
            </button>
          )}
        </div>
        <p className="m-0 max-w-3xl text-[15px] leading-relaxed text-text-secondary">{c.entradilla}</p>

        {bucle && !abierta && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-linkedin/40 bg-linkedin/10 px-4 py-2.5">
            <p className="m-0 text-[14px] text-text-primary">
              <span className="font-semibold text-linkedin">{bucle.id === 'vuelta' ? `${nombreFase(c, c.vuelta.de)} → ${nombreFase(c, c.vuelta.a)}` : bucle.titulo}:</span>{' '}
              {bucle.texto}
            </p>
            <button type="button" onClick={() => cambiar({ b: null })} className="rounded-full px-3 py-1 text-[13px] font-semibold text-linkedin hover:bg-linkedin/10">
              Quitar
            </button>
          </div>
        )}

        <div ref={cadenaRef} className="scroll-mt-24">
          {ancho ? (
            abierta ? (
              <div className="grid grid-cols-[minmax(0,290px)_minmax(0,1fr)] items-start gap-6">
                <div className="sticky top-24">
                  <Columna {...propsCadena} sinLinea />
                </div>
                {detalle}
              </div>
            ) : (
              <Fila {...propsCadena} />
            )
          ) : (
            <Columna {...propsCadena} debajo={(f) => (f.id === abierta?.id ? <div className="mt-3">{detalle}</div> : null)} />
          )}
        </div>
      </section>

      <Bucles c={c} activo={bucle?.id ?? null} onBucle={elegirBucle} />

      <section aria-labelledby="reglas-t" className="space-y-2">
        <h2 id="reglas-t" className="m-0 font-display text-[22px] font-semibold text-text-primary">
          Lo que no cambia
        </h2>
        <ul className="m-0 grid list-none gap-2 p-0 md:grid-cols-2">
          {c.reglas.map((r) => (
            <li key={r} className="flex gap-2.5 rounded-xl border border-border bg-bg-card px-4 py-3 text-[14px] leading-snug text-text-secondary">
              <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              {r}
            </li>
          ))}
        </ul>
      </section>

      <TablaRutinas c={c} />
    </div>
  );
}
