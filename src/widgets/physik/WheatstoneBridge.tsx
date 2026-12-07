import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Der Druckwandler setzt Druck in ein elektrisches Signal um: Die Membran
 * dehnt Dehnungsmessstreifen, deren Widerstand sich ändert. In einer
 * Wheatstone-Brücke erzeugt bereits eine kleine Widerstandsänderung eine
 * messbare Brückenspannung; beim Nullabgleich wird die Brücke abgeglichen.
 */

const W = 720
const H = 300
const CX = 200
const CY = 150
const D = 100

function Resistor({ x1, y1, x2, y2, label, active }: { x1: number; y1: number; x2: number; y2: number; label: string; active?: boolean }) {
  const mx = (x1 + x2) / 2
  const my = (y1 + y2) / 2
  const ang = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const color = active ? 'var(--fig-art)' : 'var(--fig-line)'
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--fig-line)" strokeWidth={1.4} />
      <rect
        x={mx - 18}
        y={my - 7}
        width={36}
        height={14}
        fill="var(--surface)"
        stroke={color}
        strokeWidth={1.6}
        transform={`rotate(${ang} ${mx} ${my})`}
      />
      {active && <line x1={mx - 22} y1={my + 14} x2={mx + 22} y2={my - 14} stroke={color} strokeWidth={1.4} />}
      <text
        x={mx + (mx - CX) * 0.45}
        y={my + (my - CY) * 0.45 + 4}
        textAnchor="middle"
        className="fig-value"
        style={{ fill: active ? 'var(--fig-art)' : 'var(--text)', fontSize: 11 }}
      >
        {label}
      </text>
    </g>
  )
}

export default function WheatstoneBridge(props: FigureProps) {
  const top = { x: CX, y: CY - D }
  const bottom = { x: CX, y: CY + D }
  const left = { x: CX - D, y: CY }
  const right = { x: CX + D, y: CY }
  return (
    <Figure title="Druckwandler und Wheatstone-Brücke" {...props}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="chart"
        role="img"
        aria-label="Wheatstone-Brücke mit Dehnungsmessstreifen und Messinstrument"
      >
        <Resistor x1={top.x} y1={top.y} x2={left.x} y2={left.y} label="R₁" />
        <Resistor x1={top.x} y1={top.y} x2={right.x} y2={right.y} label="R₂" />
        <Resistor x1={left.x} y1={left.y} x2={bottom.x} y2={bottom.y} label="R₃" />
        <Resistor x1={right.x} y1={right.y} x2={bottom.x} y2={bottom.y} label="DMS" active />

        {/* Messinstrument zwischen links und rechts */}
        <line x1={left.x} y1={left.y} x2={CX - 18} y2={CY} stroke="var(--fig-line)" strokeWidth={1} strokeDasharray="4 3" />
        <line x1={CX + 18} y1={CY} x2={right.x} y2={right.y} stroke="var(--fig-line)" strokeWidth={1} strokeDasharray="4 3" />
        <circle cx={CX} cy={CY} r={18} fill="var(--surface)" stroke="var(--brand)" strokeWidth={1.6} />
        <text x={CX} y={CY + 5} textAnchor="middle" className="fig-value" style={{ fill: 'var(--brand)', fontSize: 13 }}>
          V
        </text>

        {/* Spannungsquelle */}
        <path
          d={`M${top.x} ${top.y} L${top.x} ${top.y - 22} L40 ${top.y - 22} L40 ${bottom.y + 22} L${bottom.x} ${bottom.y + 22} L${bottom.x} ${bottom.y}`}
          fill="none"
          stroke="var(--fig-line)"
          strokeWidth={1.2}
        />
        <line x1={30} y1={CY - 6} x2={50} y2={CY - 6} stroke="var(--fig-line)" strokeWidth={2} />
        <line x1={34} y1={CY + 4} x2={46} y2={CY + 4} stroke="var(--fig-line)" strokeWidth={2} />
        <text x={58} y={CY + 4} className="fig-note" style={{ fontSize: 10 }}>
          U
        </text>

        <g transform="translate(380 50)">
          <text x={0} y={0} className="fig-value" style={{ fill: 'var(--text)', fontSize: 11.5 }}>
            Signalkette
          </text>
          {[
            'Druck verformt die Membran',
            'Dehnungsmessstreifen (DMS) wird gedehnt',
            'sein Widerstand steigt',
            'Brücke verstimmt → Spannung am Messinstrument',
            'Verstärkung und Anzeige',
          ].map((s, i) => (
            <text key={s} x={0} y={26 + i * 22} className="fig-note" style={{ fontSize: 10.5 }}>
              {i + 1}. {s}
            </text>
          ))}
          <text x={0} y={160} className="fig-value" style={{ fill: 'var(--brand)', fontSize: 11 }}>
            Abgleich: R₁ / R₃ = R₂ / DMS → Spannung null
          </text>
          <text x={0} y={182} className="fig-note" style={{ fontSize: 10.5, fontStyle: 'italic' }}>
            Nullabgleich gegen Atmosphäre auf Höhe des Referenzpunkts
          </text>
        </g>
      </svg>
    </Figure>
  )
}
