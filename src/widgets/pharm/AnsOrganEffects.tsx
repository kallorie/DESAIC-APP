import Figure, { type FigureProps } from '../../components/Figure'
import { ORGAN_EFFECTS } from './models/vegetativ'

/**
 * Sympathikus und Parasympathikus wirken an den meisten Organen gegenläufig.
 * Die Übersicht ordnet jedem Organ die sympathische und die parasympathische
 * Wirkung samt dem beteiligten Rezeptor zu.
 */

const W = 700
const COL = { sym: 150, para: 430 }
const ROW_H = 44
const TOP = 60

export default function AnsOrganEffects(props: FigureProps) {
  return (
    <Figure title="Organwirkungen des vegetativen Nervensystems" {...props}>
      <svg viewBox={`0 0 ${W} ${TOP + ORGAN_EFFECTS.length * ROW_H + 10}`} className="chart" role="img" aria-label="Organwirkungen von Sympathikus und Parasympathikus">
        <text x={16} y={34} className="fig-value" style={{ fill: 'var(--text)' }}>
          Organ
        </text>
        <text x={COL.sym} y={34} className="fig-value" style={{ fill: 'var(--fig-art)' }}>
          Sympathikus
        </text>
        <text x={COL.para} y={34} className="fig-value" style={{ fill: 'var(--fig-ven)' }}>
          Parasympathikus
        </text>
        <line x1={16} y1={46} x2={W - 16} y2={46} stroke="var(--fig-line)" strokeWidth={0.8} />
        {ORGAN_EFFECTS.map((r, i) => {
          const y = TOP + i * ROW_H
          return (
            <g key={r.organ}>
              <text x={16} y={y + 16} className="fig-note" style={{ fontWeight: 600 }}>
                {r.organ}
              </text>
              <text x={COL.sym} y={y + 16} className="fig-note" style={{ fontSize: 11 }}>
                {r.sym}
              </text>
              <text x={COL.para} y={y + 16} className="fig-note" style={{ fontSize: 11 }}>
                {r.para}
              </text>
              <line x1={16} y1={y + 30} x2={W - 16} y2={y + 30} stroke="var(--fig-line)" strokeWidth={0.3} />
            </g>
          )
        })}
      </svg>
    </Figure>
  )
}
