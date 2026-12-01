import { cantidad } from '../../utils/formatoMetricas';
import { conSigno, diaCorto } from '../../utils/metricas';
import type { VariacionLista } from './tipos';

/**
 * Altas y bajas de las listas de Brevo en el mes (2026-12-01), de la foto diaria
 * que guarda el backend. Brevo no da fechas de alta ni de baja: lo anterior a la
 * primera foto no se puede reconstruir, y la variación sale cuando hay dos.
 */
export default function ListasBrevo({ listas, error }: { listas: VariacionLista[]; error: string | null }) {
  if (error) return <p className="text-[14px] text-danger">No se han podido leer las fotos: {error}</p>;
  const hayFotos = listas.some((l) => l.hasta || l.desde);
  return (
    <div className="space-y-3">
      {!hayFotos && (
        <p className="text-[13px] text-text-muted">
          Aún no hay fotos de este mes. El backend guarda cada día el total de cada lista; la variación sale en cuanto haya dos fotos.
        </p>
      )}
      <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {listas.map((l) => (
          <li key={l.lista} className="bg-bg-card border border-border rounded-xl p-4 min-w-0">
            <p className="text-[12px] text-text-muted">Lista {l.lista}</p>
            <h3 className="text-[14px] font-semibold text-text-primary truncate">{l.nombre || '—'}</h3>
            {l.hasta ? (
              <>
                <p className="mt-2 font-display text-[24px] leading-none font-semibold tabular-nums text-text-primary">
                  {cantidad(l.hasta.suscritos)} <span className="text-[13px] font-sans font-normal text-text-muted">suscritos</span>
                </p>
                {l.variacion != null ? (
                  <p className="mt-1.5 text-[13px] tabular-nums">
                    <span className={l.variacion > 0 ? 'text-success font-semibold' : l.variacion < 0 ? 'text-danger font-semibold' : 'text-text-secondary'}>
                      {conSigno(l.variacion)}
                    </span>{' '}
                    <span className="text-text-muted">
                      desde el {diaCorto(l.desde!.dia)}
                      {l.variacion_bloqueados != null && l.variacion_bloqueados !== 0 && <> · {conSigno(l.variacion_bloqueados)} bloqueados</>}
                    </span>
                  </p>
                ) : (
                  <p className="mt-1.5 text-[12px] text-text-muted">Una sola foto ({diaCorto(l.hasta.dia)}): la variación sale con la siguiente</p>
                )}
                {l.parcial && l.variacion != null && <p className="text-[12px] text-text-muted">No cubre el mes entero: las fotos empiezan el {diaCorto(l.desde!.dia)}</p>}
              </>
            ) : (
              <p className="mt-2 text-[13px] text-text-muted">Sin fotos en este mes</p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
