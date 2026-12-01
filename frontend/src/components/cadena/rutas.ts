/**
 * Las flechas de la cadena de montaje (2026-12-01).
 *
 * Las tarjetas son HTML (para que el texto se parta solo y respete el tema) y
 * las flechas, un SVG encima que se calcula con la posición real de cada
 * tarjeta. Aquí solo hay geometría: recibe cajas y devuelve trazados.
 *
 * Todas las flechas van en ángulo recto y por los pasillos (el hueco entre
 * columnas), nunca por encima de una tarjeta:
 *   - Paso de la cadena: recto si no hay nada en medio; si no, por el pasillo.
 *   - Bucle de aprendizaje: por arriba si las dos tarjetas tienen la salida de
 *     arriba libre, por abajo si la tienen abajo, y si no, sale al pasillo, baja
 *     al margen de abajo y vuelve por el pasillo de la tarjeta de destino.
 *   - El bucle sobre sí mismo (el validador) no pasa por aquí: lo pinta la
 *     propia tarjeta, con una flecha en círculo en su esquina.
 */

export type Pt = [number, number];

export interface Caja {
  l: number;
  t: number;
  r: number;
  b: number;
  cx: number;
  cy: number;
}

export interface Trazado {
  clave: string;
  tipo: 'flujo' | 'bucle';
  d: string;
  /** Dónde va el número del bucle. */
  marca?: Pt;
  n?: number;
}

type Lado = 'l' | 'r' | 't' | 'b';

const ESQUINA = 7;

/** Polilínea en ángulo recto con las esquinas redondeadas. */
export function redondo(entrada: Pt[], r = ESQUINA): string {
  const p = entrada.filter((q, i) => i === 0 || Math.abs(q[0] - entrada[i - 1][0]) > 0.5 || Math.abs(q[1] - entrada[i - 1][1]) > 0.5);
  if (p.length === 0) return '';
  let d = `M${p[0][0].toFixed(1)},${p[0][1].toFixed(1)}`;
  for (let i = 1; i < p.length - 1; i++) {
    const [x0, y0] = p[i - 1];
    const [x1, y1] = p[i];
    const [x2, y2] = p[i + 1];
    const d1 = Math.hypot(x1 - x0, y1 - y0);
    const d2 = Math.hypot(x2 - x1, y2 - y1);
    const rr = Math.min(r, d1 / 2, d2 / 2);
    if (rr < 0.5) {
      d += ` L${x1.toFixed(1)},${y1.toFixed(1)}`;
      continue;
    }
    const ax = x1 - ((x1 - x0) / d1) * rr;
    const ay = y1 - ((y1 - y0) / d1) * rr;
    const bx = x1 + ((x2 - x1) / d2) * rr;
    const by = y1 + ((y2 - y1) / d2) * rr;
    d += ` L${ax.toFixed(1)},${ay.toFixed(1)} Q${x1.toFixed(1)},${y1.toFixed(1)} ${bx.toFixed(1)},${by.toFixed(1)}`;
  }
  const u = p[p.length - 1];
  d += ` L${u[0].toFixed(1)},${u[1].toFixed(1)}`;
  return d;
}

/** ¿El segmento recto (horizontal o vertical) toca alguna caja, salvo las excluidas? */
function choca(a: Pt, b: Pt, cajas: Map<string, Caja>, fuera: string[]): boolean {
  const x0 = Math.min(a[0], b[0]) - 1;
  const x1 = Math.max(a[0], b[0]) + 1;
  const y0 = Math.min(a[1], b[1]) - 1;
  const y1 = Math.max(a[1], b[1]) + 1;
  for (const [id, c] of cajas) {
    if (fuera.includes(id)) continue;
    if (x1 > c.l + 2 && x0 < c.r - 2 && y1 > c.t + 2 && y0 < c.b - 2) return true;
  }
  return false;
}

function puntoLado(c: Caja, lado: Lado, i: number, k: number): Pt {
  // Varias flechas por el mismo lado se reparten, para que no lleguen todas al mismo punto.
  const paso = lado === 'l' || lado === 'r' ? 12 : 18;
  const desv = (i - (k - 1) / 2) * paso;
  if (lado === 'l') return [c.l, clamp(c.cy + desv, c.t + 8, c.b - 8)];
  if (lado === 'r') return [c.r, clamp(c.cy + desv, c.t + 8, c.b - 8)];
  if (lado === 't') return [clamp(c.cx + desv, c.l + 10, c.r - 10), c.t];
  return [clamp(c.cx + desv, c.l + 10, c.r - 10), c.b];
}

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

interface Plan {
  clave: string;
  de: string;
  a: string;
  ls: Lado;
  lt: Lado;
  forma: 'v' | 'h' | 'pasillo';
}

