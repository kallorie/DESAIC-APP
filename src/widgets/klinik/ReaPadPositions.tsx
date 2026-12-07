import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Elektrodenpositionen zur Defibrillation: Standard ist die anterolaterale
 * Lage, bei refraktärem Kammerflimmern der Wechsel auf die anteroposteriore
 * Lage (Vektorwechsel). Schematische Ansicht von vorn und hinten.
 */

const W = 720

function Torso({ x, label, back }: { x: number; label: string; back?: boolean }) {
  return (
    <g>
      <path
        d={`M${x + 60},40 Q${x + 110},28 ${x + 160},40 L${x + 200},60 Q${x + 214},70 ${x + 212},96 L${x + 200},250 Q${x + 110},266 ${x + 20},250 L${x + 8},96 Q${x + 6},70 ${x + 20},60 Z`}
        fill="var(--fig-fill)"
        stroke="var(--fig-line)"
        strokeWidth={1.2}
      />
      <ellipse cx={x + 110} cy={22} rx={26} ry={18} fill="var(--fig-fill)" stroke="var(--fig-line)" strokeWidth={1.2} />
      {!back && <path d={`M${x + 110},60 V170`} stroke="var(--fig-line)" strokeWidth={0.8} strokeDasharray="3 3" />}
      {back && <path d={`M${x + 110},50 V250`} stroke="var(--fig-line)" strokeWidth={0.8} strokeDasharray="3 3" />}
      <text x={x + 110} y={284} textAnchor="middle" className="fig-note" style={{ fontSize: 11 }}>
        {label}
      </text>
    </g>
  )
}

function Pad({ x, y, w = 40, h = 54, rot = 0, n }: { x: number; y: number; w?: number; h?: number; rot?: number; n: string }) {
  return (
    <g transform={`rotate(${rot} ${x} ${y})`}>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={6} fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth={1.6} />
      <text x={x} y={y + 4} textAnchor="middle" className="fig-value" style={{ fill: 'var(--warn)', fontSize: 11 }}>
        {n}
      </text>
    </g>
  )
}

export default function ReaPadPositions(props: FigureProps) {
  return (
    <Figure title="Elektrodenposition bei der Defibrillation" {...props}>
      <svg viewBox={`0 0 ${W} 364`} className="chart" role="img" aria-label="Anterolaterale und anteroposteriore Elektrodenposition">
        <text x={16} y={16} className="fig-label">
          anterolateral (Standard)
        </text>
        <text x={290} y={16} className="fig-label">
          anteroposterior (Vektorwechsel)
        </text>
        <g transform="translate(0 34)">
          <Torso x={20} label="von vorn" />
          <Pad x={80} y={84} n="1" />
          <Pad x={196} y={150} rot={-10} n="2" />

          <Torso x={270} label="von vorn" />
          <Pad x={400} y={120} n="1" />
          <Torso x={490} label="von hinten" back />
          <Pad x={572} y={124} w={44} h={60} n="2" />
        </g>

        <text x={16} y={342} className="fig-note" style={{ fontSize: 10.5 }}>
          1: rechts unter der Klavikula bzw. links präkordial · 2: links mittlere Axillarlinie unterhalb der Achsel (V6) bzw. links
          paravertebral
        </text>
        <text x={16} y={358} className="fig-note" style={{ fontSize: 10.5 }}>
          Abstand zu implantierten Geräten über 8 cm; in der Ansicht von hinten liegt die linke Körperseite links im Bild
        </text>
      </svg>
    </Figure>
  )
}
