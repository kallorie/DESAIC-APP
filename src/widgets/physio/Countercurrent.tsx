import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Gegenstromprinzip der Henle-Schleife: Aufbau des osmotischen Gradienten
 * zwischen Rinde und Papillenspitze und die Wirkung von ADH am Sammelrohr.
 */

const W = 680
const H = 450
const TOP = 60
const BOTTOM = 360

/** Osmolalität in mosmol/kg von der Rinde zur Papille. */
const LEVELS = [300, 600, 900, 1200]

export default function Countercurrent(props: FigureProps) {
  const yFor = (i: number) => TOP + (i / (LEVELS.length - 1)) * (BOTTOM - TOP)
  const descending = 250
  const ascending = 330
  const collecting = 470

  return (
    <Figure title="Gegenstromprinzip und Harnkonzentrierung" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Osmotischer Gradient im Nierenmark mit absteigendem und aufsteigendem Schenkel und Sammelrohr">
        <defs>
          <marker id="cc-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
            <path d="M0,0 L7,3.5 L0,7 Z" fill="var(--fig-ven)" />
          </marker>
          <linearGradient id="medulla" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--fig-art)" stopOpacity="0.06" />
            <stop offset="100%" stopColor="var(--fig-art)" stopOpacity="0.34" />
          </linearGradient>
        </defs>

        <rect x="150" y={TOP - 20} width="420" height={BOTTOM - TOP + 50} fill="url(#medulla)" />

        {LEVELS.map((l, i) => (
          <g key={l}>
            <line x1="150" x2="570" y1={yFor(i)} y2={yFor(i)} className="grid" />
            <text x="142" y={yFor(i) + 4} textAnchor="end" className="fig-value">
              {l.toLocaleString('de-DE')}
            </text>
          </g>
        ))}
        <text x="60" y={TOP - 44} className="fig-note">
          Osmolalität
        </text>
        <text x="60" y={TOP - 28} className="fig-note">
          [mosmol/kg]
        </text>
        <text x="150" y={TOP - 28} className="fig-label">
          Rinde
        </text>
        <text x="150" y={BOTTOM + 30} className="fig-label">
          Papillenspitze
        </text>

        {/* Henle-Schleife */}
        <path
          d={`M${descending} ${TOP - 10} L${descending} ${BOTTOM - 20} C${descending} ${BOTTOM + 10} ${ascending} ${BOTTOM + 10} ${ascending} ${BOTTOM - 20} L${ascending} ${TOP - 10}`}
          fill="none"
          stroke="var(--fig-ven)"
          strokeWidth="14"
          opacity="0.5"
          strokeLinecap="round"
        />
        <text x={descending - 12} y={TOP - 24} textAnchor="middle" className="fig-label">
          absteigend
        </text>
        <text x={descending - 12} y={TOP - 10} textAnchor="middle" className="fig-note">
          wasserdurchlässig
        </text>
        <text x={ascending + 20} y={TOP - 24} textAnchor="middle" className="fig-label">
          aufsteigend
        </text>
        <text x={ascending + 24} y={TOP - 10} textAnchor="middle" className="fig-note">
          wasserdicht, NKCC2
        </text>

        {/* Wasseraustritt und Salztransport */}
        {[0, 1, 2].map((i) => {
          const y = yFor(i) + 36
          return (
            <g key={y}>
              <line x1={descending - 12} x2={descending - 48} y1={y} y2={y} stroke="var(--fig-ven)" strokeWidth="2" markerEnd="url(#cc-arrow)" />
              <text x={descending - 52} y={y + 4} textAnchor="end" className="fig-note">
                H₂O
              </text>
              <line x1={ascending + 12} x2={ascending + 48} y1={y} y2={y} stroke="var(--fig-art)" strokeWidth="2" markerEnd="url(#cc-arrow)" />
              <text x={ascending + 52} y={y + 4} className="fig-note">
                Na⁺, K⁺, 2 Cl⁻
              </text>
            </g>
          )
        })}

        {/* Sammelrohr */}
        <line x1={collecting} x2={collecting} y1={TOP - 10} y2={BOTTOM + 10} stroke="var(--fig-cond)" strokeWidth="14" opacity="0.55" strokeLinecap="round" />
        <text x={collecting + 16} y={TOP - 24} className="fig-label">
          Sammelrohr
        </text>
        <text x={collecting + 16} y={TOP - 10} className="fig-note">
          Wasserdurchlässigkeit nur unter ADH
        </text>
        {[0, 1, 2].map((i) => {
          const y = yFor(i) + 60
          return (
            <g key={`c${y}`}>
              <line x1={collecting - 12} x2={collecting - 44} y1={y} y2={y} stroke="var(--fig-ven)" strokeWidth="2" markerEnd="url(#cc-arrow)" />
              <text x={collecting + 16} y={y + 4} className="fig-note">
                H₂O folgt dem Gradienten
              </text>
            </g>
          )
        })}

        <text x="150" y={BOTTOM + 52} className="fig-note">
          <tspan x="150" dy="0">
            Mit ADH: konzentrierter Harn bis 1200 mosmol/kg.
          </tspan>
          <tspan x="150" dy="18">
            Ohne ADH: verdünnter Harn bis 50 mosmol/kg und bis zu 20 l Urin am Tag.
          </tspan>
        </text>
      </svg>
    </Figure>
  )
}
