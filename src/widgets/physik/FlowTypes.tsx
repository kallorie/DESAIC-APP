import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Laminare Strömung fließt in geordneten Schichten mit parabolischem
 * Geschwindigkeitsprofil; ihr Fluss ist der Druckdifferenz proportional.
 * Turbulente Strömung ist ungeordnet mit flachem Profil; ihr Fluss steigt nur
 * mit der Wurzel der Druckdifferenz, der Strömungswiderstand ist höher.
 */

const W = 720
const H = 300

export default function FlowTypes(props: FigureProps) {
  return (
    <Figure title="Laminare und turbulente Strömung" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Vergleich laminarer und turbulenter Strömung">
        {/* laminar */}
        <text x={40} y={34} className="fig-value" style={{ fill: 'var(--fig-ven)', fontSize: 13 }}>
          laminar
        </text>
        <rect x={40} y={48} width={300} height={56} rx={6} fill="none" stroke="var(--fig-line)" strokeWidth={1.2} />
        {[0, 1, 2, 3, 4].map((k) => {
          const y = 54 + k * 11
          const len = 230 * (1 - Math.pow((k - 2) / 2.2, 2))
          return <line key={k} x1={55} y1={y} x2={55 + len} y2={y} stroke="var(--fig-ven)" strokeWidth={2} markerEnd="url(#fl-arrow)" />
        })}
        <text x={360} y={70} className="fig-note" style={{ fontSize: 11 }}>
          parabolisches Profil, geordnet
        </text>
        <text x={360} y={90} className="fig-note" style={{ fontSize: 11 }}>
          Fluss ∝ Druckdifferenz
        </text>

        {/* turbulent */}
        <text x={40} y={168} className="fig-value" style={{ fill: 'var(--bad)', fontSize: 13 }}>
          turbulent
        </text>
        <rect x={40} y={182} width={300} height={56} rx={6} fill="none" stroke="var(--fig-line)" strokeWidth={1.2} />
        <path
          d="M55 210 q20 -14 40 0 t40 0 t40 0 t40 0 t40 0 t40 0"
          fill="none"
          stroke="var(--bad)"
          strokeWidth={2}
        />
        <path
          d="M55 196 q20 14 40 0 t40 0 t40 0 t40 0 t40 0 t40 0"
          fill="none"
          stroke="var(--bad)"
          strokeWidth={1.4}
          opacity={0.6}
        />
        <text x={360} y={204} className="fig-note" style={{ fontSize: 11 }}>
          flaches Profil, ungeordnet
        </text>
        <text x={360} y={224} className="fig-note" style={{ fontSize: 11 }}>
          Fluss ∝ √Druckdifferenz, höherer Widerstand
        </text>

        <text x={40} y={276} className="fig-note" style={{ fontSize: 10.5, fontStyle: 'italic' }}>
          Turbulenz entsteht bei hohen Flüssen, an Verzweigungen und Stenosen; Heliox senkt sie durch geringere Dichte.
        </text>

        <defs>
          <marker id="fl-arrow" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto">
            <path d="M0,0 L5,3 L0,6 Z" fill="var(--fig-ven)" />
          </marker>
        </defs>
      </svg>
    </Figure>
  )
}
