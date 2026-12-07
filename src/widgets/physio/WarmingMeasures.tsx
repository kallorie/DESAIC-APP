import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Die Wärmeerhaltung folgt einer Stufenfolge: passive Maßnahmen begrenzen den
 * Verlust, aktive führen Wärme zu. Entscheidend ist das Vorwärmen vor der
 * Einleitung, weil es die Umverteilung abschwächt, die sich sonst nicht
 * verhindern lässt.
 */

const W = 700

const PASSIVE = ['warmer Operationssaal (≥ 21 °C)', 'Abdeckung von Haut und Kopf', 'isolierende Decken', 'Atemgasbefeuchtung']
const ACTIVE = ['Konvektionswärmer (forced air)', 'Wärmematten und -decken', 'angewärmte Infusionen und Spüllösungen', 'Vorwärmen vor Einleitung (prewarming)']

function Column({ x, title, color, items }: { x: number; title: string; color: string; items: string[] }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <text x={0} y={34} className="fig-value" style={{ fill: color, fontSize: 14 }}>
        {title}
      </text>
      {items.map((it, i) => (
        <g key={it}>
          <circle cx={6} cy={60 + i * 40} r={3.5} fill={color} />
          <text x={20} y={64 + i * 40} className="fig-note" style={{ fontSize: 12 }}>
            {it}
          </text>
        </g>
      ))}
    </g>
  )
}

export default function WarmingMeasures(props: FigureProps) {
  return (
    <Figure title="Maßnahmen zur Wärmeerhaltung und aktiven Erwärmung" {...props}>
      <svg viewBox={`0 0 ${W} 250`} className="chart" role="img" aria-label="Passive und aktive Wärmemaßnahmen">
        <Column x={24} title="passiv: Verlust begrenzen" color="var(--brand)" items={PASSIVE} />
        <line x1={350} y1={24} x2={350} y2={220} stroke="var(--fig-line)" strokeWidth={0.6} />
        <Column x={376} title="aktiv: Wärme zuführen" color="var(--fig-art)" items={ACTIVE} />
        <text x={24} y={240} className="fig-note">
          Prewarming der Peripherie für 10 bis 20 min vor Einleitung mildert als einzige Maßnahme die Umverteilung.
        </text>
      </svg>
    </Figure>
  )
}
