import Figure, { type FigureProps } from '../../components/Figure'
import { CRITICAL_TEMPS } from './models/gasfluss'

/**
 * Die kritische Temperatur ist die Temperatur, oberhalb derer sich ein Gas durch
 * Druck allein nicht mehr verflüssigen lässt. Sie entscheidet, ob ein Gas im
 * Zylinder als komprimiertes Gas (Sauerstoff) oder als Flüssigkeit mit Dampf
 * (Lachgas, Kohlendioxid) vorliegt.
 */

const W = 720
const COL = { temp: 240 }
const ROW_H = 56
const TOP = 58

export default function CriticalTemperature(props: FigureProps) {
  return (
    <Figure title="Kritische Temperatur anästhesierelevanter Gase" {...props}>
      <svg
        viewBox={`0 0 ${W} ${TOP + CRITICAL_TEMPS.length * ROW_H + 10}`}
        className="chart"
        role="img"
        aria-label="Kritische Temperaturen von Sauerstoff, Lachgas, Kohlendioxid und Luft"
      >
        <text x={16} y={34} className="fig-value" style={{ fill: 'var(--text)' }}>
          Gas
        </text>
        <text x={COL.temp} y={34} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          kritische Temperatur
        </text>
        <line x1={16} y1={44} x2={W - 16} y2={44} stroke="var(--fig-line)" strokeWidth={0.8} />
        {CRITICAL_TEMPS.map((c, i) => {
          const y = TOP + i * ROW_H
          const liquefiable = !c.kritischeTemp.startsWith('−1')
          return (
            <g key={c.gas}>
              <text x={16} y={y + 16} className="fig-value" style={{ fill: 'var(--brand)', fontSize: 12 }}>
                {c.gas}
              </text>
              <text
                x={COL.temp}
                y={y + 16}
                className="fig-value"
                style={{ fill: liquefiable ? 'var(--fig-ven)' : 'var(--text)', fontSize: 12 }}
              >
                {c.kritischeTemp}
              </text>
              <text x={16} y={y + 36} className="fig-note" style={{ fontSize: 10.5, fontStyle: 'italic' }}>
                {c.bemerkung}
              </text>
              <line x1={16} y1={y + 46} x2={W - 16} y2={y + 46} stroke="var(--fig-line)" strokeWidth={0.3} />
            </g>
          )
        })}
      </svg>
    </Figure>
  )
}
