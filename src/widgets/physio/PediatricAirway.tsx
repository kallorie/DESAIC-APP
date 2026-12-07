import Figure, { type FigureProps } from '../../components/Figure'
import { PEDIATRIC_AIRWAY } from './models/lebensphasen'

/**
 * Der kindliche Atemweg unterscheidet sich anatomisch vom Erwachsenen. Die
 * Besonderheiten erklären die erschwerte Laryngoskopie, die Wahl des Spatels
 * und die kritische Tubusgröße.
 */

const W = 700
const ROW_H = 46
const TOP = 54

export default function PediatricAirway(props: FigureProps) {
  return (
    <Figure title="Besonderheiten des kindlichen Atemwegs" {...props}>
      <svg viewBox={`0 0 ${W} ${TOP + PEDIATRIC_AIRWAY.length * ROW_H + 10}`} className="chart" role="img" aria-label="Anatomische Besonderheiten des kindlichen Atemwegs">
        <text x={24} y={30} className="fig-value" style={{ fill: 'var(--text)' }}>
          Merkmal
        </text>
        <text x={360} y={30} className="fig-value" style={{ fill: 'var(--text)' }}>
          Konsequenz
        </text>
        <line x1={16} y1={40} x2={W - 16} y2={40} stroke="var(--fig-line)" strokeWidth={0.8} />
        {PEDIATRIC_AIRWAY.map((a, i) => {
          const y = TOP + i * ROW_H
          return (
            <g key={a.merkmal}>
              <circle cx={24} cy={y + 14} r={3.5} fill="var(--brand)" />
              <text x={40} y={y + 18} className="fig-note" style={{ fontSize: 12 }}>
                {a.merkmal}
              </text>
              <text x={360} y={y + 18} className="fig-note" style={{ fontSize: 12 }}>
                {a.folge}
              </text>
              <line x1={16} y1={y + 34} x2={W - 16} y2={y + 34} stroke="var(--fig-line)" strokeWidth={0.3} />
            </g>
          )
        })}
      </svg>
    </Figure>
  )
}
