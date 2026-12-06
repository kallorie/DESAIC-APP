import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Gewebegruppen nach Anteil an Körpermasse und Herzzeitvolumen.
 * Die Perfusion pro Masse erklärt die Reihenfolge der Anflutung und die Umverteilung.
 */

const GROUPS = [
  { name: 'gefäßreiche Organe', hint: 'Gehirn, Herz, Leber, Niere', mass: 10, co: 75, color: 'var(--fig-art)' },
  { name: 'Muskulatur', hint: 'Skelettmuskel, Haut', mass: 50, co: 19, color: 'var(--fig-muscle)' },
  { name: 'Fettgewebe', hint: 'Speicher für Lipophile', mass: 20, co: 6, color: 'var(--fig-cond)' },
  { name: 'gefäßarme Gewebe', hint: 'Knochen, Bänder, Knorpel', mass: 20, co: 0.5, color: 'var(--fig-tissue)' },
]

const W = 640
const H = 300
const X0 = 200
const BAR = 380

export default function PkTissueGroups(props: FigureProps) {
  const sx = (p: number) => X0 + (p / 100) * BAR
  return (
    <Figure title="Gewebegruppen und Verteilung" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Anteile der Gewebegruppen an Körpermasse und Herzzeitvolumen">
        {[0, 25, 50, 75, 100].map((p) => (
          <g key={p}>
            <line x1={sx(p)} x2={sx(p)} y1="30" y2={H - 40} className="grid" />
            <text x={sx(p)} y={H - 22} textAnchor="middle" className="tick">
              {p}
            </text>
          </g>
        ))}
        <text x={X0 + BAR / 2} y={H - 4} textAnchor="middle" className="axis-label">
          Anteil [%]
        </text>
        {GROUPS.map((g, i) => {
          const y = 36 + i * 60
          return (
            <g key={g.name}>
              <text x="8" y={y + 12} className="fig-label">
                {g.name}
              </text>
              <text x="8" y={y + 27} className="fig-note">
                {g.hint}
              </text>
              <rect x={X0} y={y} width={sx(g.mass) - X0} height="16" fill={g.color} stroke="var(--fig-line)" strokeWidth="0.8" />
              <text x={sx(g.mass) + 6} y={y + 12} className="fig-note">
                {g.mass} % der Masse
              </text>
              <rect x={X0} y={y + 20} width={Math.max(2, sx(g.co) - X0)} height="16" fill="var(--fig-ven)" opacity="0.8" />
              <text x={sx(g.co) + 6} y={y + 32} className="fig-note">
                {g.co.toLocaleString('de-DE')} % des HZV
              </text>
            </g>
          )
        })}
      </svg>
    </Figure>
  )
}
