import Figure, { type FigureProps } from '../../components/Figure'

/** Mammilläres Drei-Kompartiment-Modell mit Effektkompartiment. */

const W = 700
const H = 330

export default function PkCompartments(props: FigureProps) {
  return (
    <Figure title="Drei-Kompartiment-Modell mit Effektkompartiment" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Zentrales Kompartiment V1 mit schnellem und langsamem peripheren Kompartiment, Elimination k10 und Effektkompartiment">
        <defs>
          <marker id="pc-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="var(--fig-line)" />
          </marker>
          <marker id="pc-arrow-art" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="var(--fig-art)" />
          </marker>
        </defs>

        {/* Zufuhr */}
        <line x1={350} y1={18} x2={350} y2={92} stroke="var(--fig-art)" strokeWidth="2.2" markerEnd="url(#pc-arrow-art)" />
        <text x={360} y={40} className="fig-label">
          Bolus, Infusion
        </text>

        {/* V2 */}
        <rect x={40} y={110} width={150} height={100} rx="8" fill="var(--fig-muscle)" stroke="var(--fig-line)" strokeWidth="1.4" />
        <text x={115} y={150} textAnchor="middle" className="fig-label">
          V2
        </text>
        <text x={115} y={168} textAnchor="middle" className="fig-note">
          schnell äquilibrierend
        </text>
        <text x={115} y={182} textAnchor="middle" className="fig-note">
          Muskulatur
        </text>

        {/* V1 */}
        <rect x={270} y={96} width={160} height={128} rx="8" fill="var(--fig-art)" fillOpacity="0.22" stroke="var(--fig-art)" strokeWidth="1.8" />
        <text x={350} y={146} textAnchor="middle" className="fig-label">
          V1 zentral
        </text>
        <text x={350} y={164} textAnchor="middle" className="fig-note">
          Plasma, gefäßreiche Organe
        </text>
        <text x={350} y={180} textAnchor="middle" className="fig-note">
          hier wird gemessen
        </text>

        {/* V3 */}
        <rect x={510} y={110} width={150} height={100} rx="8" fill="var(--fig-cond)" fillOpacity="0.45" stroke="var(--fig-line)" strokeWidth="1.4" />
        <text x={585} y={150} textAnchor="middle" className="fig-label">
          V3
        </text>
        <text x={585} y={168} textAnchor="middle" className="fig-note">
          langsam äquilibrierend
        </text>
        <text x={585} y={182} textAnchor="middle" className="fig-note">
          Fettgewebe
        </text>

        <g stroke="var(--fig-line)" strokeWidth="1.6" markerEnd="url(#pc-arrow)">
          <line x1={268} y1={140} x2={194} y2={140} />
          <line x1={194} y1={180} x2={268} y2={180} />
          <line x1={432} y1={140} x2={506} y2={140} />
          <line x1={506} y1={180} x2={432} y2={180} />
          <line x1={350} y1={226} x2={350} y2={290} />
        </g>
        <text x={231} y={132} textAnchor="middle" className="fig-note">
          k12
        </text>
        <text x={231} y={196} textAnchor="middle" className="fig-note">
          k21
        </text>
        <text x={469} y={132} textAnchor="middle" className="fig-note">
          k13
        </text>
        <text x={469} y={196} textAnchor="middle" className="fig-note">
          k31
        </text>
        <text x={360} y={262} className="fig-label">
          k10 Elimination
        </text>
        <text x={360} y={278} className="fig-note">
          Cl = k10 · V1
        </text>

        {/* Effektkompartiment */}
        <circle cx={200} cy={286} r="30" fill="var(--fig-ven)" fillOpacity="0.25" stroke="var(--fig-ven)" strokeWidth="1.6" />
        <text x={200} y={290} textAnchor="middle" className="fig-label">
          Ce
        </text>
        <path d="M300 226 Q 270 270 234 282" fill="none" stroke="var(--fig-ven)" strokeWidth="1.6" strokeDasharray="4 3" markerEnd="url(#pc-arrow)" />
        <text x={40} y={270} className="fig-label">
          Effektkompartiment
        </text>
        <text x={40} y={286} className="fig-note">
          ke0, ohne Volumen
        </text>
        <text x={40} y={300} className="fig-note">
          Wirkung folgt Ce
        </text>
      </svg>
    </Figure>
  )
}
