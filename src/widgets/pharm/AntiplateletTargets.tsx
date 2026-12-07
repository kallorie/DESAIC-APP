import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Die Thrombozytenaggregationshemmer greifen an drei Punkten der
 * Thrombozytenaktivierung an: ASS hemmt die Cyclooxygenase-1 und damit die
 * Thromboxan-A₂-Bildung, die Thienopyridine und Ticagrelor blockieren den
 * P2Y₁₂-ADP-Rezeptor, und die GP-IIb/IIIa-Antagonisten verhindern die finale
 * Fibrinogen-vermittelte Quervernetzung.
 */

const W = 720
const H = 260

const STEPS = [
  { x: 110, title: 'COX-1', sub: 'Thromboxan A₂', drug: 'ASS (irreversibel)', accent: 'var(--bad)' },
  { x: 360, title: 'P2Y₁₂', sub: 'ADP-Rezeptor', drug: 'Clopidogrel, Ticagrelor', accent: 'var(--violet)' },
  { x: 610, title: 'GP IIb/IIIa', sub: 'Fibrinogen-Brücke', drug: 'Tirofiban', accent: 'var(--fig-ven)' },
]

export default function AntiplateletTargets(props: FigureProps) {
  return (
    <Figure title="Angriffspunkte der Thrombozytenhemmung" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Drei Angriffspunkte der Thrombozytenaggregationshemmer">
        <defs>
          <marker id="apt-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="var(--fig-line)" />
          </marker>
        </defs>
        <text x={16} y={30} className="fig-note" style={{ fontSize: 11 }}>
          Thrombozytenaktivierung → Aggregation
        </text>
        {STEPS.map((s, i) => (
          <g key={s.title}>
            <circle cx={s.x} cy={110} r={46} fill="var(--surface)" stroke={s.accent} strokeWidth={2} />
            <text x={s.x} y={104} textAnchor="middle" className="fig-value" style={{ fill: s.accent, fontSize: 13 }}>
              {s.title}
            </text>
            <text x={s.x} y={124} textAnchor="middle" className="fig-note" style={{ fontSize: 10 }}>
              {s.sub}
            </text>
            <text x={s.x} y={186} textAnchor="middle" className="fig-value" style={{ fill: 'var(--text)', fontSize: 11 }}>
              hemmt:
            </text>
            <text x={s.x} y={204} textAnchor="middle" className="fig-note" style={{ fontSize: 10.5 }}>
              {s.drug}
            </text>
            {i < STEPS.length - 1 && (
              <line x1={s.x + 46} y1={110} x2={STEPS[i + 1].x - 50} y2={110} stroke="var(--fig-line)" strokeWidth={1.4} markerEnd="url(#apt-arrow)" />
            )}
          </g>
        ))}
      </svg>
    </Figure>
  )
}
