import { Link } from 'react-router-dom';
import { cantidad, porcentaje } from '../../utils/formatoMetricas';
import { diaNumerico } from '../../utils/metricas';
import type { CorreoMes, RespuestaMetricas } from './tipos';

/**
 * La newsletter correo a correo (2026-12-01): apertura real, clic único, bajas y
 * demos de cada envío del mes, en verde o en rojo contra su objetivo. Las cifras
 * son las mismas que la ficha de cada correo en la página Newsletter.
 */

function Tasa({ v, cumple }: { v: number | null; cumple: boolean | null }) {
  const color = cumple == null ? 'text-text-secondary' : cumple ? 'text-success' : 'text-danger';
  return (
    <span className={`tabular-nums font-semibold ${color}`}>
      {porcentaje(v)}
      {cumple != null && <span className="sr-only">{cumple ? ' (cumple el objetivo)' : ' (por debajo del objetivo)'}</span>}
    </span>
  );
}

function nombre(c: CorreoMes): string {
  return c.numero != null ? `Correo ${c.numero}` : c.clave;
}

export default function NewsletterCorreos({ nl, mes }: { nl: RespuestaMetricas['newsletter']; mes: string }) {
  if (nl.error) return <p className="text-[14px] text-danger">No se han podido leer los correos: {nl.error}</p>;
  if (!nl.correos.length) return <p className="text-[14px] text-text-muted">Sin correos enviados este mes.</p>;
  const enlace = (c: CorreoMes) => `/newsletter?m=${mes}&c=${encodeURIComponent(c.clave)}`;
  const objetivos = (
    <p className="text-[12px] text-text-muted">
      Objetivos: apertura real {nl.objetivo_apertura != null ? `≥ ${porcentaje(nl.objetivo_apertura)}` : 'sin fijar'} · clic único{' '}
      {nl.objetivo_clic != null ? `≥ ${porcentaje(nl.objetivo_clic)}` : 'sin fijar'}. Las medias del mes van ponderadas por entregados.
    </p>
  );
  const cumpleMedia = (v: number | null, o: number | null) => (v == null || o == null ? null : v >= o);

  return (
    <div className="space-y-3 min-w-0">
      {objetivos}
      <div className="hidden md:block bg-bg-card border border-border rounded-xl overflow-hidden">
        <table className="w-full text-[13px]">
          <thead>
            <tr className="text-left text-[12px] text-text-muted border-b border-border">
              <th scope="col" className="font-semibold px-4 py-2.5">Correo</th>
              <th scope="col" className="font-semibold px-3 py-2.5 text-right">Entregados</th>
              <th scope="col" className="font-semibold px-3 py-2.5 text-right">Apertura real</th>
              <th scope="col" className="font-semibold px-3 py-2.5 text-right">Clic único</th>
              <th scope="col" className="font-semibold px-3 py-2.5 text-right">Bajas</th>
              <th scope="col" className="font-semibold px-4 py-2.5 text-right">Demos</th>
            </tr>
          </thead>
          <tbody>
            {nl.correos.map((c) => (
              <tr key={c.id} className="border-b border-border/60 align-top">
                <td className="px-4 py-2.5 min-w-0">
                  <div className="text-[12px] text-text-muted">
                    {nombre(c)} · {diaNumerico(c.fecha)}
                    {c.hora && ` ${c.hora}`} · {c.remitente}
                    {c.listas?.length ? ` · lista ${c.listas.join(', ')}` : ''}
                  </div>
                  <Link to={enlace(c)} className="text-text-primary hover:text-accent hover:underline line-clamp-1 break-all">
                    {c.asunto}
                  </Link>
                </td>
                <td className="px-3 py-2.5 text-right tabular-nums text-text-secondary">{cantidad(c.entregados)}</td>
                <td className="px-3 py-2.5 text-right"><Tasa v={c.apertura_real} cumple={c.cumple_apertura} /></td>
                <td className="px-3 py-2.5 text-right"><Tasa v={c.clic} cumple={c.cumple_clic} /></td>
                <td className="px-3 py-2.5 text-right tabular-nums text-text-secondary">{cantidad(c.bajas)}</td>
                <td className="px-4 py-2.5 text-right tabular-nums text-text-secondary">{cantidad(c.demos)}</td>
              </tr>
            ))}
            <tr className="bg-bg-secondary/60 font-semibold">
              <th scope="row" className="px-4 py-2.5 text-left text-text-primary">Mes ({nl.correos.length} correos)</th>
              <td className="px-3 py-2.5 text-right tabular-nums">{cantidad(nl.entregados)}</td>
              <td className="px-3 py-2.5 text-right"><Tasa v={nl.apertura_media} cumple={cumpleMedia(nl.apertura_media, nl.objetivo_apertura)} /></td>
              <td className="px-3 py-2.5 text-right"><Tasa v={nl.clic_medio} cumple={cumpleMedia(nl.clic_medio, nl.objetivo_clic)} /></td>
              <td className="px-3 py-2.5 text-right tabular-nums">{cantidad(nl.bajas)}</td>
              <td className="px-4 py-2.5 text-right tabular-nums">{cantidad(nl.demos)}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <ul className="md:hidden space-y-2">
        {nl.correos.map((c) => (
          <li key={c.id} className="bg-bg-card border border-border rounded-xl px-3.5 py-3 min-w-0">
            <div className="text-[12px] text-text-muted">
              {nombre(c)} · {diaNumerico(c.fecha)} · {c.remitente}
            </div>
            <Link to={enlace(c)} className="block text-[14px] text-text-primary hover:underline break-words">
              {c.asunto}
            </Link>
            <dl className="mt-2 grid grid-cols-4 gap-2 text-[12px]">
              <div><dt className="text-text-muted">Apertura</dt><dd><Tasa v={c.apertura_real} cumple={c.cumple_apertura} /></dd></div>
              <div><dt className="text-text-muted">Clic</dt><dd><Tasa v={c.clic} cumple={c.cumple_clic} /></dd></div>
              <div><dt className="text-text-muted">Bajas</dt><dd className="tabular-nums">{cantidad(c.bajas)}</dd></div>
              <div><dt className="text-text-muted">Demos</dt><dd className="tabular-nums">{cantidad(c.demos)}</dd></div>
            </dl>
          </li>
        ))}
        <li className="bg-bg-secondary border border-border rounded-xl px-3.5 py-3 text-[13px]">
          <b className="text-text-primary">Mes:</b> apertura <Tasa v={nl.apertura_media} cumple={cumpleMedia(nl.apertura_media, nl.objetivo_apertura)} /> · clic{' '}
          <Tasa v={nl.clic_medio} cumple={cumpleMedia(nl.clic_medio, nl.objetivo_clic)} /> · {cantidad(nl.bajas)} bajas
        </li>
      </ul>
    </div>
  );
}
