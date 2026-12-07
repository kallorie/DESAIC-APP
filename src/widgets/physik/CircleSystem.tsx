import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Das Kreissystem führt das Exspirationsgas über einen CO₂-Absorber zurück zum
 * Patienten. Zwei Richtungsventile erzwingen den Kreislauf; der Frischgaseinlass
 * liegt hinter dem Absorber, das Überdruckventil (APL) im Exspirationsschenkel.
 */

const W = 720
const H = 300
const L = 110
const R = 560
const T = 70
const B = 220

type Comp = { x: number; y: number; w: number; label: string; color?: string }

const COMPS: Comp[] = [
  { x: 250, y: T, w: 104, label: 'Frischgas', color: 'var(--brand)' },
  { x: 420, y: T, w: 116, label: 'Insp.-Ventil' },
  { x: 420, y: B, w: 116, label: 'Exsp.-Ventil' },
  { x: 290, y: B, w: 76, label: 'APL' },
  { x: 180, y: B, w: 100, label: 'Beutel / Ventilator' },
]

export default function CircleSystem(props: FigureProps) {
  return (
    <Figure title="Das Kreissystem" {...props}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="chart"
        role="img"
        aria-label="Kreissystem mit Absorber, Ventilen, Frischgaseinlass und Überdruckventil"
      >
        <defs>
          <marker id="cir-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="var(--fig-ven)" />
          </marker>
        </defs>

        {/* Schlauchkreis */}
        <rect x={L} y={T} width={R - L} height={B - T} fill="none" stroke="var(--fig-line)" strokeWidth={6} opacity={0.25} />
        <path
          d={`M${R} ${T} L${R + 50} ${T} L${R + 50} ${B} L${R} ${B}`}
          fill="none"
          stroke="var(--fig-line)"
          strokeWidth={6}
          opacity={0.25}
        />

        {/* Richtungspfeile */}
        <line x1={140} y1={T - 18} x2={220} y2={T - 18} stroke="var(--fig-ven)" strokeWidth={1.6} markerEnd="url(#cir-arrow)" />
        <line x1={540} y1={B + 30} x2={460} y2={B + 30} stroke="var(--fig-ven)" strokeWidth={1.6} markerEnd="url(#cir-arrow)" />
        <line x1={L - 62} y1={190} x2={L - 62} y2={110} stroke="var(--fig-ven)" strokeWidth={1.6} markerEnd="url(#cir-arrow)" />

        {/* Absorber */}
        <rect x={L - 46} y={115} width={92} height={60} rx={6} fill="var(--violet-soft)" stroke="var(--violet)" strokeWidth={1.2} />
        <text x={L} y={140} textAnchor="middle" className="fig-value" style={{ fill: 'var(--text)', fontSize: 11 }}>
          CO₂-Absorber
        </text>
        <text x={L} y={157} textAnchor="middle" className="fig-note" style={{ fontSize: 10 }}>
          Atemkalk
        </text>

        {COMPS.map((c) => (
          <g key={c.label}>
            <rect
              x={c.x}
              y={c.y - 16}
              width={c.w}
              height={32}
              rx={5}
              fill="var(--surface)"
              stroke={c.color ?? 'var(--fig-line)'}
              strokeWidth={1.2}
            />
            <text
              x={c.x + c.w / 2}
              y={c.y + 4}
              textAnchor="middle"
              className="fig-value"
              style={{ fill: c.color ?? 'var(--text)', fontSize: 10.5 }}
            >
              {c.label}
            </text>
          </g>
        ))}

        {/* Patient */}
        <circle cx={R + 50} cy={(T + B) / 2} r={34} fill="var(--fig-fill)" stroke="var(--fig-line)" strokeWidth={1.2} />
        <text x={R + 50} y={(T + B) / 2 - 2} textAnchor="middle" className="fig-value" style={{ fill: 'var(--text)', fontSize: 11 }}>
          Patient
        </text>
        <text x={R + 50} y={(T + B) / 2 + 14} textAnchor="middle" className="fig-note" style={{ fontSize: 10 }}>
          Y-Stück
        </text>

        <text x={330} y={T - 30} textAnchor="middle" className="fig-note" style={{ fontSize: 10.5 }}>
          Inspirationsschenkel
        </text>
        <text x={330} y={B + 54} textAnchor="middle" className="fig-note" style={{ fontSize: 10.5 }}>
          Exspirationsschenkel
        </text>
        <text x={W - 16} y={H - 12} textAnchor="end" className="fig-note" style={{ fontSize: 10, fontStyle: 'italic' }}>
          Totraum nur zwischen Y-Stück und Patient
        </text>
      </svg>
    </Figure>
  )
}
