import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Der Weg des Gases durch das Narkosegerät: Hochdruck aus der Flasche bzw.
 * Mitteldruck aus der zentralen Gasversorgung, Druckminderung, Dosierung im
 * Flowmeter, Anreicherung im Verdampfer und Abgabe am Frischgasauslass.
 */

const W = 720
const H = 270
const BOX_H = 46

type Box = { x: number; y: number; w: number; title: string; sub: string }

const BOXES: Box[] = [
  { x: 16, y: 40, w: 136, title: 'Druckgasflasche', sub: '200 bar' },
  { x: 176, y: 40, w: 116, title: 'Druckminderer', sub: '→ ca. 4 bar' },
  { x: 16, y: 150, w: 136, title: 'Zentrale Versorgung', sub: '5 bar' },
  { x: 330, y: 95, w: 110, title: 'Flowmeter', sub: 'Nadelventil' },
  { x: 464, y: 95, w: 104, title: 'Verdampfer', sub: 'Volatile' },
  { x: 592, y: 95, w: 112, title: 'Frischgasauslass', sub: '≈ Atmosphäre' },
]

const ZONES = [
  { x1: 16, x2: 152, label: 'Hochdruck', color: 'var(--bad)' },
  { x1: 176, x2: 310, label: 'Mitteldruck', color: 'var(--warn)' },
  { x1: 330, x2: 704, label: 'Niederdruck', color: 'var(--brand)' },
]

export default function GasSupplyChain(props: FigureProps) {
  return (
    <Figure title="Gasfluss im Narkosegerät" {...props}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="chart"
        role="img"
        aria-label="Gasweg von Flasche und zentraler Versorgung bis zum Frischgasauslass"
      >
        <defs>
          <marker id="gsc-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="var(--fig-line)" />
          </marker>
        </defs>

        {/* Verbindungen */}
        <line x1={152} y1={63} x2={172} y2={63} stroke="var(--fig-line)" strokeWidth={1.4} markerEnd="url(#gsc-arrow)" />
        <path d="M292 63 L310 63 L310 118 L326 118" fill="none" stroke="var(--fig-line)" strokeWidth={1.4} markerEnd="url(#gsc-arrow)" />
        <path d="M152 173 L310 173 L310 118" fill="none" stroke="var(--fig-line)" strokeWidth={1.4} />
        <line x1={440} y1={118} x2={460} y2={118} stroke="var(--fig-line)" strokeWidth={1.4} markerEnd="url(#gsc-arrow)" />
        <line x1={568} y1={118} x2={588} y2={118} stroke="var(--fig-line)" strokeWidth={1.4} markerEnd="url(#gsc-arrow)" />

        {BOXES.map((b) => (
          <g key={b.title}>
            <rect x={b.x} y={b.y} width={b.w} height={BOX_H} rx={6} fill="var(--surface)" stroke="var(--fig-line)" strokeWidth={1.2} />
            <text x={b.x + b.w / 2} y={b.y + 19} textAnchor="middle" className="fig-value" style={{ fill: 'var(--text)', fontSize: 11 }}>
              {b.title}
            </text>
            <text x={b.x + b.w / 2} y={b.y + 36} textAnchor="middle" className="fig-note" style={{ fontSize: 10 }}>
              {b.sub}
            </text>
          </g>
        ))}

        <text x={84} y={126} textAnchor="middle" className="fig-note" style={{ fontSize: 10, fontStyle: 'italic' }}>
          Reserve
        </text>
        <text x={230} y={192} textAnchor="middle" className="fig-note" style={{ fontSize: 10, fontStyle: 'italic' }}>
          Wandanschluss, Schlauch
        </text>

        {ZONES.map((z) => (
          <g key={z.label}>
            <line x1={z.x1} y1={226} x2={z.x2} y2={226} stroke={z.color} strokeWidth={4} strokeLinecap="round" />
            <text x={(z.x1 + z.x2) / 2} y={246} textAnchor="middle" className="fig-value" style={{ fill: z.color, fontSize: 11 }}>
              {z.label}
            </text>
          </g>
        ))}
      </svg>
    </Figure>
  )
}
