import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Schmerzbahn von der Peripherie bis zum Kortex mit den Angriffspunkten der
 * Substanzgruppen: Grundlage der multimodalen Analgesie.
 */

const W = 720
const H = 400

const LEVELS = [
  {
    y: 44,
    title: 'Nozizeptor, Gewebe',
    drugs: 'NSAR, Coxibe, Lokalanästhetika infiltrativ, Opioide peripher',
    effect: 'weniger Sensibilisierung durch Prostaglandine',
  },
  {
    y: 116,
    title: 'Peripherer Nerv',
    drugs: 'Lokalanästhetika als Leitungsblock, Lidocain i. v.',
    effect: 'Blockade der Impulsentstehung und Fortleitung',
  },
  {
    y: 188,
    title: 'Hinterhorn des Rückenmarks',
    drugs: 'Opioide rückenmarknah, Ketamin, α₂-Agonisten, Gabapentinoide',
    effect: 'weniger Transmitterfreisetzung, keine zentrale Sensibilisierung',
  },
  {
    y: 260,
    title: 'Hirnstamm, deszendierende Hemmung',
    drugs: 'Opioide systemisch, α₂-Agonisten',
    effect: 'Verstärkung der absteigenden Hemmbahnen',
  },
  {
    y: 332,
    title: 'Thalamus, Kortex, limbisches System',
    drugs: 'Opioide, Paracetamol, Metamizol zentral',
    effect: 'Schmerzwahrnehmung und affektive Bewertung gedämpft',
  },
]

export default function MultimodalAnalgesia(props: FigureProps) {
  return (
    <Figure title="Angriffspunkte der multimodalen Analgesie" {...props}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="chart"
        role="img"
        aria-label="Schmerzbahn mit fünf Ebenen und den dort wirksamen Substanzgruppen"
      >
        <defs>
          <marker id="mm-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="var(--fig-cond)" />
          </marker>
        </defs>

        {/* Aufsteigende Bahn */}
        <line x1="46" y1={H - 26} x2="46" y2="30" stroke="var(--fig-cond)" strokeWidth="3" markerEnd="url(#mm-arrow)" />
        <text x="30" y="26" className="fig-note" transform="rotate(-90 30 26)">
          nozizeptive Afferenz
        </text>

        {LEVELS.map((l) => (
          <g key={l.title}>
            <circle cx="46" cy={l.y + 16} r="7" fill="var(--fig-cond)" stroke="var(--fig-line)" strokeWidth="1.2" />
            <rect x="70" y={l.y} width={W - 90} height="56" rx="7" fill="var(--fig-fill)" stroke="var(--fig-line)" strokeWidth="1.3" />
            <text x="84" y={l.y + 20} className="fig-label">
              {l.title}
            </text>
            <text x="84" y={l.y + 36} className="fig-value">
              {l.drugs}
            </text>
            <text x="84" y={l.y + 50} className="fig-note">
              {l.effect}
            </text>
          </g>
        ))}

        <text x={W - 20} y={H - 8} textAnchor="end" className="fig-note">
          Mehrere Ebenen gleichzeitig: additive Analgesie bei kleineren Einzeldosen und weniger Nebenwirkungen je Substanz.
        </text>
      </svg>
    </Figure>
  )
}
