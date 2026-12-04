import { useState } from 'react';
import { cantidad } from '../../utils/formatoMetricas';
import { diaNumerico } from '../../utils/metricas';
import type { PostMes } from './tipos';

/**
 * Qué post trae qué (2026-12-01): los posts del mes ordenados por las demos que
 * la web ha casado con cada uno (misma cuenta, mismo día y mismo pilar del UTM;
 * services/conversionesWeb.ts), con sus impresiones y, desde el 04/12, las visitas
 * a neety.com que trae su enlace según PostHog (services/visitasWeb.ts), que
 * sustituyen a los clics de LinkedIn porque estos se quedaban muy cortos. Los
 * leads no se pueden casar con un post: la web guarda el pilar del enlace, así
 * que van aparte, por pilar.
 */

const VISIBLES = 10;

function fecha(iso: string): string {
  const d = new Date(iso);
  return diaNumerico(d.toLocaleDateString('en-CA', { timeZone: 'Europe/Madrid' }));
}

function Demos({ p }: { p: PostMes }) {
  if (!p.solicitudes) return <span className="text-text-muted">0</span>;
  return (
    <span className="font-semibold text-text-primary">
      {p.solicitudes}
      {p.con_hora > 0 && <span className="font-normal text-text-muted"> · {p.con_hora} con hora</span>}
    </span>
  );
}

