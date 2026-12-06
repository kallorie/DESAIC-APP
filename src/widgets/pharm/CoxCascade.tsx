import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Arachidonsäurekaskade mit den Angriffspunkten der Nichtopioidanalgetika:
 * erwünschte und unerwünschte Wirkungen entstehen am selben Enzym.
 */

const W = 720
const H = 476

function Box({
  x,
  y,
  w,
  h,
  title,
  lines,
  fill,
}: {
  x: number
  y: number
  w: number
  h: number
  title: string
  lines: string[]
  fill: string
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="6" fill={fill} stroke="var(--fig-line)" strokeWidth="1.2" />
      <text x={x + 10} y={y + 20} className="fig-label">
        {title}
      </text>
      {lines.map((l, i) => (
        <text key={l} x={x + 10} y={y + 38 + i * 15} className="fig-note">
          {l}
        </text>
      ))}
    </g>
  )
}

export default function CoxCascade(props: FigureProps) {
  return (
    <Figure title="Arachidonsäurekaskade und Angriffspunkte" {...props}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="chart"
        role="img"
        aria-label="Schema der Arachidonsäurekaskade mit Cyclooxygenase 1 und 2 und den Angriffspunkten der Nichtopioidanalgetika"
      >
        <defs>
          <marker id="cox-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="var(--fig-line)" />
          </marker>
        </defs>

        <Box x={250} y={12} w={220} h={48} title="Membranphospholipide" lines={[]} fill="var(--fig-fill)" />
        <text x={378} y={80} className="fig-note">
          Phospholipase A₂ · gehemmt durch Glukokortikoide
        </text>
        <Box x={250} y={92} w={220} h={44} title="Arachidonsäure" lines={[]} fill="var(--fig-fill)" />

        <Box
          x={60}
          y={176}
          w={250}
          h={110}
          title="COX-1, konstitutiv"
          lines={['Magenschleimhaut, Niere, Thrombozyten', 'Prostaglandin E₂, Prostazyklin', 'Thromboxan A₂']}
          fill="var(--fig-tissue)"
        />
        <Box
          x={410}
          y={176}
          w={250}
          h={110}
          title="COX-2, induzierbar"
          lines={['Entzündungsherd, Endothel, ZNS', 'Prostaglandin E₂ im Gewebe', 'Prostazyklin im Endothel']}
          fill="var(--fig-muscle)"
        />

        <g stroke="var(--fig-line)" strokeWidth="1.6" markerEnd="url(#cox-arrow)" fill="none">
          <line x1={360} y1={60} x2={360} y2={88} />
          <line x1={330} y1={136} x2={230} y2={172} />
          <line x1={390} y1={136} x2={490} y2={172} />
          <line x1={185} y1={286} x2={185} y2={318} />
          <line x1={535} y1={286} x2={535} y2={318} />
        </g>

        <Box
          x={60}
          y={322}
          w={250}
          h={92}
          title="physiologische Aufgaben"
          lines={['Schleimhautschutz, Nierendurchblutung', 'Thrombozytenaggregation', 'Hemmung → Ulkus, Blutung, Nierenschaden']}
          fill="var(--fig-fill)"
        />
        <Box
          x={410}
          y={322}
          w={250}
          h={92}
          title="Entzündung und Schmerz"
          lines={['Sensibilisierung der Nozizeptoren', 'Fieber, Ödem, Vasodilatation', 'Hemmung → Analgesie, Antipyrese']}
          fill="var(--fig-fill)"
        />

        <g>
          <rect x={16} y={176} width={30} height={110} rx="4" fill="var(--fig-art)" opacity="0.18" />
          <text className="fig-note" transform="translate(36 231) rotate(-90)" textAnchor="middle">
            ASS, Ibuprofen
          </text>
          <rect x={674} y={176} width={30} height={110} rx="4" fill="var(--fig-art)" opacity="0.18" />
          <text className="fig-note" transform="translate(694 231) rotate(-90)" textAnchor="middle">
            Coxibe
          </text>
        </g>
        <text x={360} y={438} textAnchor="middle" className="fig-value">
          Diclofenac und Metamizol hemmen beide Isoformen
        </text>
        <text x={360} y={458} textAnchor="middle" className="fig-note">
          Paracetamol wirkt zentral, der Mechanismus ist nicht geklärt
        </text>
      </svg>
    </Figure>
  )
}
