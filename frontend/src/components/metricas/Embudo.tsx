import { useId } from 'react';
import { anchosEmbudo } from '../../utils/metricas';
import { cantidad, porcentaje } from '../../utils/formatoMetricas';
import type { PasoEmbudo } from './tipos';

/**
 * El embudo del mes (2026-12-01), dibujado a mano en SVG con los colores de la
 * marca: del naranja de Neety arriba al violeta abajo. Cada paso es una franja
 * que se estrecha hasta el ancho del siguiente (escala logarítmica: si no, de
 * medio millón de impresiones a 14 demos no se vería nada). Los pasos sin dato
 * van punteados y sin relleno, con lo que falta para tenerlos.
 */

const ALTO = 76;
// El paso de referencia del %, en corto para que quepa en una línea en el móvil.
const CORTO: Record<string, string> = { 'Visitas a neety.com': 'visitas', 'Solicitudes de demo': 'solicitudes', 'Demos con hora': 'demos con hora' };
const corto = (nombre: string) => CORTO[nombre] || nombre.toLowerCase(); // alto de cada paso, en px (las filas de texto usan el mismo)
const HUECO = 4;

export default function Embudo({ pasos }: { pasos: PasoEmbudo[] }) {
  const id = useId().replace(/:/g, '');
  const anchos = anchosEmbudo(pasos.map((p) => p.valor));
  const n = pasos.length;
  // viewBox: 100 de ancho y ALTO por paso; con preserveAspectRatio="none" se estira a lo ancho.
  const total = n * ALTO;
  const forma = (i: number) => {
    const arriba = anchos[i];
    const abajo = i + 1 < n ? anchos[i + 1] : anchos[i] * 0.92;
    const y0 = i * ALTO + HUECO / 2;
    const y1 = (i + 1) * ALTO - HUECO / 2;
    const x = (w: number) => [(50 - w * 50).toFixed(2), (50 + w * 50).toFixed(2)];
    const [a0, a1] = x(arriba);
    const [b0, b1] = x(abajo);
    return `M${a0},${y0} L${a1},${y0} L${b1},${y1} L${b0},${y1} Z`;
  };

  return (
    <div className="grid grid-cols-[minmax(0,5fr)_minmax(0,6fr)] sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-x-4 sm:gap-x-8">
      <svg
        viewBox={`0 0 100 ${total}`}
        preserveAspectRatio="none"
        width="100%"
        height={total}
        role="img"
        aria-label="Embudo del mes"
        className="block"
      >
        <defs>
          {/* El degradado va en unidades del embudo entero: cada franja toma su tramo. */}
          <linearGradient id={`emb-${id}`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={total}>
            <stop offset="0%" style={{ stopColor: 'var(--color-naranja)' }} />
            <stop offset="100%" style={{ stopColor: 'var(--color-diamond)' }} />
          </linearGradient>
        </defs>
        {pasos.map((p, i) =>
          p.valor == null ? (
            <path
              key={p.clave}
              d={forma(i)}
              fill="none"
              stroke="currentColor"
              strokeDasharray="5 4"
              strokeWidth="1.25"
              vectorEffect="non-scaling-stroke"
              className="text-text-muted/70"
            />
          ) : (
            <path key={p.clave} d={forma(i)} fill={`url(#emb-${id})`} opacity={1 - i * 0.04} />
          ),
        )}
      </svg>

      <ol className="m-0 p-0 list-none">
        {pasos.map((p) => (
          <li key={p.clave} style={{ height: ALTO }} className="flex flex-col justify-center min-w-0 border-b border-border/50 last:border-b-0">
            <span className={`text-[12px] sm:text-[13px] font-semibold leading-tight ${p.valor == null ? 'text-text-muted' : 'text-text-secondary'}`}>{p.nombre}</span>
            {p.valor != null ? (
              <>
                <span className="font-display text-[19px] sm:text-[22px] font-semibold leading-tight text-text-primary tabular-nums">{cantidad(p.valor)}</span>
                {p.pct != null && p.sobre && (
                  <span className="text-[11px] sm:text-[12px] text-text-muted leading-tight tabular-nums truncate" title={`${porcentaje(p.pct)} sobre ${p.sobre.toLowerCase()}`}>
                    {porcentaje(p.pct)} sobre {corto(p.sobre)}
                  </span>
                )}
              </>
            ) : (
              <span className="text-[11px] sm:text-[12px] text-text-muted leading-snug italic">{p.sin_dato}</span>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
