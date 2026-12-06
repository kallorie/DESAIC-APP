import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Das Leberläppchen ist um die Zentralvene gebaut; an den Ecken liegen die
 * Portalfelder. Von dort fließt das Blut nach innen, sodass ein Gradient von
 * Sauerstoff, Nährstoffen und Medikamenten entsteht. Die drei Zonen erklären,
 * warum Schädigungen zonal auftreten.
 */

const W = 700
const H = 340
const CX = 250
const CY = 170
const R = 120

// Ecken eines regelmäßigen Sechsecks
const corners = Array.from({ length: 6 }, (_, i) => {
  const a = (Math.PI / 3) * i - Math.PI / 2
  return [CX + R * Math.cos(a), CY + R * Math.sin(a)] as const
})
const hexPath = corners.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`).join('') + 'Z'

const ZONES = [
  { id: 1, r: R, label: 'Zone 1 · periportal', note: 'O₂-reich, Glukoneogenese, β-Oxidation', fill: 'var(--fig-art)', op: 0.12 },
  { id: 2, r: R * 0.66, label: 'Zone 2 · intermediär', note: '', fill: 'var(--warn)', op: 0.12 },
  { id: 3, r: R * 0.33, label: 'Zone 3 · perizentral', note: 'O₂-arm, Biotransformation (CYP)', fill: 'var(--fig-ven)', op: 0.18 },
]

export default function LiverLobule(props: FigureProps) {
  return (
    <Figure title="Leberläppchen und metabolische Zonierung" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Leberläppchen mit drei Zonen">
        <text x={16} y={26} className="fig-label">
          Aufbau um die Zentralvene, Fluss von außen nach innen
        </text>

        {/* Zonen als konzentrische Sechsecke */}
        {ZONES.map((z) => {
          const f = z.r / R
          const pts =
            corners.map(([x, y], i) => `${i ? 'L' : 'M'}${(CX + (x - CX) * f).toFixed(1)},${(CY + (y - CY) * f).toFixed(1)}`).join('') +
            'Z'
          return <path key={z.id} d={pts} style={{ fill: z.fill }} opacity={z.op} stroke="var(--fig-line)" strokeWidth={0.6} />
        })}
        <path d={hexPath} fill="none" stroke="var(--fig-line)" strokeWidth={1.2} />

        {/* Portalfelder an den Ecken */}
        {corners.map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r={7} style={{ fill: 'var(--fig-art)' }} />
            <circle cx={x} cy={y} r={3.2} style={{ fill: 'var(--fig-ven)' }} />
          </g>
        ))}
        {/* Zentralvene */}
        <circle cx={CX} cy={CY} r={11} style={{ fill: 'var(--fig-ven)' }} />
        <text x={CX} y={CY + 4} textAnchor="middle" className="fig-value" style={{ fill: 'var(--surface)' }}>
          ZV
        </text>

        {/* Flusspfeile */}
        {[0, 2, 4].map((i) => {
          const [x, y] = corners[i]
          return (
            <line
              key={i}
              x1={CX + (x - CX) * 0.82}
              y1={CY + (y - CY) * 0.82}
              x2={CX + (x - CX) * 0.3}
              y2={CY + (y - CY) * 0.3}
              stroke="var(--fig-line)"
              strokeWidth={1}
              markerEnd="url(#lobuleArrow)"
            />
          )
        })}
        <defs>
          <marker id="lobuleArrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="var(--fig-line)" />
          </marker>
        </defs>

        <text x={CX - R - 4} y={CY + R - 8} className="fig-note" style={{ fill: 'var(--fig-art)' }}>
          Portalfeld
        </text>

        {/* Legende der Zonen */}
        <g transform="translate(440 60)">
          {ZONES.map((z, i) => (
            <g key={z.id} transform={`translate(0 ${i * 62})`}>
              <rect x={0} y={0} width={16} height={16} rx={3} style={{ fill: z.fill }} opacity={0.5} stroke="var(--fig-line)" strokeWidth={0.6} />
              <text x={24} y={13} className="fig-value">
                {z.label}
              </text>
              {z.note && (
                <text x={24} y={32} className="fig-note">
                  {z.note}
                </text>
              )}
            </g>
          ))}
          <text x={0} y={200} className="fig-note">
            Zone 3 trifft ein O₂-Mangel zuerst:
          </text>
          <text x={0} y={218} className="fig-note">
            zentrolobuläre Nekrose bei Schock
          </text>
          <text x={0} y={236} className="fig-note">
            und Paracetamol-Toxizität.
          </text>
        </g>
      </svg>
    </Figure>
  )
}
