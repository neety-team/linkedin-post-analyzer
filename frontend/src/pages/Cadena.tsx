/**
 * CADENA DE MONTAJE (2026-12-01): cómo sale cada semana el contenido, en dos
 * diagramas (LinkedIn y Newsletter) con sus bucles de aprendizaje y, debajo de
 * cada uno, la tabla de rutinas con su hora, lo que deja y a quién avisa.
 *
 * Es una página de lectura: no llama al backend. Los datos están en
 * components/cadena/datos.ts, que dice de qué ficheros salen y su fecha. Se
 * llega por el selector LinkedIn / Newsletter / Métricas / Cadena.
 */
import CanalSelector from '../components/CanalSelector';
import DiagramaCadena from '../components/cadena/Diagrama';
import { ACTORES, ACTUALIZADO, LINKEDIN, NEWSLETTER, type Actor, type Diagrama } from '../components/cadena/datos';

const LEYENDA_ACTORES: { actor: Actor; texto: string }[] = [
  { actor: 'rutina', texto: 'Rutina: una tarea programada de este Mac' },
  { actor: 'web', texto: 'La web: el analizador y neety.com' },
  { actor: 'fundadores', texto: 'Fundadores: Iker, Unai y Asier' },
  { actor: 'iker', texto: 'Iker' },
  { actor: 'fuera', texto: 'Fuera: Brevo, el CRM y el suscriptor' },
];

function Leyenda() {
  return (
    <div className="rounded-2xl border border-border bg-bg-card px-4 py-3.5 shadow-sm sm:px-5">
      <p className="m-0 mb-2 text-[12px] font-semibold uppercase tracking-[0.06em] text-text-secondary">Cómo se lee</p>
      <ul className="m-0 grid list-none gap-x-6 gap-y-2 p-0 text-[13px] text-text-secondary sm:grid-cols-2 lg:grid-cols-3">
        {LEYENDA_ACTORES.map(({ actor, texto }) => (
          <li key={actor} className="flex items-center gap-2">
            <span aria-hidden="true" className="h-3.5 w-1.5 shrink-0 rounded-full" style={{ background: ACTORES[actor].color }} />
            {texto}
          </li>
        ))}
        <li className="flex items-center gap-2">
          <svg width="12" height="12" viewBox="0 0 10 10" aria-hidden="true" className="shrink-0">
            <circle cx="5" cy="5" r="3.6" style={{ fill: 'none', stroke: 'var(--color-text-secondary)', strokeWidth: 1.6 }} />
          </svg>
          Automático: nadie tiene que hacer nada
        </li>
        <li className="flex items-center gap-2">
          <svg width="12" height="12" viewBox="0 0 10 10" aria-hidden="true" className="shrink-0">
            <path d="M5 0.5 9.5 5 5 9.5 0.5 5Z" style={{ fill: 'var(--color-text-secondary)' }} />
          </svg>
          Decide: una persona tiene que actuar
        </li>
        <li className="flex items-center gap-2">
          <svg width="30" height="10" viewBox="0 0 30 10" aria-hidden="true" className="shrink-0">
            <path d="M1 5H25" style={{ stroke: 'var(--color-text-muted)' }} strokeWidth="1.6" />
            <path d="M23 1.5 29 5 23 8.5Z" style={{ fill: 'var(--color-text-muted)' }} />
          </svg>
          Paso de la cadena
        </li>
        <li className="flex items-center gap-2">
          <svg width="30" height="10" viewBox="0 0 30 10" aria-hidden="true" className="shrink-0">
            <path d="M1 5H25" style={{ stroke: 'var(--color-linkedin)' }} strokeWidth="1.6" strokeDasharray="4 3" />
            <path d="M23 1.5 29 5 23 8.5Z" style={{ fill: 'var(--color-linkedin)' }} />
          </svg>
          Bucle de aprendizaje, con su número
        </li>
      </ul>
    </div>
  );
}

