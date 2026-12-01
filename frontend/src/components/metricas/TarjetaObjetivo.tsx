import { useId, useState } from 'react';
import InfoHint from '../InfoHint';
import { apiPut } from '../../hooks/useApi';
import { aEntrada, deEntrada, mesCorto, textoEstado, valorTexto, type Tono } from '../../utils/metricas';
import { tituloMes } from '../../utils/calendarioMes';
import type { Tarjeta } from './tipos';

/**
 * Una métrica contra su objetivo (2026-12-01): el valor del mes, el objetivo con
 * su lápiz, la barra de avance y, en el mes en curso, una marca con lo que
 * tocaría llevar a esta altura del mes.
 */

const TONO: Record<Tono, string> = {
  bien: 'text-success bg-success/10 border-success/30',
  mal: 'text-danger bg-danger/10 border-danger/30',
  neutro: 'text-text-muted bg-bg-secondary border-border',
};
const BARRA: Record<Tono, string> = { bien: 'bg-success', mal: 'bg-danger', neutro: 'bg-text-muted/50' };

function cuando(iso: string | null): string {
  if (!iso) return '';
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? '' : d.toLocaleDateString('es-ES', { timeZone: 'Europe/Madrid', day: 'numeric', month: 'numeric', year: 'numeric' });
}

function Lapiz() {
  return (
    <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M10.8 2.7l2.5 2.5-7.8 7.8-3 .5.5-3z" />
      <path d="M9.4 4.1l2.5 2.5" />
    </svg>
  );
}

