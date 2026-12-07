import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Die CO₂-Absorption im Atemkalk ist eine Neutralisation in drei Schritten:
 * Kohlensäurebildung, Reaktion mit dem Alkalihydroxid und Regeneration durch
 * Calciumhydroxid. Es entstehen Wasser und Wärme.
 */

const W = 720
const STEPS = [
  { nr: '1', eq: 'CO₂ + H₂O → H₂CO₃', note: 'Kohlensäurebildung im Wasserfilm der Granula' },
  { nr: '2', eq: 'H₂CO₃ + 2 NaOH → Na₂CO₃ + 2 H₂O + Wärme', note: 'schnelle Neutralisation durch den Katalysator' },
  { nr: '3', eq: 'Na₂CO₃ + Ca(OH)₂ → CaCO₃ + 2 NaOH', note: 'Regeneration; Calciumhydroxid wird verbraucht' },
]
const ROW_H = 54
const TOP = 30

export default function Co2Absorption(props: FigureProps) {
  const notesY = TOP + STEPS.length * ROW_H + 20
  return (
    <Figure title="CO₂-Absorption im Atemkalk" {...props}>
      <svg
        viewBox={`0 0 ${W} ${notesY + 70}`}
        className="chart"
        role="img"
        aria-label="Drei Reaktionsschritte der CO₂-Absorption und klinische Hinweise"
      >
        {STEPS.map((s, i) => {
          const y = TOP + i * ROW_H
          return (
            <g key={s.nr}>
              <circle cx={30} cy={y + 12} r={12} fill="var(--brand-soft)" stroke="var(--brand)" strokeWidth={1} />
              <text x={30} y={y + 16} textAnchor="middle" className="fig-value" style={{ fill: 'var(--brand)', fontSize: 11 }}>
                {s.nr}
              </text>
              <text x={56} y={y + 16} className="fig-value" style={{ fill: 'var(--text)', fontSize: 13 }}>
                {s.eq}
              </text>
              <text x={56} y={y + 34} className="fig-note" style={{ fontSize: 10.5, fontStyle: 'italic' }}>
                {s.note}
              </text>
            </g>
          )
        })}
        <line x1={16} y1={notesY - 14} x2={W - 16} y2={notesY - 14} stroke="var(--fig-line)" strokeWidth={0.5} />
        <text x={16} y={notesY + 4} className="fig-value" style={{ fill: 'var(--violet)', fontSize: 11 }}>
          Indikator
        </text>
        <text x={124} y={notesY + 4} className="fig-note" style={{ fontSize: 10.5 }}>
          Farbumschlag bei sinkendem pH zeigt Erschöpfung an; die Farbe kann sich in Ruhe zurückbilden.
        </text>
        <text x={16} y={notesY + 30} className="fig-value" style={{ fill: 'var(--bad)', fontSize: 11 }}>
          Trockener Kalk
        </text>
        <text x={124} y={notesY + 30} className="fig-note" style={{ fontSize: 10.5 }}>
          Kohlenmonoxid aus Desfluran, Compound A aus Sevofluran, Erwärmung — Kalk feucht halten.
        </text>
      </svg>
    </Figure>
  )
}
