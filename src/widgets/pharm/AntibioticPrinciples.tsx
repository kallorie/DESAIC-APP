import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Die perioperative Antibiotikaprophylaxe folgt vier Grundsätzen: richtiger
 * Zeitpunkt (innerhalb von 60 Minuten vor Hautschnitt), richtige Substanz gegen
 * die zu erwartenden Erreger, Nachdosierung bei langen Eingriffen oder großem
 * Blutverlust und begrenzte Dauer (meist Einmalgabe, keine Fortführung über
 * 24 Stunden hinaus).
 */

const W = 720
const H = 230

const PRINCIPLES = [
  { nr: '1', title: 'Zeitpunkt', text: 'innerhalb 60 min vor Hautschnitt (Vancomycin 120 min)' },
  { nr: '2', title: 'Substanz', text: 'gegen die erwarteten Erreger des Eingriffs' },
  { nr: '3', title: 'Nachdosierung', text: 'bei langer Dauer (≈ 2 Halbwertszeiten) oder großem Blutverlust' },
  { nr: '4', title: 'Dauer', text: 'meist Einmalgabe; keine Fortführung über 24 h' },
]

export default function AntibioticPrinciples(props: FigureProps) {
  return (
    <Figure title="Grundsätze der Antibiotikaprophylaxe" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Vier Grundsätze der perioperativen Antibiotikaprophylaxe">
        {PRINCIPLES.map((p, i) => {
          const y = 30 + i * 48
          return (
            <g key={p.nr}>
              <circle cx={44} cy={y + 16} r={18} fill="var(--brand-soft)" stroke="var(--brand)" strokeWidth={1.4} />
              <text x={44} y={y + 21} textAnchor="middle" className="fig-value" style={{ fill: 'var(--brand)', fontSize: 13 }}>
                {p.nr}
              </text>
              <text x={78} y={y + 12} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12.5 }}>
                {p.title}
              </text>
              <text x={78} y={y + 30} className="fig-note" style={{ fontSize: 11 }}>
                {p.text}
              </text>
              <line x1={24} y1={y + 42} x2={W - 24} y2={y + 42} stroke="var(--fig-line)" strokeWidth={0.3} />
            </g>
          )
        })}
      </svg>
    </Figure>
  )
}
