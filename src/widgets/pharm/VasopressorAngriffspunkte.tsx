import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Angriffspunkte am Widerstandsgefäß: direkte Agonisten am α1-Rezeptor,
 * indirekte Sympathomimetika an der Nervenendigung, Vasopressin am
 * V1-Rezeptor und Angiotensin II am AT1-Rezeptor. Alle Wege enden in der
 * Erhöhung des zytosolischen Kalziums der glatten Muskelzelle.
 */

const W = 720
const H = 400

export default function VasopressorAngriffspunkte(props: FigureProps) {
  const vesselTop = 150
  const vesselH = 96
  const x0 = 150
  const x1 = 640

  const paths = [
    { y: 60, label: 'direkte α₁-Agonisten', sub: 'Noradrenalin, Phenylephrin, Adrenalin', color: 'var(--fig-art)', target: 'α₁' },
    { y: 100, label: 'indirekte Sympathomimetika', sub: 'Ephedrin, Cafedrin: Freisetzung von Noradrenalin', color: 'var(--fig-cond)', target: 'NA' },
    { y: 300, label: 'Vasopressin', sub: 'V₁-Rezeptor, von Adrenozeptoren unabhängig', color: 'var(--fig-muscle)', target: 'V₁' },
    { y: 340, label: 'Angiotensin II', sub: 'AT₁-Rezeptor, dritter unabhängiger Weg', color: 'var(--violet)', target: 'AT₁' },
  ]

  return (
    <Figure title="Angriffspunkte der Vasopressoren am Widerstandsgefäß" {...props}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="chart"
        role="img"
        aria-label="Schema eines Widerstandsgefäßes mit α1-, V1- und AT1-Rezeptoren und der Nervenendigung indirekter Sympathomimetika"
      >
        <defs>
          <marker id="vas-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="var(--fig-line)" />
          </marker>
        </defs>

        {/* Gefäß mit glatter Muskelschicht */}
        <rect x={x0} y={vesselTop} width={x1 - x0} height={vesselH} fill="var(--fig-muscle)" stroke="var(--fig-line)" strokeWidth="1.6" />
        <rect x={x0} y={vesselTop + 34} width={x1 - x0} height={vesselH - 68} fill="var(--fig-art)" opacity="0.25" />
        <text x={x0 + 10} y={vesselTop + vesselH / 2 + 4} className="fig-note">
          Lumen
        </text>
        <text x={x0 + 10} y={vesselTop + 22} className="fig-label">
          glatte Gefäßmuskelzelle
        </text>

        {/* Rezeptoren auf der Membran */}
        {[
          { x: 260, label: 'α₁', color: 'var(--fig-art)' },
          { x: 360, label: 'V₁', color: 'var(--fig-muscle)' },
          { x: 460, label: 'AT₁', color: 'var(--violet)' },
        ].map((r) => (
          <g key={r.label}>
            <rect x={r.x - 18} y={vesselTop - 8} width="36" height="20" rx="5" fill="var(--surface)" stroke={r.color} strokeWidth="2" />
            <text x={r.x} y={vesselTop + 6} textAnchor="middle" className="fig-value" fill={r.color}>
              {r.label}
            </text>
          </g>
        ))}

        {/* Nervenendigung */}
        <path d={`M560 ${vesselTop - 60} L560 ${vesselTop - 20} C560 ${vesselTop - 6} 578 ${vesselTop - 2} 596 ${vesselTop - 2}`} fill="none" stroke="var(--fig-line)" strokeWidth="1.6" />
        <circle cx="574" cy={vesselTop - 26} r="7" fill="var(--surface)" stroke="var(--fig-cond)" strokeWidth="2" />
        <circle cx="592" cy={vesselTop - 16} r="5" fill="var(--fig-cond)" />
        <text x="604" y={vesselTop - 30} className="fig-note">
          sympathische
        </text>
        <text x="604" y={vesselTop - 16} className="fig-note">
          Nervenendigung
        </text>

        {/* Zuleitungen */}
        {paths.map((p) => {
          const toVessel = p.y < vesselTop
          const yEnd = toVessel ? vesselTop - 14 : vesselTop + vesselH + 14
          const xEnd = p.target === 'α₁' ? 260 : p.target === 'V₁' ? 360 : p.target === 'AT₁' ? 460 : 574
          return (
            <g key={p.label}>
              <text x="0" y={p.y} className="fig-label" fill={p.color}>
                {p.label}
              </text>
              <text x="0" y={p.y + 15} className="fig-note">
                {p.sub}
              </text>
              <path
                d={`M${Math.min(300, 150)} ${p.y + (toVessel ? 4 : -8)} L${xEnd} ${yEnd}`}
                stroke={p.color}
                strokeWidth="1.6"
                fill="none"
                markerEnd="url(#vas-arrow)"
                opacity="0.8"
              />
            </g>
          )
        })}

        {/* Endstrecke */}
        <text x={x1 - 150} y={vesselTop + vesselH + 34} className="fig-label">
          Ca²⁺ im Zytosol ↑
        </text>
        <text x={x1 - 150} y={vesselTop + vesselH + 50} className="fig-note">
          → Vasokonstriktion
        </text>
        <text x={x0} y={H - 10} className="fig-note">
          Drei voneinander unabhängige Wege erklären, warum Vasopressin und Angiotensin II auch bei Katecholaminresistenz noch wirken.
        </text>
      </svg>
    </Figure>
  )
}
