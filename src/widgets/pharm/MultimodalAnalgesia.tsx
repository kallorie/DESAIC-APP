import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Ebenen der Schmerzbahn mit den dort wirksamen Substanzgruppen: Mehrere
 * Ebenen gleichzeitig zu besetzen ergibt Analgesie bei kleineren Einzeldosen.
 */

const W = 720
const H = 400
const LEFT = 30
const BAR_W = 232
const ROW_H = 78
const GAP = 12

interface Level {
  name: string
  where: string
  drugs: string[]
  fill: string
}

const LEVELS: Level[] = [
  {
    name: 'Transduktion',
    where: 'Nozizeptor im Gewebe',
    drugs: ['Nichtopioidanalgetika (COX-Hemmer)', 'Lokalanästhetika zur Infiltration', 'Glukokortikoide'],
    fill: 'var(--fig-tissue)',
  },
  {
    name: 'Transmission',
    where: 'peripherer Nerv, Plexus',
    drugs: ['Regionalanästhesie, Katheterverfahren', 'Lokalanästhetika, Adjuvanzien'],
    fill: 'var(--fig-muscle)',
  },
  {
    name: 'Modulation',
    where: 'Hinterhorn des Rückenmarks',
    drugs: ['rückenmarknahe Opioide', 'Ketamin (NMDA)', 'Clonidin, Dexmedetomidin (α₂)', 'Gabapentinoide'],
    fill: 'var(--fig-fill)',
  },
  {
    name: 'Perzeption',
    where: 'Thalamus, Kortex, limbisches System',
    drugs: ['systemische Opioide', 'Nichtopioidanalgetika zentral', 'Aufklärung, Zuwendung, Angstlösung'],
    fill: 'var(--fig-fill)',
  },
]

export default function MultimodalAnalgesia(props: FigureProps) {
  return (
    <Figure title="Ebenen der multimodalen Analgesie" {...props}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="chart"
        role="img"
        aria-label="Vier Ebenen der Schmerzbahn mit den dort wirksamen Substanzgruppen"
      >
        <defs>
          <marker id="ma-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="var(--fig-line)" />
          </marker>
        </defs>

        {LEVELS.map((l, i) => {
          const y = 28 + i * (ROW_H + GAP)
          return (
            <g key={l.name}>
              <rect x={LEFT} y={y} width={BAR_W} height={ROW_H} rx="6" fill={l.fill} stroke="var(--fig-line)" strokeWidth="1.2" />
              <text x={LEFT + 12} y={y + 26} className="fig-label">
                {l.name}
              </text>
              <text x={LEFT + 12} y={y + 46} className="fig-note">
                {l.where}
              </text>
              {l.drugs.map((d, j) => (
                <text key={d} x={LEFT + BAR_W + 40} y={y + 20 + j * 17} className="fig-note">
                  {d}
                </text>
              ))}
              <line
                x1={LEFT + BAR_W + 8}
                x2={LEFT + BAR_W + 32}
                y1={y + ROW_H / 2}
                y2={y + ROW_H / 2}
                stroke="var(--fig-line)"
                strokeWidth="1.6"
                markerEnd="url(#ma-arrow)"
              />
              {i < LEVELS.length - 1 && (
                <line
                  x1={LEFT + BAR_W / 2}
                  x2={LEFT + BAR_W / 2}
                  y1={y + ROW_H}
                  y2={y + ROW_H + GAP - 2}
                  stroke="var(--fig-line)"
                  strokeWidth="1.6"
                  markerEnd="url(#ma-arrow)"
                />
              )}
            </g>
          )
        })}

        <text x={LEFT} y={18} className="fig-note">
          Schmerzbahn von peripher nach zentral
        </text>
        <text x={LEFT + BAR_W + 40} y={18} className="fig-note">
          Substanzgruppen und Verfahren auf dieser Ebene
        </text>
        <text x={LEFT} y={H - 10} className="fig-note">
          Je mehr Ebenen besetzt sind, desto kleiner die nötige Einzeldosis und desto geringer die Nebenwirkungen jeder Substanz.
        </text>
      </svg>
    </Figure>
  )
}
