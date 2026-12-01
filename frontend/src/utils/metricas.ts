/**
 * Formato y cuentas de la pestaña Métricas (2026-12-01), sin React para poder
 * probarlas. Lo que falta sale como «—».
 */
import { cantidad, porcentaje } from './formatoMetricas';
import type { Evaluacion, Unidad } from '../components/metricas/tipos';

/** Un valor según su unidad: 574279 → «574.279»; 0.35 → «35,0 %». */
export function valorTexto(v: number | null | undefined, unidad: Unidad): string {
  return unidad === 'porcentaje' ? porcentaje(v) : cantidad(v == null ? v : Math.round(v));
}

/** Para ejes y tiras: 574279 → «574 mil»; 1250000 → «1,3 M»; 950 → «950». */
export function compacto(v: number | null | undefined): string {
  if (v == null || !Number.isFinite(v)) return '—';
  const a = Math.abs(v);
  const coma = (x: number, dec: number) => x.toFixed(dec).replace('.', ',').replace(/,0$/, '');
  if (a >= 1_000_000) return `${coma(v / 1_000_000, 1)} M`;
  if (a >= 10_000) return `${Math.round(v / 1000)} mil`;
  if (a >= 1000) return `${coma(v / 1000, 1)} mil`;
  return String(Math.round(v));
}

/** Lo que se ve en el input del lápiz: los porcentajes, en %. */
export function aEntrada(v: number | null, unidad: Unidad): string {
  if (v == null) return '';
  return unidad === 'porcentaje' ? String(+(v * 100).toFixed(2)).replace('.', ',') : String(v);
}

/** Lo que se manda a la API desde el input: '' = sin fijar; NaN si no es un número. */
export function deEntrada(s: string, unidad: Unidad): number | null {
  const limpio = s.trim().replace(/\s/g, '').replace(/%$/, '');
  if (!limpio) return null;
  // «650.000» y «650000» valen; «35,5» es 35,5.
  const n = Number(unidad === 'porcentaje' ? limpio.replace(',', '.') : limpio.replace(/\./g, '').replace(',', '.'));
  if (!Number.isFinite(n)) return NaN;
  return unidad === 'porcentaje' ? n / 100 : n;
}

export type Tono = 'bien' | 'mal' | 'neutro';

/** La etiqueta de estado de una tarjeta. */
export function textoEstado(e: Evaluacion, unidad: Unidad, mesEnCurso: boolean): { texto: string; tono: Tono } {
  switch (e.estado) {
    case 'cumplido':
      return { texto: mesEnCurso && unidad === 'porcentaje' ? 'Por encima del objetivo' : 'Objetivo cumplido', tono: 'bien' };
    case 'no_cumplido':
      return { texto: mesEnCurso && unidad === 'porcentaje' ? 'Por debajo del objetivo' : 'Objetivo no cumplido', tono: 'mal' };
    case 'delante':
      return { texto: 'Por delante del ritmo', tono: 'bien' };
    case 'detras':
      return { texto: 'Por detrás del ritmo', tono: 'mal' };
    case 'sin_objetivo':
      return { texto: 'Sin objetivo', tono: 'neutro' };
    default:
      return { texto: 'Sin dato', tono: 'neutro' };
  }
}

/**
 * El ancho de cada paso del embudo (0-1), en escala logarítmica: de 574.000
 * impresiones a 14 demos hay cinco órdenes de magnitud, y en lineal los pasos de
 * abajo no se verían. Un paso sin dato toma el ancho del anterior.
 */
export function anchosEmbudo(valores: (number | null)[], min = 0.22): number[] {
  const conDato = valores.filter((v): v is number => v != null && v > 0);
  const max = conDato.length ? Math.max(...conDato) : 1;
  const techo = Math.log10(Math.max(max, 10));
  let anterior = 1;
  return valores.map((v) => {
    if (v == null) return anterior;
    const w = v <= 0 ? min : v >= max ? 1 : min + (1 - min) * Math.max(0, Math.log10(Math.max(v, 1))) / techo;
    anterior = Math.min(1, Math.max(min, w));
    return anterior;
  });
}

const MESES_CORTOS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sept', 'oct', 'nov', 'dic'];

/** «2026-11-30» → «30 nov». */
export function diaCorto(fecha: string): string {
  const [, m, d] = fecha.split('-').map(Number);
  return `${d} ${MESES_CORTOS[m - 1]}`;
}

/** «2026-11-24» → «24/11». */
export function diaNumerico(fecha: string): string {
  const [, m, d] = fecha.split('-');
  return `${d}/${m}`;
}

/** «2026-12» → «dic 2026». */
export function mesCorto(mes: string): string {
  const [a, m] = mes.split('-').map(Number);
  return `${MESES_CORTOS[m - 1]} ${a}`;
}

/** +20 / −3 / 0, con el signo menos tipográfico. */
export function conSigno(n: number | null): string {
  if (n == null) return '—';
  if (n > 0) return `+${n.toLocaleString('es-ES')}`;
  if (n < 0) return `−${Math.abs(n).toLocaleString('es-ES')}`;
  return '0';
}
