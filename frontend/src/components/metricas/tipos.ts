/**
 * Lo que devuelve GET /api/metricas?mes=AAAA-MM (backend/src/services/metricas.ts).
 * Las tasas van en tanto por uno (0.35 = 35 %).
 */

export type Unidad = 'numero' | 'porcentaje';
export type EstadoRitmo = 'cumplido' | 'delante' | 'detras' | 'no_cumplido' | 'sin_objetivo' | 'sin_dato';

export interface Evaluacion {
  avance: number | null;
  esperado: number | null;
  estado: EstadoRitmo;
}

export interface Tarjeta {
  clave: string;
  nombre: string;
  unidad: Unidad;
  sentido: 'min' | 'max';
  fuente: string;
  valor: number | null;
  sin_dato: string | null;
  objetivo: { valor: number | null; desde: string; cambiado_por: string | null; cambiado_at: string | null } | null;
  sin_objetivo: string | null;
  evaluacion: Evaluacion;
  nota: string | null;
}

export interface PasoEmbudo {
  clave: string;
  nombre: string;
  valor: number | null;
  sin_dato: string | null;
  pct: number | null;
  sobre: string | null;
}

export interface SemanaTendencia {
  lunes: string;
  domingo: string;
  en_curso: boolean;
  impresiones: number | null;
  leads: number | null;
  altas: number | null;
  solicitudes: number | null;
}

export interface PostMes {
  id: string;
  cuenta: string;
  publicado: string;
  del_mes: boolean;
  pilar: string | null;
  gancho: string;
  url: string | null;
  impresiones: number | null;
  /** Visitas a neety.com en el mes con el UTM de este post (PostHog); null sin dato de PostHog. */
  visitas: number | null;
  solicitudes: number;
  con_hora: number;
}

export interface CorreoMes {
  id: string;
  clave: string;
  numero: number | null;
  fecha: string;
  hora: string | null;
  asunto: string;
  remitente: string;
  listas: number[] | null;
  entregados: number | null;
  apertura_real: number | null;
  clic: number | null;
  bajas: number | null;
  demos: number | null;
  cumple_apertura: boolean | null;
  cumple_clic: boolean | null;
}

export interface FotoLista {
  dia: string;
  suscritos: number | null;
  bloqueados: number | null;
}

export interface VariacionLista {
  lista: number;
  nombre: string | null;
  desde: FotoLista | null;
  hasta: FotoLista | null;
  variacion: number | null;
  variacion_bloqueados: number | null;
  parcial: boolean;
}

export interface RespuestaMetricas {
  mes: string;
  rango: { mes: string; desde: string; hasta: string; hasta_datos: string; estado: 'pasado' | 'en_curso' | 'futuro'; avance: number };
  generado_at: string;
  puedo_editar: boolean;
  avisos: string[];
  tarjetas: Tarjeta[];
  embudo: PasoEmbudo[];
  tendencia: { semanas: SemanaTendencia[]; error: string | null };
  posts: { lista: PostMes[]; sin_casar: number | null; visitas_sin_casar: number | null; leads_por_pilar: Record<string, number> | null; leads_linkedin: number | null; error: string | null };
  newsletter: {
    correos: CorreoMes[];
    entregados: number;
    apertura_media: number | null;
    clic_medio: number | null;
    bajas: number | null;
    demos: number | null;
    objetivo_apertura: number | null;
    objetivo_clic: number | null;
    error: string | null;
  };
  altas: { newsletter: number; radar: number; mapas: number; total: number } | null;
  listas_brevo: { listas: VariacionLista[]; error: string | null };
}
