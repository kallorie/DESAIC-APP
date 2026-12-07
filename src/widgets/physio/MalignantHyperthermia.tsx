import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Die maligne Hyperthermie beruht auf einem Defekt des Ryanodinrezeptors
 * (RyR1). Triggersubstanzen lösen eine unkontrollierte Kalziumfreisetzung aus
 * dem sarkoplasmatischen Retikulum aus; die Dauerkontraktion erzeugt einen
 * Hypermetabolismus mit CO₂-Anstieg, Wärme und Rhabdomyolyse.
 */

const W = 700
const H = 340

function Node({ y, title, sub, color }: { y: number; title: string; sub: string; color: string }) {
  return (
    <g transform={`translate(${W / 2} ${y})`}>
      <rect x={-200} y={-22} width={400} height={44} rx={8} fill={color} opacity={0.14} stroke={color} strokeWidth={1.2} />
      <text x={0} y={-2} textAnchor="middle" className="fig-value" style={{ fill: color }}>
        {title}
      </text>
      <text x={0} y={15} textAnchor="middle" className="fig-note">
        {sub}
      </text>
    </g>
  )
}

export default function MalignantHyperthermia(props: FigureProps) {
  const ys = [38, 108, 178, 248]
  return (
    <Figure title="Pathophysiologie der malignen Hyperthermie" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Kaskade der malignen Hyperthermie">
        <defs>
          <marker id="mhArrow" markerWidth="9" markerHeight="9" refX="4" refY="7" orient="auto">
            <path d="M1,0 L7,0 L4,7 Z" fill="var(--fig-line)" />
          </marker>
        </defs>
        {ys.slice(0, -1).map((y) => (
          <line key={y} x1={W / 2} y1={y + 24} x2={W / 2} y2={y + 44} stroke="var(--fig-line)" strokeWidth={1.4} markerEnd="url(#mhArrow)" />
        ))}
        <Node y={ys[0]} title="Trigger: volatile Anästhetika, Succinylcholin" sub="bei genetischer Veranlagung (RyR1-Mutation)" color="var(--warn)" />
        <Node y={ys[1]} title="unkontrollierte Ca²⁺-Freisetzung" sub="RyR1 bleibt offen, Ca²⁺ strömt aus dem SR" color="var(--fig-art)" />
        <Node y={ys[2]} title="Dauerkontraktion und ATP-Verbrauch" sub="Muskelrigidität, massive Wärme- und CO₂-Bildung" color="var(--fig-art)" />
        <Node y={ys[3]} title="Hypermetabolismus und Rhabdomyolyse" sub="etCO₂ ↑, Hyperthermie, Hyperkaliämie, Myoglobinurie" color="var(--bad)" />
        <text x={16} y={H - 14} className="fig-note">
          Kausale Therapie ist Dantrolen, das die Ca²⁺-Freisetzung am RyR1 hemmt; dazu Trigger stoppen und aktiv kühlen.
        </text>
      </svg>
    </Figure>
  )
}
