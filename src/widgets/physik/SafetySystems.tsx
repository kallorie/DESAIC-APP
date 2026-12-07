import Figure, { type FigureProps } from '../../components/Figure'
import { SAFETY } from './models/narkosegeraet'

/**
 * Die Sicherheitseinrichtungen des Narkosegeräts richten sich jeweils gegen ein
 * bestimmtes Versagen: Verwechslung, Sauerstoffmangel, hypoxisches Gemisch,
 * Fehldosierung von Volatilen und Barotrauma.
 */

const W = 720
const COL = 380
const ROW_H = 44
const TOP = 58

export default function SafetySystems(props: FigureProps) {
  return (
    <Figure title="Sicherheitseinrichtungen am Narkosegerät" {...props}>
      <svg
        viewBox={`0 0 ${W} ${TOP + SAFETY.length * ROW_H + 10}`}
        className="chart"
        role="img"
        aria-label="Sicherheitseinrichtungen und wovor sie schützen"
      >
        <text x={16} y={34} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          Einrichtung
        </text>
        <text x={COL} y={34} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          schützt vor
        </text>
        <line x1={16} y1={44} x2={W - 16} y2={44} stroke="var(--fig-line)" strokeWidth={0.8} />
        {SAFETY.map((s, i) => {
          const y = TOP + i * ROW_H
          return (
            <g key={s.name}>
              <text x={16} y={y + 12} className="fig-value" style={{ fill: 'var(--brand)', fontSize: 11 }}>
                {s.name}
              </text>
              <text x={COL} y={y + 12} className="fig-value" style={{ fill: 'var(--bad)', fontSize: 11 }}>
                {s.schutz}
              </text>
              <text x={16} y={y + 28} className="fig-note" style={{ fontSize: 10.5, fontStyle: 'italic' }}>
                {s.prinzip}
              </text>
              <line x1={16} y1={y + 37} x2={W - 16} y2={y + 37} stroke="var(--fig-line)" strokeWidth={0.3} />
            </g>
          )
        })}
      </svg>
    </Figure>
  )
}
