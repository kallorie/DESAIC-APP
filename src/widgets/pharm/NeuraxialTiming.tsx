import Figure, { type FigureProps } from '../../components/Figure'
import { NEURAXIAL_INTERVALS } from './models/gerinnung'

/**
 * Vor einer rückenmarknahen Punktion und vor der Entfernung eines
 * Periduralkatheters müssen Antikoagulanzien pausiert sein, um ein spinales oder
 * epidurales Hämatom zu vermeiden. Die Tabelle nennt orientierende Karenzzeiten
 * für prophylaktische Dosierungen; bei Niereninsuffizienz verlängern sie sich.
 */

const W = 720
const COL = { vorher: 380, nachher: 560 }
const ROW_H = 40
const TOP = 60

export default function NeuraxialTiming(props: FigureProps) {
  return (
    <Figure title="Karenzzeiten vor rückenmarknaher Anästhesie" {...props}>
      <svg viewBox={`0 0 ${W} ${TOP + NEURAXIAL_INTERVALS.length * ROW_H + 10}`} className="chart" role="img" aria-label="Karenzzeiten der Antikoagulanzien vor und nach rückenmarknaher Punktion">
        <text x={16} y={34} className="fig-value" style={{ fill: 'var(--text)' }}>
          Wirkstoff
        </text>
        <text x={COL.vorher} y={34} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          vor Punktion
        </text>
        <text x={COL.nachher} y={34} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          nach Punktion / Katheter
        </text>
        <line x1={16} y1={46} x2={W - 16} y2={46} stroke="var(--fig-line)" strokeWidth={0.8} />
        {NEURAXIAL_INTERVALS.map((n, i) => {
          const y = TOP + i * ROW_H
          const none = n.vorher.startsWith('keine')
          return (
            <g key={n.wirkstoff}>
              <text x={16} y={y + 14} className="fig-value" style={{ fill: 'var(--brand)', fontSize: 11.5 }}>
                {n.wirkstoff}
              </text>
              <text x={COL.vorher} y={y + 14} className="fig-value" style={{ fill: none ? 'var(--fig-ven)' : 'var(--text)', fontSize: 11.5 }}>
                {n.vorher}
              </text>
              <text x={COL.nachher} y={y + 14} className="fig-note" style={{ fontSize: 11 }}>
                {n.nachher}
              </text>
              <line x1={16} y1={y + 26} x2={W - 16} y2={y + 26} stroke="var(--fig-line)" strokeWidth={0.3} />
            </g>
          )
        })}
      </svg>
    </Figure>
  )
}