function Bucles({ d }: { d: Diagrama }) {
  return (
    <div className="space-y-2">
      <h3 className="m-0 font-display text-[17px] font-semibold text-text-primary">Bucles de aprendizaje</h3>
      <ol className="m-0 grid list-none gap-3 p-0 md:grid-cols-2">
        {d.bucles.map((b) => (
          <li key={b.n} className="flex gap-3 rounded-xl border border-border bg-bg-card px-3.5 py-3">
            <span
              aria-hidden="true"
              className="grid h-6 w-6 shrink-0 place-items-center rounded-full border-[1.5px] text-[12px] font-bold"
              style={{ borderColor: 'var(--color-linkedin)', color: 'var(--color-linkedin)' }}
            >
              {b.n}
            </span>
            <div className="min-w-0">
              <p className="m-0 text-[14px] font-semibold leading-snug text-text-primary">
                <span className="sr-only">Bucle {b.n}: </span>
                {b.titulo}
              </p>
              <p className="m-0 mt-1 text-[13px] leading-snug text-text-muted">{b.detalle}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function TablaRutinas({ d }: { d: Diagrama }) {
  return (
    <div className="space-y-2">
      <h3 className="m-0 font-display text-[17px] font-semibold text-text-primary">Las rutinas</h3>
      {/* Escritorio: tabla. */}
      <div className="hidden overflow-hidden rounded-xl border border-border bg-bg-card md:block">
        <table className="w-full border-collapse text-left text-[13px]">
          <thead className="bg-bg-secondary text-[11.5px] uppercase tracking-[0.05em] text-text-secondary">
            <tr>
              <th scope="col" className="px-4 py-2.5 font-semibold">Rutina</th>
              <th scope="col" className="px-4 py-2.5 font-semibold">Cuándo</th>
              <th scope="col" className="px-4 py-2.5 font-semibold">Qué deja</th>
              <th scope="col" className="px-4 py-2.5 font-semibold">A quién avisa</th>
            </tr>
          </thead>
          <tbody>
            {d.rutinas.map((r) => (
              <tr key={r.tarea} className="border-t border-border align-top">
                <th scope="row" className="px-4 py-2.5 font-semibold text-text-primary">
                  {r.rutina}
                  <span className="block font-mono text-[11px] font-normal text-text-muted">{r.tarea}</span>
                </th>
                <td className="whitespace-nowrap px-4 py-2.5 text-text-secondary tabular-nums">{r.cuando}</td>
                <td className="px-4 py-2.5 text-text-secondary">{r.deja}</td>
                <td className="px-4 py-2.5 text-text-secondary">{r.avisa}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Móvil: una ficha por rutina. */}
      <ul className="m-0 list-none space-y-2.5 p-0 md:hidden">
        {d.rutinas.map((r) => (
          <li key={r.tarea} className="rounded-xl border border-border bg-bg-card px-3.5 py-3">
            <p className="m-0 text-[14px] font-semibold text-text-primary">{r.rutina}</p>
            <p className="m-0 font-mono text-[11px] text-text-muted break-all">{r.tarea}</p>
            <dl className="m-0 mt-2 space-y-1.5 text-[13px]">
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
  );
}

function Seccion({ d }: { d: Diagrama }) {
  return (
    <section id={d.id} aria-labelledby={`${d.id}-t`} className="scroll-mt-24 space-y-5 min-w-0">
      <div className="max-w-3xl">
        <h2 id={`${d.id}-t`} className="m-0 font-display text-2xl font-semibold text-text-primary sm:text-3xl">
          {d.titulo}
        </h2>
        <p className="m-0 mt-1.5 text-[14px] leading-relaxed text-text-secondary">{d.entradilla}</p>
      </div>
      <div className="rounded-2xl border border-border bg-bg-card/60 p-3 shadow-sm sm:p-4">
        <DiagramaCadena d={d} />
      </div>
      <Bucles d={d} />
      <ul className="m-0 list-disc space-y-1 pl-5 text-[13px] leading-snug text-text-secondary marker:text-text-muted">
        {d.reglas.map((r) => (
          <li key={r}>{r}</li>
        ))}
      </ul>
      <TablaRutinas d={d} />
    </section>
  );
}

export default function Cadena() {
  return (
    <div className="space-y-10 min-w-0">
      <header className="space-y-4">
        <CanalSelector actual="cadena" />
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <p className="m-0 text-[13px] text-text-muted">Cómo sale el contenido cada semana: creación, iteración y salida</p>
            <h1 className="m-0 font-display text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">Cadena de montaje</h1>
            <p className="m-0 mt-1.5 text-[13px] text-text-muted">
              Al día del {ACTUALIZADO}. Sale de las rutinas de la carpeta de contenido y de las tareas programadas.
            </p>
          </div>
          <nav aria-label="Ir al diagrama" className="flex gap-2">
            <a href="#linkedin" className="inline-flex h-9 items-center rounded-full border border-border bg-bg-card px-4 text-[13px] font-semibold text-text-primary hover:border-text-muted">
              LinkedIn
            </a>
            <a href="#newsletter" className="inline-flex h-9 items-center rounded-full border border-border bg-bg-card px-4 text-[13px] font-semibold text-text-primary hover:border-text-muted">
              Newsletter
            </a>
          </nav>
        </div>
      </header>
      <Leyenda />
      <Seccion d={LINKEDIN} />
      <Seccion d={NEWSLETTER} />
    </div>
  );
}
