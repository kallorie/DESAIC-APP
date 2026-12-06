import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Angriffspunkte am Widerstandsgefäß: direkte Agonisten am α1-Rezeptor,
 * indirekte Sympathomimetika an der Nervenendigung, Vasopressin am
 * V1-Rezeptor und Angiotensin II am AT1-Rezeptor. Alle Wege enden in der
 * Erhöhung des zytosolischen Kalziums der glatten Muskelzelle.
 */

const W = 720
const H = 430
const VESSEL_TOP = 272
const VESSEL_H = 92
const X0 = 300
const X1 = 700
const START_X = 282

const RECEPTORS = [
  { x: 372, label: 'α₁', color: 'var(--fig-art)' },
  { x: 462, label: 'V₁', color: 'var(--fig-ven)' },
  { x: 552, label: 'AT₁', color: 'var(--violet)' },
]

const SOURCES = [
  {
    y: 54,
    label: 'direkte α₁-Agonisten',
    sub: 'Noradrenalin, Phenylephrin, Adrenalin',
    color: 'var(--fig-art)',
    x: 372,
  },
  {
    y: 114,
    label: 'indirekte Sympathomimetika',
    sub: 'Ephedrin, Cafedrin: Freisetzung von Noradrenalin',
    color: 'var(--fig-cond)',
    x: 640,
  },
  {
    y: 174,
    label: 'Vasopressin',
    sub: 'V₁-Rezeptor, von Adrenozeptoren unabhängig',
    color: 'var(--fig-ven)',
    x: 462,
  },
  {
    y: 234,
    label: 'Angiotensin II',
    sub: 'AT₁-Rezeptor, dritter unabhängiger Weg',
    color: 'var(--violet)',
    x: 552,
  },
]

export default function VasopressorAngriffspunkte(props: FigureProps) {
  return (
    <Figure title="Angriffspunkte der Vasopressoren am Widerstandsgefäß" {...props}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="chart"
        role="img"
        aria-label="Schema eines Widerstandsgefäßes mit α1-, V1- und AT1-Rezeptoren und der sympathischen Nervenendigung"
      >
        <defs>
          <marker id="vas-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="var(--fig-line)" />
          </marker>
        </defs>

        {/* Gefäß mit glatter Muskelschicht */}
        <rect x={X0} y={VESSEL_TOP} width={X1 - X0} height={VESSEL_H} fill="var(--fig-muscle)" stroke="var(--fig-line)" strokeWidth="1.6" />
        <rect x={X0} y={VESSEL_TOP + 32} width={X1 - X0} height={VESSEL_H - 64} fill="var(--fig-art)" opacity="0.25" />
        <text x={X0 + 10} y={VESSEL_TOP + 22} className="fig-label">
          glatte Gefäßmuskelzelle
        </text>
        <text x={X0 + 10} y={VESSEL_TOP + VESSEL_H / 2 + 6} className="fig-note">
          Lumen
        </text>

        {/* Rezeptoren auf der Membran */}
        {RECEPTORS.map((r) => (
          <g key={r.label}>
            <rect x={r.x - 18} y={VESSEL_TOP - 10} width="36" height="20" rx="5" fill="var(--surface)" stroke={r.color} strokeWidth="2" />
            <text x={r.x} y={VESSEL_TOP + 5} textAnchor="middle" className="fig-value" style={{ fill: r.color }}>
              {r.label}
            </text>
          </g>
        ))}

        {/* Nervenendigung */}
        <path
          d={`M640 ${VESSEL_TOP - 70} L640 ${VESSEL_TOP - 34} C640 ${VESSEL_TOP - 18} 656 ${VESSEL_TOP - 12} 674 ${VESSEL_TOP - 12}`}
          fill="none"
          stroke="var(--fig-line)"
          strokeWidth="1.6"
        />
        <circle cx="654" cy={VESSEL_TOP - 40} r="7" fill="var(--surface)" stroke="var(--fig-cond)" strokeWidth="2" />
        <circle cx="670" cy={VESSEL_TOP - 28} r="5" fill="var(--fig-cond)" />
        <text x={560} y={VESSEL_TOP - 92} className="fig-note">
          sympathische
        </text>
        <text x={560} y={VESSEL_TOP - 78} className="fig-note">
          Nervenendigung
        </text>

        {/* Zuleitungen */}
        {SOURCES.map((s) => (
          <g key={s.label}>
            <text x="0" y={s.y} className="fig-label" style={{ fill: s.color }}>
              {s.label}
            </text>
            <text x="0" y={s.y + 16} className="fig-note">
              {s.sub}
            </text>
            <path
              d={`M${START_X} ${s.y + 2} L${s.x} ${VESSEL_TOP - 20}`}
              stroke={s.color}
              strokeWidth="1.6"
              fill="none"
              markerEnd="url(#vas-arrow)"
              opacity="0.85"
            />
          </g>
        ))}

        {/* Endstrecke */}
        <text x={X0} y={VESSEL_TOP + VESSEL_H + 26} className="fig-label">
          Ca²⁺ im Zytosol ↑ → Vasokonstriktion
        </text>
        <text x="0" y={H - 8} className="fig-note">
          Drei voneinander unabhängige Wege erklären, warum Vasopressin und Angiotensin II bei Katecholaminresistenz noch wirken.
        </text>
      </svg>
    </Figure>
  )
}
