import type { IconoFase } from './datos';

/**
 * Los iconos de las fases de /cadena (2026-12-01): trazos de 24 px en
 * `currentColor`, así toman el color del bloque en claro y en oscuro. Sin
 * librería: son doce y no cambian.
 */
const TRAZOS: Record<IconoFase, string[]> = {
  ideas: ['M9 18h6', 'M10 21h4', 'M12 3a6 6 0 0 0-3.6 10.8c.7.5 1.1 1.3 1.1 2.2h5c0-.9.4-1.7 1.1-2.2A6 6 0 0 0 12 3Z'],
  planificar: ['M4 6.5A1.5 1.5 0 0 1 5.5 5h13A1.5 1.5 0 0 1 20 6.5v12a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5Z', 'M4 10h16', 'M8.5 3v4', 'M15.5 3v4', 'M8 14h3', 'M13 14h3', 'M8 17h3'],
  escribir: ['M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16Z', 'M13.5 6.5l4 4', 'M14 20h6'],
  corregir: ['M4 5.5A1.5 1.5 0 0 1 5.5 4h9A1.5 1.5 0 0 1 16 5.5v6a1.5 1.5 0 0 1-1.5 1.5H9l-3.5 3v-3h0A1.5 1.5 0 0 1 4 11.5Z', 'M19 9h.5A1.5 1.5 0 0 1 21 10.5v6a1.5 1.5 0 0 1-1.5 1.5H19v3l-3.5-3H12a1.5 1.5 0 0 1-1.5-1.5V16'],
  publicar: ['M21 3 10.5 13.5', 'M21 3l-6.5 18-4-7.5L3 9.5Z'],
  medir: ['M4 20h16', 'M6.5 20v-6', 'M11 20V9', 'M15.5 20v-8', 'M20 20V5'],
  entradas: ['M4 13.5h4.5l1.5 2.5h4l1.5-2.5H20', 'M4 13.5V18a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4.5L17.5 6.5A2 2 0 0 0 15.6 5H8.4a2 2 0 0 0-1.9 1.5Z', 'M12 2v7', 'M9.5 6.5 12 9l2.5-2.5'],
  listas: ['M9 6h11', 'M9 12h11', 'M9 18h11', 'M4.5 6h.01', 'M4.5 12h.01', 'M4.5 18h.01'],
  inversiones: ['M3 20h18', 'M4 20V11l5 3V11l5 3V7h6v13', 'M16.5 7V3.5h2V7', 'M8 17h1.5', 'M13 17h1.5'],
  radar: ['M12 12 18.5 5.5', 'M20.5 12A8.5 8.5 0 1 1 12 3.5', 'M16.2 12A4.2 4.2 0 1 1 12 7.8', 'M12 12h.01'],
  respuestas: ['M4 6.5A1.5 1.5 0 0 1 5.5 5h13A1.5 1.5 0 0 1 20 6.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 15.5Z', 'm4.5 6 7.5 6 7.5-6', 'M9 21l-2-2 2-2', 'M7 19h6'],
  ventas: ['M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z', 'M3 20a6 6 0 0 1 9.5-4.9', 'm15 18 2 2 4-4.5'],
};

export function IconoFaseSvg({ icono, size = 24, className }: { icono: IconoFase; size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {TRAZOS[icono].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

/** Automático (círculo) o decide una persona (rombo): los mismos signos de siempre. */
export function Senal({ decide, color, size = 10 }: { decide: boolean; color: string; size?: number }) {
  return decide ? (
    <svg width={size} height={size} viewBox="0 0 10 10" aria-hidden="true" className="shrink-0">
      <path d="M5 0.5 9.5 5 5 9.5 0.5 5Z" style={{ fill: color }} />
    </svg>
  ) : (
    <svg width={size} height={size} viewBox="0 0 10 10" aria-hidden="true" className="shrink-0">
      <circle cx="5" cy="5" r="3.6" style={{ fill: 'none', stroke: color, strokeWidth: 1.6 }} />
    </svg>
  );
}

export function Flechita({ dir = 'der', size = 16 }: { dir?: 'der' | 'izq' | 'abajo'; size?: number }) {
  const d = dir === 'der' ? 'M5 12h14M13 6l6 6-6 6' : dir === 'izq' ? 'M19 12H5M11 6l-6 6 6 6' : 'M12 5v14M6 13l6 6 6-6';
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

export function IconoVuelta({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
      <path d="M3 3v5h5" />
    </svg>
  );
}
