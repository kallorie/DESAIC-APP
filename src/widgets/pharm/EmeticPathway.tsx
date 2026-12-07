import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Der Brechreflex konvergiert im Brechzentrum der Medulla, das Afferenzen aus
 * der Chemorezeptortriggerzone (CTZ), dem Magen-Darm-Trakt über den Vagus, dem
 * Vestibularapparat und höheren Zentren erhält. Jede Bahn nutzt eigene
 * Rezeptoren, was die Angriffspunkte der Antiemetika erklärt.
 */

const W = 720
const H = 300

const INPUTS = [
  { y: 55, title: 'Chemorezeptortriggerzone', sub: '5-HT₃ · D₂ · NK₁', note: 'Area postrema, ohne Blut-Hirn-Schranke' },
  { y: 130, title: 'Magen-Darm-Trakt (Vagus)', sub: '5-HT₃', note: 'Zytostatika, Dehnung, Reizung' },
  { y: 205, title: 'Vestibularapparat', sub: 'H₁ · muskarinisch', note: 'Bewegung, Reisekrankheit' },
]

export default function EmeticPathway(props: FigureProps) {
  const cx = 540
  const cy = 150
  return (
    <Figure title="Brechreflex und seine Afferenzen" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Afferenzen des Brechzentrums mit beteiligten Rezeptoren">
        <defs>
          <marker id="em-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="var(--fig-line)" />
          </marker>
        </defs>

        {INPUTS.map((inp, i) => (
          <g key={i}>
            <rect x={24} y={inp.y} width={300} height={56} rx={10} fill="var(--surface)" stroke="var(--fig-line)" strokeWidth={1.2} />
            <text x={40} y={inp.y + 22} className="fig-value" style={{ fill: 'var(--text)', fontSize: 11.5 }}>
              {inp.title}
            </text>
            <text x={40} y={inp.y + 40} className="fig-note" style={{ fontSize: 10 }}>
              {inp.note}
            </text>
            <text x={300} y={inp.y + 22} textAnchor="end" className="fig-value" style={{ fill: 'var(--violet)', fontSize: 11 }}>
              {inp.sub}
            </text>
            <line x1={324} y1={inp.y + 28} x2={cx - 72} y2={cy} stroke="var(--fig-line)" strokeWidth={1.3} markerEnd="url(#em-arrow)" />
          </g>
        ))}

        <circle cx={cx} cy={cy} r={70} fill="var(--brand-soft)" stroke="var(--brand)" strokeWidth={2} />
        <text x={cx} y={cy - 6} textAnchor="middle" className="fig-value" style={{ fill: 'var(--text)', fontSize: 13 }}>
          Brechzentrum
        </text>
        <text x={cx} y={cy + 14} textAnchor="middle" className="fig-note" style={{ fontSize: 10 }}>
          Medulla · NK₁, H₁, M
        </text>
        <line x1={cx} y1={cy + 70} x2={cx} y2={cy + 110} stroke="var(--bad)" strokeWidth={1.6} markerEnd="url(#em-arrow)" />
        <text x={cx} y={cy + 128} textAnchor="middle" className="fig-value" style={{ fill: 'var(--bad)', fontSize: 12 }}>
          Emesis
        </text>
      </svg>
    </Figure>
  )
}
