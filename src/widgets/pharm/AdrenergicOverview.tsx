import Figure, { type FigureProps } from '../../components/Figure'
import { ADRENERGIC_RECEPTORS } from './models/vegetativ'

/**
 * Die adrenergen Rezeptoren sind G-Protein-gekoppelt: α₁ (Gq) vermittelt
 * Vasokonstriktion, α₂ (Gi) die präsynaptische Autohemmung und zentrale
 * Sedierung, β₁ (Gs) Inotropie und Chronotropie, β₂ (Gs) Broncho- und
 * Vasodilatation. Die Zuordnung Rezeptor–G-Protein bestimmt die Wirkrichtung.
 */

const W = 700
const COL = { wirkung: 220, g: 600 }
const ROW_H = 46
const TOP = 60

const ACCENT: Record<string, string> = {
  'α₁': 'var(--fig-art)',
  'α₂': 'var(--violet)',
  'β₁': 'var(--bad)',
  'β₂': 'var(--fig-ven)',
}

export default function AdrenergicOverview(props: FigureProps) {
  return (
    <Figure title="Adrenerge Rezeptoren" {...props}>
      <svg viewBox={`0 0 ${W} ${TOP + ADRENERGIC_RECEPTORS.length * ROW_H + 10}`} className="chart" role="img" aria-label="Adrenerge Rezeptoren und ihre G-Proteine">
        <text x={16} y={34} className="fig-value" style={{ fill: 'var(--text)' }}>
          Rezeptor
        </text>
        <text x={COL.wirkung} y={34} className="fig-value" style={{ fill: 'var(--text)' }}>
          Wirkung
        </text>
        <text x={COL.g} y={34} className="fig-value" style={{ fill: 'var(--text)' }}>
          G-Protein
        </text>
        <line x1={16} y1={46} x2={W - 16} y2={46} stroke="var(--fig-line)" strokeWidth={0.8} />
        {ADRENERGIC_RECEPTORS.map((r, i) => {
          const y = TOP + i * ROW_H
          return (
            <g key={r.rezeptor}>
              <text x={16} y={y + 18} className="fig-value" style={{ fill: ACCENT[r.rezeptor] ?? 'var(--text)', fontSize: 15 }}>
                {r.rezeptor}
              </text>
              <text x={COL.wirkung} y={y + 18} className="fig-note" style={{ fontSize: 11.5 }}>
                {r.wirkung}
              </text>
              <text x={COL.g} y={y + 18} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12.5 }}>
                {r.gProtein}
              </text>
              <line x1={16} y1={y + 32} x2={W - 16} y2={y + 32} stroke="var(--fig-line)" strokeWidth={0.3} />
            </g>
          )
        })}
      </svg>
    </Figure>
  )
}