export function PostsQueTraen({ posts, sinCasar, visitasSinCasar, error }: { posts: PostMes[]; sinCasar: number | null; visitasSinCasar: number | null; error: string | null }) {
  const [todos, setTodos] = useState(false);
  const lista = todos ? posts : posts.slice(0, VISIBLES);
  const conDemos = posts.filter((p) => p.solicitudes > 0).length;

  if (!posts.length) return <p className="text-[14px] text-text-muted">Sin posts publicados este mes.</p>;

  return (
    <div className="space-y-3 min-w-0">
      <p className="text-[13px] text-text-muted">
        {conDemos === 0 ? 'Ningún post tiene una demo casada este mes' : conDemos === 1 ? '1 post con demos casadas' : `${conDemos} posts con demos casadas`}
        {sinCasar != null && sinCasar > 0 && (
          <>
            {' · '}
            {sinCasar === 1 ? '1 solicitud' : `${sinCasar} solicitudes`} sin casar con un post (llegan sin el UTM de una publicación, o desde el perfil, o hay varios posts posibles ese día)
          </>
        )}
        {visitasSinCasar != null && visitasSinCasar > 0 && (
          <>
            {' · '}
            {cantidad(visitasSinCasar)} {visitasSinCasar === 1 ? 'visita' : 'visitas'} con UTM de post sin casar con uno
          </>
        )}
        {error && <> · demos: {error}</>}
      </p>

      {/* Escritorio: tabla */}
      <div className="hidden md:block bg-bg-card border border-border rounded-xl overflow-hidden">
        <table className="w-full text-[13px]">
          <thead>
            <tr className="text-left text-[12px] text-text-muted border-b border-border">
              <th scope="col" className="font-semibold px-4 py-2.5">Post</th>
              <th scope="col" className="font-semibold px-3 py-2.5 text-right">Demos</th>
              <th scope="col" className="font-semibold px-3 py-2.5 text-right">Impresiones</th>
              <th scope="col" className="font-semibold px-4 py-2.5 text-right" title="Visitas a neety.com con el enlace de este post en el mes, según PostHog">Visitas</th>
            </tr>
          </thead>
          <tbody>
            {lista.map((p) => (
              <tr key={p.id} className="border-b border-border/60 last:border-b-0 align-top">
                <td className="px-4 py-2.5 min-w-0">
                  <div className="text-[12px] text-text-muted">
                    {p.cuenta} · {fecha(p.publicado)}
                    {p.pilar && <> · {p.pilar.replace(/_/g, ' ')}</>}
                    {!p.del_mes && <> · publicado el mes anterior</>}
                  </div>
                  {p.url ? (
                    <a href={p.url} target="_blank" rel="noreferrer" className="text-text-primary hover:text-linkedin hover:underline line-clamp-1 break-all">
                      {p.gancho || 'Sin texto'}
                    </a>
                  ) : (
                    <span className="text-text-primary line-clamp-1">{p.gancho || 'Sin texto'}</span>
                  )}
                </td>
                <td className="px-3 py-2.5 text-right tabular-nums whitespace-nowrap"><Demos p={p} /></td>
                <td className="px-3 py-2.5 text-right tabular-nums text-text-secondary">{cantidad(p.impresiones)}</td>
                <td className="px-4 py-2.5 text-right tabular-nums text-m-clics" title={p.visitas == null ? 'Sin dato de PostHog' : undefined}>
                  {cantidad(p.visitas)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Móvil: tarjetas */}
      <ul className="md:hidden space-y-2">
        {lista.map((p) => (
          <li key={p.id} className="bg-bg-card border border-border rounded-xl px-3.5 py-3 min-w-0">
            <div className="text-[12px] text-text-muted">
              {p.cuenta} · {fecha(p.publicado)}
              {p.pilar && <> · {p.pilar.replace(/_/g, ' ')}</>}
            </div>
            {p.url ? (
              <a href={p.url} target="_blank" rel="noreferrer" className="block text-[14px] text-text-primary hover:underline line-clamp-2 break-words">
                {p.gancho || 'Sin texto'}
              </a>
            ) : (
              <span className="block text-[14px] text-text-primary line-clamp-2 break-words">{p.gancho || 'Sin texto'}</span>
            )}
            <dl className="mt-2 grid grid-cols-3 gap-2 text-[12px]">
              <div><dt className="text-text-muted">Demos</dt><dd className="tabular-nums"><Demos p={p} /></dd></div>
              <div><dt className="text-text-muted">Impresiones</dt><dd className="tabular-nums text-text-secondary">{cantidad(p.impresiones)}</dd></div>
              <div><dt className="text-text-muted">Visitas</dt><dd className="tabular-nums text-m-clics">{cantidad(p.visitas)}</dd></div>
            </dl>
          </li>
        ))}
      </ul>

      {posts.length > VISIBLES && (
        <button
          type="button"
          onClick={() => setTodos((x) => !x)}
          aria-expanded={todos}
          className="h-9 px-4 rounded-full border border-border bg-bg-card text-[13px] font-semibold text-text-primary hover:border-text-muted"
        >
          {todos ? 'Ver solo los 10 primeros' : `Ver los ${posts.length} posts`}
        </button>
      )}
    </div>
  );
}

/** Los leads de LinkedIn por pilar, en barras horizontales. */
export function LeadsPorPilar({ porPilar, total }: { porPilar: Record<string, number> | null; total: number | null }) {
  if (!porPilar) return <p className="text-[14px] text-text-muted">Sin dato de la web.</p>;
  const filas = Object.entries(porPilar).sort((a, b) => b[1] - a[1]);
  const max = Math.max(1, ...filas.map(([, n]) => n));
  return (
    <div className="bg-bg-card border border-border rounded-xl p-4 space-y-3 min-w-0">
      <div>
        <h3 className="text-[13px] font-semibold text-text-secondary">Leads de LinkedIn por pilar</h3>
        <p className="text-[12px] text-text-muted">
          {total != null ? `${cantidad(total)} leads llegan desde LinkedIn. ` : ''}La web guarda el pilar del enlace, no el post: por eso van por pilar.
        </p>
      </div>
      {filas.length === 0 ? (
        <p className="text-[13px] text-text-muted">Ningún lead de LinkedIn este mes.</p>
      ) : (
        <ul className="space-y-2">
          {filas.map(([pilar, n]) => (
            <li key={pilar} className="grid grid-cols-[minmax(0,7rem)_minmax(0,1fr)_auto] items-center gap-2 text-[13px]">
              <span className="truncate text-text-secondary">{pilar.replace(/[-_]/g, ' ')}</span>
              <span className="h-2 rounded-full bg-bg-secondary overflow-hidden" aria-hidden="true">
                <span className="block h-full rounded-full bg-accent" style={{ width: `${(n / max) * 100}%` }} />
              </span>
              <span className="tabular-nums font-semibold text-text-primary">{n}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
