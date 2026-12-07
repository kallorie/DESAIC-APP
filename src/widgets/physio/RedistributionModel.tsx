import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Die Umverteilungshypothermie ist der Hauptmechanismus des frühen Kernabfalls.
 * Anästhetika heben den vasokonstriktorischen Tonus auf; warmes Kernblut fließt
 * in die kühle Peripherie, der Gesamtwärmegehalt bleibt zunächst gleich, der
 * Kern kühlt dennoch um etwa 1 °C ab.
 */

const W = 700
const H = 300

function Body({ x, label, coreColor, shellColor, note }: { x: number; label: string; coreColor: string; shellColor: string; note: string }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <text x={0} y={30} textAnchor="middle" className="fig-value" style={{ fill: 'var(--text)' }}>
        {label}
      </text>
      <ellipse cx={0} cy={150} rx={70} ry={100} fill={shellColor} opacity={0.2} stroke={shellColor} strokeWidth={1} />
      <ellipse cx={0} cy={150} rx={42} ry={66} fill={coreColor} opacity={0.32} stroke={coreColor} strokeWidth={1.4} />
      <text x={0} y={150} textAnchor="middle" className="fig-note">
        Kern
      </text>
      <text x={0} y={270} textAnchor="middle" className="fig-note">
        {note}
      </text>
    </g>
  )
}

export default function RedistributionModel(props: FigureProps) {
  return (
    <Figure title="Umverteilung von Wärme bei Narkosebeginn" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Umverteilung von Kernwärme in die Peripherie">
        <Body x={150} label="wach" coreColor="var(--fig-art)" shellColor="var(--fig-ven)" note="warmer Kern, kühle Schale" />

        {/* Pfeil Umverteilung */}
        <defs>
          <marker id="redistArrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="var(--warn)" />
          </marker>
        </defs>
        <line x1={250} y1={150} x2={420} y2={150} stroke="var(--warn)" strokeWidth={2} markerEnd="url(#redistArrow)" />
        <text x={335} y={138} textAnchor="middle" className="fig-value" style={{ fill: 'var(--warn)' }}>
          Vasodilatation
        </text>
        <text x={335} y={172} textAnchor="middle" className="fig-note">
          Wärme fließt nach außen
        </text>

        <Body x={540} label="nach Einleitung" coreColor="var(--brand)" shellColor="var(--warn)" note="Kern um ~1 °C kühler" />
      </svg>
    </Figure>
  )
}
