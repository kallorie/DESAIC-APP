import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Mallampati-Klassen (modifiziert nach Samsoon und Young) als vier Ansichten
 * der geöffneten Mundhöhle bei herausgestreckter Zunge, sitzend, ohne Phonation.
 */

const W = 720
const H = 270
const PW = 170

const CLASSES = [
  { n: 'I', tongue: 196, text: ['weicher Gaumen, Uvula,', 'Gaumenbögen sichtbar'] },
  { n: 'II', tongue: 168, text: ['weicher Gaumen,', 'Uvula sichtbar'] },
  { n: 'III', tongue: 132, text: ['weicher Gaumen,', 'Uvulabasis sichtbar'] },
  { n: 'IV', tongue: 100, text: ['nur harter Gaumen', 'sichtbar'] },
]

function Mouth({ x, tongue, id }: { x: number; tongue: number; id: string }) {
  const cx = x + PW / 2
  return (
    <g>
      <defs>
        <clipPath id={id}>
          <ellipse cx={cx} cy={140} rx={62} ry={78} />
        </clipPath>
      </defs>
      {/* Lippen */}
      <ellipse cx={cx} cy={140} rx={72} ry={88} fill="var(--fig-muscle)" stroke="var(--fig-line)" strokeWidth="1.2" />
      <g clipPath={`url(#${id})`}>
        <rect x={cx - 70} y={50} width={140} height={190} fill="var(--fig-fill)" />
        {/* harter Gaumen */}
        <path d={`M${cx - 62} 90 Q${cx} 52 ${cx + 62} 90 L${cx + 62} 60 L${cx - 62} 60 Z`} fill="var(--surface)" stroke="var(--fig-line)" strokeWidth="1" />
        {/* weicher Gaumen */}
        <path d={`M${cx - 62} 92 Q${cx} 66 ${cx + 62} 92 L${cx + 62} 112 Q${cx} 92 ${cx - 62} 112 Z`} fill="var(--fig-muscle)" opacity="0.8" />
        {/* Gaumenbögen */}
        <path d={`M${cx - 30} 108 C${cx - 44} 140 ${cx - 46} 170 ${cx - 40} 200`} stroke="var(--fig-art)" strokeWidth="3" fill="none" />
        <path d={`M${cx + 30} 108 C${cx + 44} 140 ${cx + 46} 170 ${cx + 40} 200`} stroke="var(--fig-art)" strokeWidth="3" fill="none" />
        {/* Rachenhinterwand */}
        <rect x={cx - 26} y={130} width={52} height={90} fill="var(--fig-tissue)" opacity="0.6" />
        {/* Uvula */}
        <path d={`M${cx - 8} 100 L${cx + 8} 100 L${cx + 7} 132 Q${cx} 144 ${cx - 7} 132 Z`} fill="var(--fig-muscle)" stroke="var(--fig-line)" strokeWidth="1" />
        {/* Zunge */}
        <path d={`M${cx - 70} 240 L${cx - 70} ${tongue + 20} Q${cx} ${tongue - 20} ${cx + 70} ${tongue + 20} L${cx + 70} 240 Z`} fill="var(--fig-muscle)" stroke="var(--fig-line)" strokeWidth="1.2" />
        <line x1={cx} y1={tongue + 6} x2={cx} y2={236} stroke="var(--fig-line)" strokeWidth="0.8" opacity="0.6" />
      </g>
    </g>
  )
}

export default function AwMallampati(props: FigureProps) {
  return (
    <Figure title="Mallampati-Klassifikation" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Mallampati-Klassen I bis IV">
        {CLASSES.map((c, i) => {
          const x = 10 + i * (PW + 10)
          return (
            <g key={c.n}>
              <Mouth x={x} tongue={c.tongue} id={`aw-mp-${i}`} />
              <text x={x + PW / 2} y={22} textAnchor="middle" className="fig-label">
                Klasse {c.n}
              </text>
              {c.text.map((t, j) => (
                <text key={j} x={x + PW / 2} y={248 + j * 13} textAnchor="middle" className="fig-note">
                  {t}
                </text>
              ))}
            </g>
          )
        })}
      </svg>
    </Figure>
  )
}
