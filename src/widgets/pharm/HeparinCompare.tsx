import Figure, { type FigureProps } from '../../components/Figure'
import { HEPARINS } from './models/gerinnung'

/**
 * Unfraktioniertes Heparin, niedermolekulares Heparin und Fondaparinux
 * unterscheiden sich im Verhältnis der IIa- zur Xa-Hemmung, im Monitoring, in
 * der renalen Elimination und in der Antagonisierbarkeit durch Protamin.
 */

const W = 720
const COLS = [
  { key: 'ziel', label: 'IIa : Xa', x: 300 },
  { key: 'niere', label: 'Elimination', x: 420 },
] as const
const ROW_H = 82
const TOP = 58

export default function HeparinCompare(props: FigureProps) {
  return (
    <Figure title="Heparine im Vergleich" {...props}>
      <svg viewBox={`0 0 ${W} ${TOP + HEPARINS.length * ROW_H + 10}`} className="chart" role="img" aria-label="Vergleich von UFH, NMH und Fondaparinux">
        <text x={16} y={34} className="fig-value" style={{ fill: 'var(--text)' }}>
          Wirkstoff
        </text>
        {COLS.map((c) => (
          <text key={c.key} x={c.x} y={34} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
            {c.label}
          </text>
        ))}
        <line x1={16} y1={44} x2={W - 16} y2={44} stroke="var(--fig-line)" strokeWidth={0.8} />
        {HEPARINS.map((h, i) => {
          const y = TOP + i * ROW_H
          return (
            <g key={h.name}>
              <text x={16} y={y + 16} className="fig-value" style={{ fill: 'var(--brand)', fontSize: 12 }}>
                {h.name}
              </text>
              <text x={COLS[0].x} y={y + 16} className="fig-note" style={{ fontSize: 11 }}>
                {h.ziel}
              </text>
              <text x={COLS[1].x} y={y + 16} className="fig-note" style={{ fontSize: 11 }}>
                {h.niere}
              </text>
              <text x={16} y={y + 40} className="fig-note" style={{ fontSize: 10.5 }}>
                Monitoring: {h.monitoring}
              </text>
              <text x={16} y={y + 58} className="fig-note" style={{ fontSize: 10.5, fontStyle: 'italic' }}>
                Antagonist: {h.antagonist}
              </text>
              <line x1={16} y1={y + 70} x2={W - 16} y2={y + 70} stroke="var(--fig-line)" strokeWidth={0.3} />
            </g>
          )
        })}
      </svg>
    </Figure>
  )
}
