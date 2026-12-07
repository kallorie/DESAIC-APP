import Figure, { type FigureProps } from '../../components/Figure'
import { ANS_COMPARISON } from './models/vegetativ'

/**
 * Sympathikus und Parasympathikus unterscheiden sich in Ursprung, Lage der
 * Ganglien und Überträgerstoffen. Beide nutzen präganglionär Acetylcholin;
 * erst postganglionär trennen sich adrenerge und cholinerge Übertragung.
 */

const W = 700
const COL = { sym: 170, para: 440 }
const ROW_H = 48
const TOP = 60

export default function AnsOverview(props: FigureProps) {
  return (
    <Figure title="Aufbau von Sympathikus und Parasympathikus" {...props}>
      <svg viewBox={`0 0 ${W} ${TOP + ANS_COMPARISON.length * ROW_H + 10}`} className="chart" role="img" aria-label="Vergleich von Sympathikus und Parasympathikus">
        <text x={COL.sym} y={34} className="fig-value" style={{ fill: 'var(--fig-art)', fontSize: 14 }}>
          Sympathikus
        </text>
        <text x={COL.para} y={34} className="fig-value" style={{ fill: 'var(--fig-ven)', fontSize: 14 }}>
          Parasympathikus
        </text>
        <line x1={16} y1={46} x2={W - 16} y2={46} stroke="var(--fig-line)" strokeWidth={0.8} />
        {ANS_COMPARISON.map((r, i) => {
          const y = TOP + i * ROW_H
          return (
            <g key={r.merkmal}>
              <text x={16} y={y + 16} className="fig-note" style={{ fontWeight: 600 }}>
                {r.merkmal}
              </text>
              <text x={COL.sym} y={y + 16} className="fig-note" style={{ fontSize: 10.5 }}>
                {r.sym}
              </text>
              <text x={COL.para} y={y + 16} className="fig-note" style={{ fontSize: 10.5 }}>
                {r.para}
              </text>
              <line x1={16} y1={y + 32} x2={W - 16} y2={y + 32} stroke="var(--fig-line)" strokeWidth={0.3} />
            </g>
          )
        })}
      </svg>
    </Figure>
  )
}
