import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Aortokavale Kompression im schematischen Querschnitt auf Höhe der
 * Lendenwirbelsäule: In Rückenlage drückt der Uterus V. cava inferior und
 * Aorta gegen die Wirbelsäule, bei Linksverlagerung werden beide entlastet.
 */

const W = 680
const H = 300

function Panel({ x0, tilt }: { x0: number; tilt: boolean }) {
  const cx = x0 + 160
  const shift = tilt ? -46 : 0
  return (
    <g>
      <text x={cx} y={24} textAnchor="middle" className="fig-label">
        {tilt ? 'Uterus nach links verlagert' : 'Rückenlage'}
      </text>
      {/* Bauchwand */}
      <ellipse cx={cx} cy={150} rx={150} ry={112} fill="var(--fig-fill)" stroke="var(--fig-line)" strokeWidth="1.4" />
      {/* Wirbelkörper unten */}
      <rect x={cx - 30} y={214} width={60} height={40} rx={10} fill="var(--fig-tissue)" stroke="var(--fig-line)" />
      <text x={cx} y={239} textAnchor="middle" className="fig-note">
        LWK
      </text>
      {/* Aorta links der Patientin = rechts im Bild (Blick von kaudal) */}
      <circle cx={cx + 34} cy={203} r={tilt ? 13 : 11} fill="var(--fig-art)" stroke="var(--fig-line)" />
      <text x={cx + 56} y={218} className="fig-note">
        Aorta
      </text>
      {/* Vena cava rechts der Patientin = links im Bild */}
      {tilt ? (
        <ellipse cx={cx - 36} cy={202} rx={16} ry={13} fill="var(--fig-ven)" stroke="var(--fig-line)" />
      ) : (
        <ellipse cx={cx - 36} cy={208} rx={18} ry={4} fill="var(--fig-ven)" stroke="var(--fig-line)" />
      )}
      <text x={cx - 60} y={230} textAnchor="end" className="fig-note">
        V. cava inf.
      </text>
      {/* Uterus */}
      <ellipse cx={cx + shift} cy={tilt ? 112 : 128} rx={108} ry={82} fill="var(--fig-muscle)" stroke="var(--fig-line)" strokeWidth="1.4" />
      <text x={cx + shift} y={tilt ? 116 : 132} textAnchor="middle" className="fig-label">
        Uterus
      </text>
      {!tilt && (
        <g stroke="var(--fig-art)" strokeWidth="2.4">
          <line x1={cx - 36} y1={170} x2={cx - 36} y2={196} />
          <line x1={cx + 30} y1={176} x2={cx + 32} y2={188} />
        </g>
      )}
      <text x={cx} y={284} textAnchor="middle" className="fig-note">
        {tilt ? 'venöser Rückstrom und Uterusperfusion erhalten' : 'Vorlast ↓, HZV ↓, Uterusperfusion ↓'}
      </text>
    </g>
  )
}

export default function ObAortocaval(props: FigureProps) {
  return (
    <Figure title="Aortokavale Kompression" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Querschnitt: Kompression von Vena cava und Aorta durch den Uterus in Rückenlage und Entlastung durch Linksverlagerung">
        <Panel x0={10} tilt={false} />
        <line x1={W / 2} x2={W / 2} y1={20} y2={H - 20} stroke="var(--border)" />
        <Panel x0={W / 2 + 10} tilt />
      </svg>
    </Figure>
  )
}