export default function TarjetaObjetivo({
  t,
  mes,
  enCurso,
  puedoEditar,
  onCambio,
}: {
  t: Tarjeta;
  mes: string;
  enCurso: boolean;
  puedoEditar: boolean;
  onCambio: () => void;
}) {
  const [editando, setEditando] = useState(false);
  const [entrada, setEntrada] = useState('');
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const idEntrada = useId();

  const obj = t.objetivo?.valor ?? null;
  const estado = textoEstado(t.evaluacion, t.unidad, enCurso);
  const avance = t.evaluacion.avance;
  const relleno = avance == null ? 0 : Math.min(1, Math.max(0, avance));
  // La marca del ritmo: dónde tocaría ir hoy, sobre el objetivo.
  const marca = t.evaluacion.esperado != null && obj ? Math.min(1, t.evaluacion.esperado / obj) : null;
  const sufijo = t.unidad === 'porcentaje' ? '%' : '';

  const abrir = () => {
    setEntrada(aEntrada(obj, t.unidad));
    setError(null);
    setEditando(true);
  };

  const guardar = async (e: React.FormEvent) => {
    e.preventDefault();
    const valor = deEntrada(entrada, t.unidad);
    if (valor != null && (Number.isNaN(valor) || valor < 0)) {
      setError('Escribe un número, o déjalo vacío para quitar el objetivo');
      return;
    }
    setGuardando(true);
    setError(null);
    try {
      await apiPut('/api/metricas/objetivos', { metrica: t.clave, valor, mes });
      setEditando(false);
      onCambio();
    } catch (err) {
      setError(err instanceof Error && err.message ? err.message : 'No se ha podido guardar');
    } finally {
      setGuardando(false);
    }
  };

  const desde = t.objetivo ? (t.objetivo.desde === 'defecto' ? 'por defecto' : `desde ${mesCorto(t.objetivo.desde)}`) : '';
  const quien = t.objetivo?.cambiado_por ? `${t.objetivo.cambiado_por}${t.objetivo.cambiado_at ? `, el ${cuando(t.objetivo.cambiado_at)}` : ''}` : '';
  const detalleObjetivo = [desde && `Objetivo ${desde}`, quien && `puesto por ${quien}`].filter(Boolean).join(' · ');

  return (
    <article className="bg-bg-card border border-border rounded-xl p-4 flex flex-col gap-3 min-w-0" aria-labelledby={`${idEntrada}-t`}>
      <header className="flex items-start justify-between gap-2">
        <h3 id={`${idEntrada}-t`} className="text-[13px] font-semibold text-text-secondary leading-snug">
          {t.nombre}
          <InfoHint text={t.fuente} />
        </h3>
        <span className={`shrink-0 px-2 py-0.5 rounded-full border text-[11px] font-semibold whitespace-nowrap ${TONO[estado.tono]}`}>{estado.texto}</span>
      </header>

      <div className="min-w-0">
        {t.valor != null ? (
          <p className="font-display text-[28px] leading-none font-semibold text-text-primary tabular-nums">{valorTexto(t.valor, t.unidad)}</p>
        ) : (
          <p className="text-[14px] text-text-muted">Sin dato · {t.sin_dato}</p>
        )}
      </div>

      {editando ? (
        <form onSubmit={guardar} className="space-y-2">
          <label htmlFor={idEntrada} className="block text-[12px] text-text-muted">
            Objetivo{t.sentido === 'max' ? ' (máximo)' : ''} desde {tituloMes(mes).toLowerCase()} en adelante
          </label>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <input
                id={idEntrada}
                autoFocus
                inputMode="decimal"
                value={entrada}
                onChange={(e) => setEntrada(e.target.value)}
                onKeyDown={(e) => e.key === 'Escape' && setEditando(false)}
                placeholder="Sin fijar"
                className="w-32 h-9 rounded-lg border border-border bg-bg-secondary px-3 pr-7 text-[14px] text-text-primary tabular-nums focus:outline-none focus:border-accent"
              />
              {sufijo && <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[13px] text-text-muted">{sufijo}</span>}
            </div>
            <button type="submit" disabled={guardando} className="h-9 px-3.5 rounded-full bg-accent text-on-accent text-[13px] font-semibold disabled:opacity-60">
              {guardando ? 'Guardando…' : 'Guardar'}
            </button>
            <button type="button" onClick={() => setEditando(false)} className="h-9 px-3 rounded-full text-[13px] font-semibold text-text-secondary hover:text-text-primary">
              Cancelar
            </button>
          </div>
          <p className="text-[12px] text-text-muted">Vacío deja la métrica sin objetivo. Los meses anteriores conservan el suyo.</p>
          {error && <p role="alert" className="text-[12px] text-danger">{error}</p>}
        </form>
      ) : (
        <div className="flex items-center gap-1.5 text-[13px] text-text-muted min-w-0" title={detalleObjetivo || undefined}>
          {obj != null ? (
            <span className="tabular-nums">
              {t.sentido === 'max' ? 'Máximo' : 'Objetivo'} <b className="font-semibold text-text-secondary">{valorTexto(obj, t.unidad)}</b>
              {avance != null && t.unidad === 'numero' && <> · {Math.round(avance * 100)} %</>}
            </span>
          ) : (
            <span>{t.sin_objetivo}</span>
          )}
          {puedoEditar && (
            <button
              type="button"
              onClick={abrir}
              aria-label={`Cambiar el objetivo de ${t.nombre}`}
              title="Cambiar el objetivo"
              className="shrink-0 w-7 h-7 grid place-items-center rounded-full text-text-muted hover:text-accent hover:bg-bg-hover"
            >
              <Lapiz />
            </button>
          )}
        </div>
      )}

      {obj != null && t.valor != null && (
        <div className="space-y-1.5">
          <div
            className="relative h-2 rounded-full bg-bg-secondary border border-border/60"
            role="img"
            aria-label={`${Math.round((avance ?? 0) * 100)} % del objetivo${t.evaluacion.esperado != null ? `; a esta altura del mes tocaría ${valorTexto(t.evaluacion.esperado, t.unidad)}` : ''}`}
          >
            <div className={`absolute inset-y-0 left-0 rounded-full ${BARRA[estado.tono]}`} style={{ width: `${relleno * 100}%` }} />
            {marca != null && (
              <div className="absolute -top-1 -bottom-1 w-0.5 rounded bg-text-primary" style={{ left: `calc(${marca * 100}% - 1px)` }} aria-hidden="true" />
            )}
          </div>
          {t.evaluacion.esperado != null && (
            <p className="text-[12px] text-text-muted tabular-nums">Hoy tocaría llevar {valorTexto(t.evaluacion.esperado, t.unidad)}</p>
          )}
        </div>
      )}

      {t.nota && <p className="text-[12px] text-text-muted">{t.nota}</p>}
    </article>
  );
}
