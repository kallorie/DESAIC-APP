import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Sechs Schritte zur Befundung einer Blutgasanalyse, als Ablauf mit der
 * jeweiligen Frage und dem, was die Antwort bedeutet.
 */

const W = 760
const H = 470
const BOX_W = 620
const BOX_H = 60
const GAP = 8
const LEFT = 70
const TOP = 26

const STEPS = [
  { nr: '1', q: 'Oxygenierung ausreichend?', a: 'PaO₂ und Horovitz-Index PaO₂/FiO₂; unter 300 mmHg beginnt die ARDS-Definition.' },
  { nr: '2', q: 'Azidose oder Alkalose?', a: 'pH unter 7,35 oder über 7,45; ein normaler pH schließt eine Doppelstörung nicht aus.' },
  { nr: '3', q: 'Respiratorisch oder metabolisch?', a: 'Geht der PaCO₂ mit dem pH, ist sie metabolisch; geht er gegen ihn, ist sie respiratorisch.' },
  { nr: '4', q: 'Kompensation erwartungsgemäß?', a: 'Winter-Formel oder die Regeln je 10 mmHg; Abweichung bedeutet eine zweite Störung.' },
  { nr: '5', q: 'Anionenlücke und Albumin?', a: 'Vergrößert: Laktat, Ketone, Urämie, Intoxikation. Normal: Chlorid, Verlust über Darm oder Niere.' },
  { nr: '6', q: 'Passt der Befund zur Klinik?', a: 'Laktat, Glukose, Elektrolyte, Verlauf, Medikation und Beatmung mit einbeziehen.' },
]

export default function BgaAlgorithm(props: FigureProps) {
  return (
    <Figure title="Blutgasanalyse in sechs Schritten" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Ablauf der Befundung einer Blutgasanalyse in sechs Schritten">
        <defs>
          <marker id="bga-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
            <path d="M0,0 L7,3.5 L0,7 Z" fill="var(--fig-line)" />
          </marker>
        </defs>
        {STEPS.map((s, i) => {
          const y = TOP + i * (BOX_H + GAP)
          return (
            <g key={s.nr}>
              <rect x={LEFT} y={y} width={BOX_W} height={BOX_H} rx="9" fill="var(--fig-fill)" stroke="var(--border)" strokeWidth="1" />
              <circle cx={LEFT + 28} cy={y + BOX_H / 2} r="16" fill="var(--fig-art)" opacity="0.3" stroke="var(--fig-line)" strokeWidth="1.2" />
              <text x={LEFT + 28} y={y + BOX_H / 2 + 5} textAnchor="middle" className="fig-label">
                {s.nr}
              </text>
              <text x={LEFT + 58} y={y + 24} className="fig-label">
                {s.q}
              </text>
              <text x={LEFT + 58} y={y + 44} className="fig-note">
                {s.a}
              </text>
              {i < STEPS.length - 1 && (
                <line
                  x1={LEFT + 28}
                  x2={LEFT + 28}
                  y1={y + BOX_H}
                  y2={y + BOX_H + GAP}
                  stroke="var(--fig-line)"
                  strokeWidth="1.6"
                  markerEnd="url(#bga-arrow)"
                />
              )}
            </g>
          )
        })}
        <text x={LEFT} y={TOP + STEPS.length * (BOX_H + GAP) + 24} className="fig-note">
          Reihenfolge einhalten: Wer mit der Anionenlücke beginnt, übersieht die Doppelstörung.
        </text>
      </svg>
    </Figure>
  )
}
