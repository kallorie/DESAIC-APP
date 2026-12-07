import Figure, { type FigureProps } from '../../components/Figure'
import { CHOLINERGIC_RECEPTORS } from './models/vegetativ'

/**
 * Die cholinergen Rezeptoren teilen sich in nikotinische Ionenkanäle (Ganglien
 * und motorische Endplatte) und muskarinische G-Protein-Rezeptoren (M₁ bis M₅).
 * Für die Anästhesie sind M₂ am Herzen und M₃ an glatter Muskulatur und Drüsen
 * zentral.
 */

const W = 700
const COL = { ort: 320, typ: 600 }
const ROW_H = 44
const TOP = 60

export default function CholinergicReceptors(props: FigureProps) {
  return (
    <Figure title="Cholinerge Rezeptoren" {...props}>
      <svg viewBox={`0 0 ${W} ${TOP + CHOLINERGIC_RECEPTORS.length * ROW_H + 10}`} className="chart" role="img" aria-label="Nikotinische und muskarinische Rezeptoren">
        <text x={16} y={34} className="fig-value" style={{ fill: 'var(--text)' }}>
          Rezeptor
        </text>
        <text x={COL.ort} y={34} className="fig-value" style={{ fill: 'var(--text)' }}>
          Vorkommen
        </text>
        <text x={COL.typ} y={34} className="fig-value" style={{ fill: 'var(--text)' }}>
          Typ
        </text>
        <line x1={16} y1={46} x2={W - 16} y2={46} stroke="var(--fig-line)" strokeWidth={0.8} />
        {CHOLINERGIC_RECEPTORS.map((r, i) => {
          const y = TOP + i * ROW_H
          const nik = r.rezeptor.startsWith('N')
          return (
            <g key={r.rezeptor}>
              <text x={16} y={y + 16} className="fig-value" style={{ fill: nik ? 'var(--fig-cond)' : 'var(--violet)' }}>
                {r.rezeptor}
              </text>
              <text x={COL.ort} y={y + 16} className="fig-note" style={{ fontSize: 11 }}>
                {r.ort}
              </text>
              <text x={COL.typ} y={y + 16} className="fig-note" style={{ fontSize: 11 }}>
                {r.typ}
              </text>
              <line x1={16} y1={y + 30} x2={W - 16} y2={y + 30} stroke="var(--fig-line)" strokeWidth={0.3} />
            </g>
          )
        })}
      </svg>
    </Figure>
  )
}