/** Las flechas de la cadena en escritorio (cuadrícula de columnas y carriles). */
export function rutasEscritorio(
  cajas: Map<string, Caja>,
  flechas: { de: string; a: string }[],
  bucles: { n: number; de: string; a: string }[],
  hueco: number,
): Trazado[] {
  const planes: Plan[] = [];
  for (const f of flechas) {
    const s = cajas.get(f.de);
    const t = cajas.get(f.a);
    if (!s || !t) continue;
    const clave = `${f.de}>${f.a}`;
    const solapa = s.l < t.r - 4 && t.l < s.r - 4;
    if (solapa) {
      const x = (Math.max(s.l, t.l) + Math.min(s.r, t.r)) / 2;
      const abajo = t.t >= s.b;
      const a: Pt = [x, abajo ? s.b : s.t];
      const b: Pt = [x, abajo ? t.t : t.b];
      if (!choca(a, b, cajas, [f.de, f.a])) planes.push({ clave, de: f.de, a: f.a, ls: abajo ? 'b' : 't', lt: abajo ? 't' : 'b', forma: 'v' });
      else planes.push({ clave, de: f.de, a: f.a, ls: 'l', lt: 'l', forma: 'pasillo' });
    } else if (t.l >= s.r) {
      planes.push({ clave, de: f.de, a: f.a, ls: 'r', lt: 'l', forma: 'h' });
    } else {
      planes.push({ clave, de: f.de, a: f.a, ls: 'l', lt: 'r', forma: 'h' });
    }
  }

  // Reparto de los puntos de salida y llegada por lado, ordenados por la posición del otro extremo.
  const porLado = new Map<string, { plan: Plan; extremo: 's' | 't'; otro: Caja }[]>();
  const apunta = (id: string, lado: Lado, plan: Plan, extremo: 's' | 't', otro: Caja) => {
    const k = `${id}:${lado}`;
    if (!porLado.has(k)) porLado.set(k, []);
    porLado.get(k)!.push({ plan, extremo, otro });
  };
  for (const p of planes) {
    apunta(p.de, p.ls, p, 's', cajas.get(p.a)!);
    apunta(p.a, p.lt, p, 't', cajas.get(p.de)!);
  }
  const puertos = new Map<string, Pt>();
  for (const [k, lista] of porLado) {
    const [id, lado] = k.split(':') as [string, Lado];
    const c = cajas.get(id)!;
    lista.sort((x, y) => (lado === 'l' || lado === 'r' ? x.otro.cy - y.otro.cy : x.otro.cx - y.otro.cx));
    lista.forEach((e, i) => puertos.set(`${e.plan.clave}:${e.extremo}`, puntoLado(c, lado, i, lista.length)));
  }

  const usoPasillo = new Map<number, number>();
  const enPasillo = (x: number) => {
    const k = Math.round(x / 4);
    const n = usoPasillo.get(k) || 0;
    usoPasillo.set(k, n + 1);
    return x + [0, -5, 5, -10, 10][n % 5];
  };

  const out: Trazado[] = [];
  for (const p of planes) {
    const s = cajas.get(p.de)!;
    const t = cajas.get(p.a)!;
    const a = puertos.get(`${p.clave}:s`)!;
    const b = puertos.get(`${p.clave}:t`)!;
    let pts: Pt[];
    if (p.forma === 'v') {
      const my = (a[1] + b[1]) / 2;
      pts = [a, [a[0], my], [b[0], my], b];
    } else if (p.forma === 'pasillo') {
      const xg = enPasillo(Math.min(s.l, t.l) - hueco / 2);
      pts = [a, [xg, a[1]], [xg, b[1]], b];
    } else if (p.ls === 'r') {
      // Se baja o se sube por el pasillo de la tarjeta de destino; si el tramo recto choca, por el de salida.
      let xg = t.l - hueco / 2;
      if (choca(a, [xg, a[1]], cajas, [p.de, p.a])) xg = s.r + hueco / 2;
      xg = enPasillo(xg);
      pts = Math.abs(a[1] - b[1]) < 2 ? [a, b] : [a, [xg, a[1]], [xg, b[1]], b];
    } else {
      let xg = t.r + hueco / 2;
      if (choca(a, [xg, a[1]], cajas, [p.de, p.a])) xg = s.l - hueco / 2;
      xg = enPasillo(xg);
      pts = Math.abs(a[1] - b[1]) < 2 ? [a, b] : [a, [xg, a[1]], [xg, b[1]], b];
    }
    out.push({ clave: p.clave, tipo: 'flujo', d: redondo(pts) });
  }

  // Bucles.
  const todas = [...cajas.values()];
  const arriba = Math.min(...todas.map((c) => c.t));
  const abajo = Math.max(...todas.map((c) => c.b));
  let nArriba = 0;
  let nAbajo = 0;
  // Dos bucles que llegan a la misma tarjeta por el lado entran a alturas distintas.
  const llegadas = new Map<string, number>();
  const salidaLibre = (id: string, c: Caja, x: number, haciaArriba: boolean) =>
    !choca([x, haciaArriba ? c.t : c.b], [x, haciaArriba ? arriba - 4 : abajo + 4], cajas, [id]);

  for (const bu of bucles) {
    const s = cajas.get(bu.de);
    const t = cajas.get(bu.a);
    if (!s || !t) continue;
    const clave = `bucle-${bu.n}`;
    // El bucle sobre la propia tarjeta (el validador) lo pinta la tarjeta: ver Diagrama.tsx.
    if (bu.de === bu.a) continue;
    const sx = s.cx + 26;
    const tx = t.cx - 26;
    let pts: Pt[];
    if (salidaLibre(bu.de, s, sx, true) && salidaLibre(bu.a, t, tx, true)) {
      const gy = arriba - 16 - nArriba++ * 13;
      pts = [[sx, s.t], [sx, gy], [tx, gy], [tx, t.t]];
    } else if (salidaLibre(bu.de, s, sx, false) && salidaLibre(bu.a, t, tx, false)) {
      const gy = abajo + 16 + nAbajo++ * 13;
      pts = [[sx, s.b], [sx, gy], [tx, gy], [tx, t.b]];
    } else {
      const sy = s.cy + 14;
      const nLlega = llegadas.get(bu.a) || 0;
      llegadas.set(bu.a, nLlega + 1);
      const ty = clamp(t.cy - 14 - nLlega * 12, t.t + 8, t.b - 8);
      const xs = enPasillo(s.r + hueco / 2);
      const xt = t.l - hueco / 2;
      if (Math.abs(xt - xs) < hueco && t.l > s.r) {
        pts = [[s.r, sy], [xs, sy], [xs, ty], [t.l, ty]];
      } else {
        const gy = abajo + 16 + nAbajo++ * 13;
        const xt2 = enPasillo(xt);
        pts = [[s.r, sy], [xs, sy], [xs, gy], [xt2, gy], [xt2, ty], [t.l, ty]];
      }
    }
    out.push({ clave, tipo: 'bucle', d: redondo(pts), marca: medioMasLargo(pts), n: bu.n });
  }
  return out;
}

