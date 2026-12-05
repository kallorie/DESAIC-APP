import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Letaler Diamant der Traumablutung: Hypothermie, Azidose, Koagulopathie und
 * Hypokalzämie verstärken sich gegenseitig.
 */

const W = 640
const H = 380
const CX = 320
const CY = 190
const R = 130

const NODES = [
  { label: 'Koagulopathie', sub: 'TIC, Verdünnung, Hyperfibrinolyse', dx: 0, dy: -1, color: 'var(--fig-art)' },
  { label: 'Hypothermie', sub: '< 35 °C: Enzymaktivität ↓', dx: 1, dy: 0, color: 'var(--fig-ven)' },
  { label: 'Azidose', sub: 'pH < 7,2: Thrombinbildung ↓', dx: 0, dy: 1, color: 'var(--fig-cond)' },
  { label: 'Hypokalzämie', sub: 'iCa²⁺ < 1,15 mmol/l: Citrat', dx: -1, dy: 0, color: 'var(--fig-ven)' },
]

export default function TrLethalDiamond(props: FigureProps) {
  const pts = NODES.map((n) => ({ ...n, x: CX + n.dx * R * 1.15, y: CY + n.dy * R }))
  return (
    <Figure title="Letaler Diamant der Traumablutung" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Hypothermie, Azidose, Koagulopathie und Hypokalzämie verstärken sich gegenseitig">
        <defs>
          <marker id="tr-ld-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="var(--fig-line)" />
          </marker>
        </defs>
        <path d={`M${pts.map((p) => `${p.x},${p.y}`).join(' L')} Z`} fill="var(--fig-art)" fillOpacity={0.06} stroke="var(--fig-line)" strokeDasharray="5 5" />
        {/* Kreuzwirkung im Uhrzeigersinn */}
        {pts.map((p, i) => {
          const q = pts[(i + 1) % pts.length]
          const mx = (p.x + q.x) / 2
          const my = (p.y + q.y) / 2
          const ox = (q.x - p.x) * 0.18
          const oy = (q.y - p.y) * 0.18
          return <line key={i} x1={mx - ox} y1={my - oy} x2={mx + ox} y2={my + oy} stroke="var(--fig-line)" strokeWidth="2" markerEnd="url(#tr-ld-arrow)" />
        })}
        <text x={CX} y={CY - 6} textAnchor="middle" className="fig-label">
          Blutung und Schock
        </text>
        <text x={CX} y={CY + 12} textAnchor="middle" className="fig-note">
          Gewebehypoxie, Transfusion von Citratblut,
        </text>
        <text x={CX} y={CY + 26} textAnchor="middle" className="fig-note">
          kalte Infusionen, Verdünnung
        </text>
        {pts.map((p) => {
          const anchor = p.dx > 0 ? 'start' : p.dx < 0 ? 'end' : 'middle'
          const tx = p.dx > 0 ? p.x + 22 : p.dx < 0 ? p.x - 22 : p.x
          const ty = p.dy < 0 ? p.y - 30 : p.dy > 0 ? p.y + 36 : p.y - 2
          return (
            <g key={p.label}>
              <circle cx={p.x} cy={p.y} r={14} fill={p.color} fillOpacity={0.3} stroke={p.color} strokeWidth="2" />
              <text x={tx} y={ty} textAnchor={anchor} className="fig-label">
                {p.label}
              </text>
              <text x={tx} y={ty + 15} textAnchor={anchor} className="fig-note">
                {p.sub}
              </text>
            </g>
          )
        })}
      </svg>
    </Figure>
  )
}
