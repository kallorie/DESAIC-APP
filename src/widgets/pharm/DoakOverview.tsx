import Figure, { type FigureProps } from '../../components/Figure'
import { DOAKS } from './models/gerinnung'

/**
 * Die direkten oralen Antikoagulanzien hemmen entweder Thrombin (Dabigatran) oder
 * Faktor Xa (die „-xabane"). Sie unterscheiden sich im Anteil der renalen
 * Elimination, der die Karenzzeiten bei Niereninsuffizienz bestimmt, und im
 * verfügbaren Antidot.
 */

const W = 720
const COL = { ziel: 230, renal: 430, antidot: 560 }
const ROW_H = 48
const TOP = 60

export default function DoakOverview(props: FigureProps) {
  return (
    <Figure title="Direkte orale Antikoagulanzien" {...props}>
      <svg viewBox={`0 0 ${W} ${TOP + DOAKS.length * ROW_H + 10}`} className="chart" role="img" aria-label="DOAK nach Angriffspunkt, renaler Elimination und Antidot">
        <text x={16} y={34} className="fig-value" style={{ fill: 'var(--text)' }}>
          Wirkstoff
        </text>
        <text x={COL.ziel} y={34} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          Ziel
        </text>
        <text x={COL.renal} y={34} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          renal
        </text>
        <text x={COL.antidot} y={34} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          Antidot
        </text>
        <line x1={16} y1={46} x2={W - 16} y2={46} stroke="var(--fig-line)" strokeWidth={0.8} />
        {DOAKS.map((d, i) => {
          const y = TOP + i * ROW_H
          const thrombin = d.ziel.startsWith('IIa')
          return (
            <g key={d.name}>
              <text x={16} y={y + 16} className="fig-value" style={{ fill: 'var(--brand)', fontSize: 12.5 }}>
                {d.name}
              </text>
              <text x={COL.ziel} y={y + 16} className="fig-value" style={{ fill: thrombin ? 'var(--bad)' : 'var(--fig-ven)', fontSize: 11.5 }}>
                {d.ziel}
              </text>
              <text x={COL.renal} y={y + 16} className="fig-note" style={{ fontSize: 11 }}>
                {d.renal}
              </text>
              <text x={COL.antidot} y={y + 16} className="fig-note" style={{ fontSize: 11 }}>
                {d.antidot}
              </text>
              <line x1={16} y1={y + 32} x2={W - 16} y2={y + 32} stroke="var(--fig-line)" strokeWidth={0.3} />
            </g>
          )
        })}
      </svg>
    </Figure>
  )
}
