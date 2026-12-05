import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Sensible Innervation des Atemwegs als Grundlage der Lokalanästhesie für die
 * Wachintubation: Region, versorgender Nerv und Verfahren der Anästhesie.
 */

const W = 720
const H = 360

const ZONES = [
  { region: 'Nase, Nasopharynx', nerve: 'N. trigeminus (V1, V2)', method: 'Spray/Tamponade, Vasokonstriktor', h: 56, fill: 'var(--fig-tissue)' },
  { region: 'Oropharynx, Zungengrund', nerve: 'N. glossopharyngeus (IX)', method: 'Spray, Gurgeln, Gaumenbogen-Block', h: 66, fill: 'var(--fig-muscle)' },
  { region: 'Epiglottis bis Glottis', nerve: 'N. laryngeus superior, R. internus (X)', method: 'Spray unter Sicht, Block am Zungenbein', h: 66, fill: 'var(--fig-cond)' },
  { region: 'subglottisch, Trachea', nerve: 'N. laryngeus recurrens (X)', method: 'transtracheale Injektion, Spray über Arbeitskanal', h: 66, fill: 'var(--fig-ven)' },
]

export default function AwInnervation(props: FigureProps) {
  let y = 50
  return (
    <Figure title="Sensible Innervation des Atemwegs" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Sensible Innervation von Nase, Pharynx, Larynx und Trachea">
        <text x={20} y={30} className="fig-note">
          Region
        </text>
        <text x={330} y={30} className="fig-note">
          sensibler Nerv · Lokalanästhesie
        </text>
        {ZONES.map((z, i) => {
          const top = y
          y += z.h + 8
          return (
            <g key={i}>
              <rect x={260} y={top} width={46} height={z.h} fill={z.fill} opacity={i === 3 ? 0.55 : 0.9} stroke="var(--fig-line)" strokeWidth="1" />
              <text x={250} y={top + z.h / 2 + 4} textAnchor="end" className="fig-label">
                {z.region}
              </text>
              <line x1={306} y1={top + z.h / 2} x2={326} y2={top + z.h / 2} className="fig-line" />
              <text x={330} y={top + z.h / 2 - 2} className="fig-label">
                {z.nerve}
              </text>
              <text x={330} y={top + z.h / 2 + 14} className="fig-note">
                {z.method}
              </text>
            </g>
          )
        })}
        {/* Glottisebene */}
        <line x1={252} y1={50 + 56 + 8 + 66 + 8 + 66 + 4} x2={314} y2={50 + 56 + 8 + 66 + 8 + 66 + 4} stroke="var(--fig-art)" strokeWidth="2.4" />
        <text x={20} y={H - 14} className="fig-note">
          Rote Linie: Stimmlippenebene. Afferenz des Würgreflexes über IX, des Glottisschlussreflexes über den R. internus.
        </text>
      </svg>
    </Figure>
  )
}
