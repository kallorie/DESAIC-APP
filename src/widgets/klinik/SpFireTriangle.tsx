import Figure, { type FigureProps } from '../../components/Figure'

/** Brandschutzdreieck im Operationssaal mit den Gegenmaßnahmen je Seite. */

const W = 640
const H = 300

export default function SpFireTriangle(props: FigureProps) {
  const A = [320, 30]
  const B = [170, 250]
  const C = [470, 250]
  return (
    <Figure title="Brandschutzdreieck bei Laser- und Elektrochirurgie" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Brandschutzdreieck: Oxidans, Zündquelle, Brennstoff">
        <polygon points={`${A} ${B} ${C}`} fill="var(--fig-fill)" stroke="var(--fig-art)" strokeWidth={2.5} />
        <text x={320} y={170} textAnchor="middle" className="fig-value" style={{ fontSize: 15 }}>
          Atemwegsbrand
        </text>
        <circle cx={A[0]} cy={A[1]} r={9} fill="var(--fig-ven)" />
        <circle cx={B[0]} cy={B[1]} r={9} fill="var(--fig-cond)" />
        <circle cx={C[0]} cy={C[1]} r={9} fill="var(--fig-art)" />
        <text x={A[0] + 18} y={A[1] + 4} className="fig-label">
          Oxidans: O₂, N₂O
        </text>
        <text x={A[0] + 18} y={A[1] + 20} className="fig-note">
          FiO₂ ≤ 0,3, kein Lachgas
        </text>
        <text x={B[0] - 14} y={B[1] + 26} textAnchor="middle" className="fig-label">
          Zündquelle: Laser, HF-Chirurgie
        </text>
        <text x={B[0] - 14} y={B[1] + 42} textAnchor="middle" className="fig-note">
          Pausen ankündigen, geringe Leistung
        </text>
        <text x={C[0] + 14} y={C[1] + 26} textAnchor="middle" className="fig-label">
          Brennstoff: Tubus, Tupfer, Abdeckung
        </text>
        <text x={C[0] + 14} y={C[1] + 42} textAnchor="middle" className="fig-note">
          Lasertubus, Cuff mit NaCl, feuchte Tupfer
        </text>
      </svg>
    </Figure>
  )
}
