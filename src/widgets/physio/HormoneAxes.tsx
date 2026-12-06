import Figure, { type FigureProps } from '../../components/Figure'
import { HORMONE_AXES } from './models/endokrin'

/**
 * Die endokrinen Achsen folgen demselben Bauplan: Der Hypothalamus steuert die
 * Hypophyse, diese die periphere Drüse, und das Zielhormon hemmt beide Ebenen
 * zurück. Diese negative Rückkopplung hält den Spiegel konstant und erklärt
 * die Laborkonstellationen.
 */

const W = 700
const H = 320

const LEVELS = [
  { label: 'Hypothalamus', sub: 'Releasing-Hormon', y: 60 },
  { label: 'Hypophyse', sub: 'stimulierendes Hormon', y: 150 },
  { label: 'Zieldrüse', sub: 'peripheres Hormon', y: 240 },
]

export default function HormoneAxes(props: FigureProps) {
  return (
    <Figure title="Hormonachsen und negative Rückkopplung" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Aufbau der endokrinen Achsen mit negativer Rückkopplung">
        <text x={16} y={26} className="fig-label">
          Drei Ebenen, eine gegenläufige Rückkopplung
        </text>

        <defs>
          <marker id="axArrow" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="var(--fig-line)" />
          </marker>
          <marker id="axInhib" markerWidth="10" markerHeight="10" refX="5" refY="5" orient="auto">
            <line x1="0" y1="2" x2="0" y2="8" stroke="var(--bad)" strokeWidth="1.6" />
          </marker>
        </defs>

        {LEVELS.map((l, i) => (
          <g key={l.label}>
            <rect x={60} y={l.y - 22} width={180} height={44} rx={8} style={{ fill: 'var(--brand-soft)' }} stroke="var(--fig-line)" />
            <text x={150} y={l.y - 2} textAnchor="middle" className="fig-value">
              {l.label}
            </text>
            <text x={150} y={l.y + 14} textAnchor="middle" className="fig-note">
              {l.sub}
            </text>
            {i < LEVELS.length - 1 && (
              <line x1={150} y1={l.y + 22} x2={150} y2={LEVELS[i + 1].y - 24} stroke="var(--fig-line)" strokeWidth={1.6} markerEnd="url(#axArrow)" />
            )}
          </g>
        ))}

        {/* Rückkopplung: Zielhormon hemmt beide oberen Ebenen */}
        <path d="M242 240 q70 -40 70 -90 q0 -50 -62 -88" fill="none" stroke="var(--bad)" strokeWidth={1.6} strokeDasharray="5 4" markerEnd="url(#axArrow)" />
        <text x={300} y={148} className="fig-note" style={{ fill: 'var(--bad)' }}>
          negative
        </text>
        <text x={300} y={166} className="fig-note" style={{ fill: 'var(--bad)' }}>
          Rückkopplung
        </text>

        {/* Tabelle der Achsen rechts */}
        <g transform="translate(400 70)">
          <text x={0} y={0} className="fig-value">
            releasing → hypophysär → peripher
          </text>
          {HORMONE_AXES.map((a, i) => (
            <g key={a.achse} transform={`translate(0 ${26 + i * 40})`}>
              <text x={0} y={0} className="fig-value" style={{ fill: 'var(--brand)' }}>
                {a.achse}
              </text>
              <text x={0} y={18} className="fig-note">
                {a.releasing} → {a.pituitary} → {a.target}
              </text>
            </g>
          ))}
        </g>
      </svg>
    </Figure>
  )
}
