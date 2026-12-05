import Figure, { type FigureProps } from '../../components/Figure'

/** Knochenzement-Implantationssyndrom: Pathomechanismus und Schweregradeinteilung nach Donaldson. */

const W = 690
const H = 290

const CHAIN = ['Zement und Prothese', 'Markraumdruck ↑', 'Embolisation von Fett,', 'Pulmonale Hypertonie,', 'Hypotonie, Hypoxie,']
const CHAIN2 = ['einbringen', 'bis > 300 mmHg', 'Mark, Luft, Zement', 'Rechtsherzversagen', 'Arrhythmie, Stillstand']

const GRADES: [string, string, string][] = [
  ['Grad 1', 'SpO₂ < 94 % oder', 'SAP-Abfall > 20 %'],
  ['Grad 2', 'SpO₂ < 88 % oder SAP-Abfall > 40 %', 'oder Bewusstseinsverlust'],
  ['Grad 3', 'Kreislaufstillstand,', 'Reanimation erforderlich'],
]

export default function SpBcis(props: FigureProps) {
  const bw = 124
  return (
    <Figure title="Knochenzement-Implantationssyndrom" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Pathomechanismus und Schweregrade des Knochenzement-Implantationssyndroms">
        <defs>
          <marker id="sp-bcis-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="var(--fig-line)" />
          </marker>
        </defs>
        {CHAIN.map((t, i) => {
          const x = 10 + i * (bw + 10)
          return (
            <g key={t}>
              <rect x={x} y={20} width={bw} height={54} rx={7} fill="var(--fig-fill)" stroke={i < 2 ? 'var(--fig-line)' : 'var(--fig-art)'} strokeWidth={1.6} />
              <text x={x + bw / 2} y={43} textAnchor="middle" className="fig-note" style={{ fill: 'var(--text)' }}>
                {t}
              </text>
              <text x={x + bw / 2} y={59} textAnchor="middle" className="fig-note" style={{ fill: 'var(--text)' }}>
                {CHAIN2[i]}
              </text>
              {i < CHAIN.length - 1 && <line x1={x + bw + 1} x2={x + bw + 9} y1={47} y2={47} stroke="var(--fig-line)" strokeWidth={1.6} markerEnd="url(#sp-bcis-arrow)" />}
            </g>
          )
        })}
        <text x={10} y={112} className="fig-label">
          Schweregrade nach Donaldson
        </text>
        {GRADES.map(([g, a, b], i) => {
          const x = 10 + i * 226
          return (
            <g key={g}>
              <rect x={x} y={124} width={214} height={110} rx={8} fill="var(--fig-art)" opacity={0.18 + i * 0.25} />
              <text x={x + 107} y={154} textAnchor="middle" className="fig-label">
                {g}
              </text>
              <text x={x + 107} y={184} textAnchor="middle" className="fig-note" style={{ fill: 'var(--text)' }}>
                {a}
              </text>
              <text x={x + 107} y={202} textAnchor="middle" className="fig-note" style={{ fill: 'var(--text)' }}>
                {b}
              </text>
            </g>
          )
        })}
        <text x={10} y={268} className="fig-note">
          SAP: systolischer arterieller Druck. Risikofaktoren: hohes Alter, ASA III–IV, pulmonale Hypertonie, eingeschränkte
        </text>
        <text x={10} y={283} className="fig-note">
          Rechtsherzfunktion, pathologische Fraktur, zementierte Langschaftprothese.
        </text>
      </svg>
    </Figure>
  )
}
