import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Die fünf Mechanismen der Hypoxämie als Schemazeichnung: Alveole und
 * Lungenkapillare im Normalfall und bei Hypoventilation, Diffusionsstörung,
 * V̇/Q̇-Verteilungsstörung und Shunt.
 */

const W = 640
const H = 486
const CELL_W = 196
const CELL_H = 206

interface Panel {
  title: string
  /** Sauerstoffsättigung des abfließenden Blutes in Prozent. */
  sat: number
  note: string[]
  /** Breite des Atemwegs: schmal bei Hypoventilation und Verteilungsstörung. */
  airway: number
  /** Dicke der Diffusionsbarriere. */
  wall: number
  /** Perfusion ohne Gasaustausch. */
  shunt?: boolean
  /** Antwort auf Sauerstoffgabe. */
  o2: string
}

const PANELS: Panel[] = [
  { title: 'Normalbefund', sat: 98, note: ['PaO₂ ≈ 95 mmHg', 'A-a-Gradient < 15 mmHg'], airway: 14, wall: 2, o2: '—' },
  { title: 'Hypoventilation', sat: 90, note: ['PaCO₂ steigt,', 'A-a-Gradient normal'], airway: 5, wall: 2, o2: 'spricht auf O₂ an' },
  { title: 'Diffusionsstörung', sat: 92, note: ['A-a-Gradient erhöht,', 'unter Belastung mehr'], airway: 14, wall: 8, o2: 'spricht auf O₂ an' },
  { title: 'V̇/Q̇-Verteilungsstörung', sat: 93, note: ['häufigste Ursache,', 'A-a-Gradient erhöht'], airway: 7, wall: 3, o2: 'spricht auf O₂ an' },
  { title: 'Shunt', sat: 82, note: ['Perfusion ohne Ventilation,', 'kaum O₂-Antwort'], airway: 0, wall: 3, shunt: true, o2: 'kaum O₂-Antwort' },
]

function Panel({ p, x, y }: { p: Panel; x: number; y: number }) {
  const mix = (p.sat - 70) / 30
  const bloodOut = `color-mix(in srgb, var(--fig-art) ${Math.round(mix * 100)}%, var(--fig-ven))`
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="0" y="0" width={CELL_W} height={CELL_H} rx="8" fill="var(--fig-fill)" stroke="var(--border)" strokeWidth="1" />
      <text x={CELL_W / 2} y="20" textAnchor="middle" className="fig-label">
        {p.title}
      </text>

      {/* Atemweg */}
      {p.airway > 0 ? (
        <path d={`M${CELL_W / 2},32 L${CELL_W / 2},56`} stroke="var(--fig-line)" strokeWidth={p.airway} strokeLinecap="round" opacity="0.5" />
      ) : (
        <g>
          <path d={`M${CELL_W / 2},32 L${CELL_W / 2},52`} stroke="var(--fig-line)" strokeWidth="10" strokeLinecap="round" opacity="0.3" />
          <path d={`M${CELL_W / 2 - 9},40 L${CELL_W / 2 + 9},52 M${CELL_W / 2 + 9},40 L${CELL_W / 2 - 9},52`} stroke="var(--bad)" strokeWidth="2.6" />
        </g>
      )}

      {/* Alveole */}
      <circle cx={CELL_W / 2} cy="86" r="30" fill="var(--surface)" stroke="var(--fig-line)" strokeWidth={p.wall} />
      {!p.shunt && (
        <text x={CELL_W / 2} y="90" textAnchor="middle" className="fig-note">
          O₂
        </text>
      )}

      {/* Kapillare: links venös, rechts arterialisiert */}
      <path d={`M14,150 C14,120 52,116 ${CELL_W / 2},116 C${CELL_W - 52},116 ${CELL_W - 14},120 ${CELL_W - 14},150`} fill="none" stroke="var(--fig-ven)" strokeWidth="9" strokeLinecap="round" />
      <path
        d={`M${CELL_W / 2},116 C${CELL_W - 52},116 ${CELL_W - 14},120 ${CELL_W - 14},150`}
        fill="none"
        stroke={bloodOut}
        strokeWidth="9"
        strokeLinecap="round"
      />

      {/* Diffusionspfeile oder Shunt */}
      {!p.shunt &&
        [-16, 0, 16].map((dx) => (
          <line key={dx} x1={CELL_W / 2 + dx} x2={CELL_W / 2 + dx} y1="104" y2="113" stroke="var(--fig-art)" strokeWidth="1.8" markerEnd="url(#arrow-art)" />
        ))}

      <text x="10" y="196" className="fig-note">
        SvO₂ 75 %
      </text>
      <text x={CELL_W - 10} y="196" textAnchor="end" className="fig-value">
        SaO₂ {p.sat} %
      </text>
      <text x={CELL_W / 2} y="166" textAnchor="middle" className="fig-note">
        {p.note.map((line, i) => (
          <tspan key={line} x={CELL_W / 2} dy={i === 0 ? 0 : 13}>
            {line}
          </tspan>
        ))}
      </text>
    </g>
  )
}

export default function HypoxiaMechanisms(props: FigureProps) {
  const gap = 20
  const positions = [
    [10, 14],
    [10 + CELL_W + gap, 14],
    [10 + 2 * (CELL_W + gap), 14],
    [10 + CELL_W / 2, 14 + CELL_H + gap],
    [10 + CELL_W / 2 + CELL_W + gap, 14 + CELL_H + gap],
  ]
  return (
    <Figure title="Mechanismen der Hypoxämie" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Alveole und Lungenkapillare bei Normalbefund, Hypoventilation, Diffusionsstörung, Verteilungsstörung und Shunt">
        <defs>
          <marker id="arrow-art" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="var(--fig-art)" />
          </marker>
        </defs>
        {PANELS.map((p, i) => (
          <Panel key={p.title} p={p} x={positions[i][0]} y={positions[i][1]} />
        ))}
      </svg>
    </Figure>
  )
}
