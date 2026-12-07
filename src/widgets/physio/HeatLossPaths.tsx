import Figure, { type FigureProps } from '../../components/Figure'
import { HEAT_LOSS_PATHS } from './models/thermoreg'

/**
 * Die vier physikalischen Wege des Wärmeverlusts und die Atemwege, mit ihren
 * perioperativen Richtanteilen. Strahlung und Konvektion überwiegen; auf sie
 * zielen die wichtigsten Gegenmaßnahmen im Operationssaal.
 */

const W = 700
const BAR_X = 180
const BAR_W = 360
const ROW_H = 40
const TOP = 56

export default function HeatLossPaths(props: FigureProps) {
  return (
    <Figure title="Wege des perioperativen Wärmeverlusts" {...props}>
      <svg viewBox={`0 0 ${W} ${TOP + HEAT_LOSS_PATHS.length * ROW_H + 40}`} className="chart" role="img" aria-label="Anteile der Wärmeverlustwege">
        <text x={16} y={28} className="fig-label">
          Anteil am Wärmeverlust (Richtwerte)
        </text>
        {HEAT_LOSS_PATHS.map((p, i) => {
          const y = TOP + i * ROW_H
          const w = (p.anteil / 100) * BAR_W
          const major = p.anteil >= 30
          return (
            <g key={p.weg}>
              <text x={16} y={y + 20} className="fig-value" style={{ fill: 'var(--text)' }}>
                {p.weg}
              </text>
              <rect x={BAR_X} y={y + 6} width={BAR_W} height={22} rx={4} fill="var(--surface)" stroke="var(--fig-line)" strokeWidth={0.5} />
              <rect x={BAR_X} y={y + 6} width={w} height={22} rx={4} fill={major ? 'var(--fig-art)' : 'var(--brand)'} opacity={0.85} />
              <text x={BAR_X + w + 8} y={y + 22} className="fig-value" style={{ fill: major ? 'var(--fig-art)' : 'var(--brand)' }}>
                {p.anteil} %
              </text>
              <text x={16} y={y + 36} className="fig-note">
                {p.hinweis}
              </text>
            </g>
          )
        })}
        <text x={16} y={TOP + HEAT_LOSS_PATHS.length * ROW_H + 24} className="fig-note">
          Strahlung und Konvektion machen zusammen etwa 70 % aus; warme Säle, Abdeckung und Konvektionswärmer setzen hier an.
        </text>
      </svg>
    </Figure>
  )
}
