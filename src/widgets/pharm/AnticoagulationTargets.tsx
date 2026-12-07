import Figure, { type FigureProps } from '../../components/Figure'
import { ANTICOAGULANT_CLASSES } from './models/gerinnung'

/**
 * Überblick über die Angriffspunkte der Gerinnungshemmung: von den
 * Antithrombin-vermittelten Heparinen über die direkten Faktor-Xa- und
 * Thrombinhemmer und die Vitamin-K-Antagonisten bis zu Thrombozytenhemmern und
 * Fibrinolytika.
 */

const W = 720
const COL = { ziel: 250, bsp: 480 }
const ROW_H = 46
const TOP = 60

export default function AnticoagulationTargets(props: FigureProps) {
  return (
    <Figure title="Angriffspunkte der Gerinnungshemmung" {...props}>
      <svg viewBox={`0 0 ${W} ${TOP + ANTICOAGULANT_CLASSES.length * ROW_H + 10}`} className="chart" role="img" aria-label="Wirkstoffklassen der Gerinnungshemmung mit Angriffspunkt">
        <text x={16} y={34} className="fig-value" style={{ fill: 'var(--text)' }}>
          Klasse
        </text>
        <text x={COL.ziel} y={34} className="fig-value" style={{ fill: 'var(--text)' }}>
          Angriffspunkt
        </text>
        <text x={COL.bsp} y={34} className="fig-value" style={{ fill: 'var(--text)' }}>
          Beispiele
        </text>
        <line x1={16} y1={46} x2={W - 16} y2={46} stroke="var(--fig-line)" strokeWidth={0.8} />
        {ANTICOAGULANT_CLASSES.map((c, i) => {
          const y = TOP + i * ROW_H
          return (
            <g key={c.klasse}>
              <text x={16} y={y + 16} className="fig-value" style={{ fill: 'var(--brand)', fontSize: 12 }}>
                {c.klasse}
              </text>
              <text x={COL.ziel} y={y + 16} className="fig-note" style={{ fontSize: 11 }}>
                {c.ziel}
              </text>
              <text x={COL.bsp} y={y + 16} className="fig-note" style={{ fontSize: 11 }}>
                {c.beispiele}
              </text>
              <line x1={16} y1={y + 30} x2={W - 16} y2={y + 30} stroke="var(--fig-line)" strokeWidth={0.3} />
            </g>
          )
        })}
      </svg>
    </Figure>
  )
}
