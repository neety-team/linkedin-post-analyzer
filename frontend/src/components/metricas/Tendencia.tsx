import { ResponsiveContainer, BarChart, Bar, XAxis, Tooltip, Cell } from 'recharts';
import { useChartColors } from '../../theme';
import { compacto, diaCorto } from '../../utils/metricas';
import { cantidad } from '../../utils/formatoMetricas';
import type { SemanaTendencia } from './tipos';

/**
 * Las últimas 8 semanas en cuatro gráficas pequeñas (2026-12-01): impresiones,
 * leads, altas y solicitudes de demo. La semana en curso va más clara porque
 * aún no ha terminado. Recharts ya estaba en el repo.
 */

type Clave = 'impresiones' | 'leads' | 'altas' | 'solicitudes';

const SERIES: { clave: Clave; titulo: string; color: 'data' | 'engagement' }[] = [
  { clave: 'impresiones', titulo: 'Impresiones', color: 'data' },
  { clave: 'leads', titulo: 'Leads', color: 'engagement' },
  { clave: 'altas', titulo: 'Altas a newsletter, Radar y mapas', color: 'engagement' },
  { clave: 'solicitudes', titulo: 'Solicitudes de demo', color: 'engagement' },
];

interface PropsConsejo {
  active?: boolean;
  payload?: { payload: SemanaTendencia & { valor: number | null } }[];
  color: string;
}

function Consejo({ active, payload, color }: PropsConsejo) {
  const cc = useChartColors();
  if (!active || !payload?.length) return null;
  const s = payload[0].payload;
  return (
    <div style={{ backgroundColor: cc.tooltipBg, border: `1px solid ${cc.tooltipBorder}`, borderRadius: 10, padding: '6px 10px', boxShadow: cc.tooltipShadow }}>
      <div style={{ color: cc.muted, fontSize: 12 }}>
        Semana del {diaCorto(s.lunes)} al {diaCorto(s.domingo)}
        {s.en_curso ? ' (en curso)' : ''}
      </div>
      <div style={{ color, fontSize: 16, fontWeight: 600 }}>{cantidad(s.valor)}</div>
    </div>
  );
}

function Mini({ semanas, clave, titulo, color }: { semanas: SemanaTendencia[]; clave: Clave; titulo: string; color: string }) {
  const cc = useChartColors();
  const datos = semanas.map((s) => ({ ...s, valor: s[clave], etiqueta: diaCorto(s.lunes) }));
  const cerradas = datos.filter((d) => !d.en_curso && d.valor != null);
  const ultima = cerradas[cerradas.length - 1];
  const penultima = cerradas[cerradas.length - 2];
  const sinDato = datos.every((d) => d.valor == null);
  return (
    <figure className="bg-bg-card border border-border rounded-xl p-4 m-0 min-w-0">
      <figcaption className="flex items-baseline justify-between gap-2">
        <span className="text-[13px] font-semibold text-text-secondary leading-snug">{titulo}</span>
        {ultima && (
          <span className="shrink-0 text-[12px] text-text-muted tabular-nums" title="La última semana cerrada">
            <b className="font-display text-[17px] font-semibold text-text-primary">{compacto(ultima.valor)}</b>
            {penultima && penultima.valor != null && ultima.valor != null && penultima.valor > 0 && (
              ultima.valor === penultima.valor ? (
                <span> · igual</span>
              ) : (
                <span className={ultima.valor > penultima.valor ? 'text-success' : 'text-danger'}>
                  {' '}
                  {ultima.valor > penultima.valor ? '▲' : '▼'} {Math.abs(Math.round(((ultima.valor - penultima.valor) / penultima.valor) * 100))} %
                </span>
              )
            )}
          </span>
        )}
      </figcaption>
      {sinDato ? (
        <p className="h-[110px] grid place-items-center text-[12px] text-text-muted">Sin dato</p>
      ) : (
        <div className="h-[110px] mt-2" role="img" aria-label={`${titulo} por semana: ${datos.map((d) => `${d.etiqueta}, ${cantidad(d.valor)}`).join('; ')}`}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={datos} margin={{ top: 4, right: 0, bottom: 0, left: 0 }}>
              <XAxis dataKey="etiqueta" tick={{ fontSize: 10, fill: cc.axis }} tickLine={false} axisLine={{ stroke: cc.grid }} interval="preserveStartEnd" minTickGap={4} />
              <Tooltip content={<Consejo color={color} />} cursor={{ fill: cc.cursor }} />
              <Bar dataKey="valor" radius={[3, 3, 0, 0]} isAnimationActive={false}>
                {datos.map((d) => (
                  <Cell key={d.lunes} fill={color} fillOpacity={d.en_curso ? 0.4 : 1} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </figure>
  );
}

export default function Tendencia({ semanas }: { semanas: SemanaTendencia[] }) {
  const cc = useChartColors();
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
      {SERIES.map((s) => (
        <Mini key={s.clave} semanas={semanas} clave={s.clave} titulo={s.titulo} color={cc[s.color]} />
      ))}
    </div>
  );
}
