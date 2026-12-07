import Figure, { type FigureProps } from '../../components/Figure'
import { EMETIC_RECEPTORS } from './models/weitere'

/**
 * Der Brechreflex wird über mehrere Rezeptoren ausgelöst. Die Antiemetika sind
 * nach ihrem Zielrezeptor geordnet: 5-HT₃, D₂, NK₁, H₁ und muskarinische
 * Rezeptoren sowie der Glukokortikoidrezeptor. Die Vielfalt begründet die
 * multimodale, auf verschiedene Rezeptoren zielende Prophylaxe.
 */

const W = 720
const COL = { ort: 240, ant: 500 }
const ROW_H = 46
const TOP = 60

export default function AntiemeticReceptors(props: FigureProps) {
  return (
    <Figure title="Rezeptoren des Brechreflexes und ihre Antagonisten" {...props}>
      <svg viewBox={`0 0 ${W} ${TOP + EMETIC_RECEPTORS.length * ROW_H + 10}`} className="chart" role="img" aria-label="Rezeptoren des Brechreflexes mit Lokalisation und Antagonisten">
        <text x={16} y={34} className="fig-value" style={{ fill: 'var(--text)' }}>
          Rezeptor
        </text>
        <text x={COL.ort} y={34} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          Lokalisation
        </text>
        <text x={COL.ant} y={34} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          Antagonist / Wirkstoff
        </text>
        <line x1={16} y1={46} x2={W - 16} y2={46} stroke="var(--fig-line)" strokeWidth={0.8} />
        {EMETIC_RECEPTORS.map((r, i) => {
          const y = TOP + i * ROW_H
          return (
            <g key={r.rezeptor}>
              <text x={16} y={y + 16} className="fig-value" style={{ fill: 'var(--brand)', fontSize: 11.5 }}>
                {r.rezeptor}
              </text>
              <text x={COL.ort} y={y + 16} className="fig-note" style={{ fontSize: 10.5 }}>
                {r.ort}
              </text>
              <text x={COL.ant} y={y + 16} className="fig-note" style={{ fontSize: 10.5 }}>
                {r.antagonist}
              </text>
              <line x1={16} y1={y + 30} x2={W - 16} y2={y + 30} stroke="var(--fig-line)" strokeWidth={0.3} />
            </g>
          )
        })}
      </svg>
    </Figure>
  )
}