/** Las flechas en el móvil: una sola columna de tarjetas. */
export function rutasMovil(
  cajas: Map<string, Caja>,
  orden: string[],
  flechas: { de: string; a: string }[],
  bucles: { n: number; de: string; a: string }[],
): { trazados: Trazado[]; dibujadas: Set<string> } {
  const out: Trazado[] = [];
  const dibujadas = new Set<string>();
  for (const f of flechas) {
    const i = orden.indexOf(f.de);
    const j = orden.indexOf(f.a);
    if (i < 0 || j < 0 || Math.abs(i - j) !== 1) continue;
    const s = cajas.get(f.de);
    const t = cajas.get(f.a);
    if (!s || !t) continue;
    // A la derecha de la tarjeta, lejos del título del día, que va a la izquierda.
    const x = Math.min(s.r, t.r) - 34;
    const pts: Pt[] = j > i ? [[x, s.b], [x, t.t]] : [[x, s.t], [x, t.b]];
    out.push({ clave: `${f.de}>${f.a}`, tipo: 'flujo', d: redondo(pts) });
    dibujadas.add(`${f.de}>${f.a}`);
  }
  let k = 0;
  const llegadas = new Map<string, number>();
  for (const bu of bucles) {
    const s = cajas.get(bu.de);
    const t = cajas.get(bu.a);
    if (!s || !t) continue;
    const clave = `bucle-${bu.n}`;
    if (bu.de === bu.a) continue;
    const gx = Math.min(s.l, t.l) - 9 - k++ * 7;
    const nLlega = llegadas.get(bu.a) || 0;
    llegadas.set(bu.a, nLlega + 1);
    const ty = clamp(t.cy - 10 - nLlega * 12, t.t + 8, t.b - 8);
    const pts: Pt[] = [[s.l, s.cy + 10], [gx, s.cy + 10], [gx, ty], [t.l, ty]];
    out.push({ clave, tipo: 'bucle', d: redondo(pts, 5), marca: [gx, (s.cy + ty) / 2], n: bu.n });
  }
  return { trazados: out, dibujadas };
}

function medioMasLargo(pts: Pt[]): Pt {
  let mejor = 0;
  let m: Pt = pts[0];
  for (let i = 1; i < pts.length; i++) {
    const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    if (l > mejor) {
      mejor = l;
      m = [(pts[i][0] + pts[i - 1][0]) / 2, (pts[i][1] + pts[i - 1][1]) / 2];
    }
  }
  return m;
}
