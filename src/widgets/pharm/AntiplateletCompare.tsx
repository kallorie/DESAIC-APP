import Figure, { type FigureProps } from '../../components/Figure'
import { ANTIPLATELETS } from './models/gerinnung'

/**
 * Die Thrombozytenhemmer unterscheiden sich in Angriffspunkt, in der
 * Reversibilität der Bindung und damit in der Dauer bis zur Erholung der
 * Thrombozytenfunktion — die für die perioperative Karenz entscheidend ist.
 */

const W = 720
const COL = { ziel: 230, bindung: 420, dauer: 560 }
const ROW_H = 46
const TOP = 60

export default function AntiplateletCompare(props: FigureProps) {
  return (
    <Figure title="Thrombozytenhemmer im Vergleich" {...props}>
      <svg viewBox={`0 0 ${W} ${TOP + ANTIPLATELETS.length * ROW_H + 10}`} className="chart" role="img" aria-label="Vergleich der Thrombozytenaggregationshemmer">
        <text x={16} y={34} className="fig-value" style={{ fill: 'var(--text)' }}>
          Wirkstoff
        </text>
        <text x={COL.ziel} y={34} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          Ziel
        </text>
        <text x={COL.bindung} y={34} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          Bindung
        </text>
        <text x={COL.dauer} y={34} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          Erholung
        </text>
        <line x1={16} y1={46} x2={W - 16} y2={46} stroke="var(--fig-line)" strokeWidth={0.8} />
        {ANTIPLATELETS.map((a, i) => {
          const y = TOP + i * ROW_H
          const rev = a.bindung.startsWith('reversibel')
          return (
            <g key={a.name}>
              <text x={16} y={y + 16} className="fig-value" style={{ fill: 'var(--brand)', fontSize: 12 }}>
                {a.name}
              </text>
              <text x={COL.ziel} y={y + 16} className="fig-note" style={{ fontSize: 10.5 }}>
                {a.ziel}
              </text>
              <text x={COL.bindung} y={y + 16} className="fig-value" style={{ fill: rev ? 'var(--fig-ven)' : 'var(--bad)', fontSize: 10.5 }}>
                {a.bindung}
              </text>
              <text x={COL.dauer} y={y + 16} className="fig-note" style={{ fontSize: 10.5 }}>
                {a.dauer}
              </text>
              <line x1={16} y1={y + 30} x2={W - 16} y2={y + 30} stroke="var(--fig-line)" strokeWidth={0.3} />
            </g>
          )
        })}
      </svg>
    </Figure>
  )
}
