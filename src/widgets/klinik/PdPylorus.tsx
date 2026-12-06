import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Pathophysiologie der hypertrophen Pylorusstenose: Erbrechen von Magensaft
 * führt zur hypochlorämischen, hypokaliämischen metabolischen Alkalose; der
 * Volumenmangel aktiviert Renin-Angiotensin-Aldosteron und erzwingt eine
 * paradoxe Azidurie.
 */

const W = 700
const H = 330

type Box = { x: number; y: number; w: number; t: string; s?: string; hot?: boolean }
const BOXES: Box[] = [
  { x: 250, y: 14, w: 200, t: 'Schwallerbrechen', s: 'Verlust von HCl, Na⁺, K⁺, Wasser', hot: true },
  { x: 40, y: 104, w: 250, t: 'Hypochlorämie', s: 'H⁺-Verlust → HCO₃⁻ steigt' },
  { x: 410, y: 104, w: 250, t: 'Hypovolämie', s: 'Renin-Angiotensin-Aldosteron aktiviert' },
  { x: 40, y: 194, w: 250, t: 'Metabolische Alkalose', s: 'Kompensation durch Hypoventilation' },
  { x: 410, y: 194, w: 250, t: 'Distal: Na⁺-Rückresorption', s: 'im Austausch gegen K⁺ und H⁺' },
  { x: 200, y: 274, w: 300, t: 'Hypokaliämie + paradoxe Azidurie', s: 'Alkalose wird unterhalten', hot: true },
]

const ARROWS = [
  [350, 62, 165, 104],
  [350, 62, 535, 104],
  [165, 150, 165, 194],
  [535, 150, 535, 194],
  [535, 240, 400, 274],
  [165, 240, 300, 274],
]

export default function PdPylorus(props: FigureProps) {
  return (
    <Figure title="Elektrolytstörung bei hypertropher Pylorusstenose" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Pathophysiologie der hypochlorämischen Alkalose bei Pylorusstenose">
        <defs>
          <marker id="pd-py-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="var(--fig-line)" />
          </marker>
        </defs>
        {ARROWS.map(([x1, y1, x2, y2], i) => (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2 - 2} stroke="var(--fig-line)" strokeWidth="1.4" markerEnd="url(#pd-py-arrow)" />
        ))}
        {BOXES.map((b) => (
          <g key={b.t}>
            <rect x={b.x} y={b.y} width={b.w} height={46} rx={8} fill={b.hot ? 'var(--fig-muscle)' : 'var(--fig-fill)'} stroke="var(--fig-line)" strokeWidth="1.2" />
            <text x={b.x + b.w / 2} y={b.y + 19} textAnchor="middle" className="fig-label">
              {b.t}
            </text>
            {b.s && (
              <text x={b.x + b.w / 2} y={b.y + 36} textAnchor="middle" className="fig-note">
                {b.s}
              </text>
            )}
          </g>
        ))}
      </svg>
    </Figure>
  )
}
