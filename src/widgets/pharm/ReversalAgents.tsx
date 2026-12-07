import Figure, { type FigureProps } from '../../components/Figure'
import { REVERSAL_AGENTS } from './models/gerinnung'

/**
 * Für die meisten Antikoagulanzien steht ein spezifisches oder unspezifisches
 * Antidot zur Verfügung: Protamin für Heparin, Vitamin K und PPSB für
 * Vitamin-K-Antagonisten, Idarucizumab für Dabigatran und Andexanet alfa oder
 * PPSB für die direkten Faktor-Xa-Hemmer.
 */

const W = 720
const COL = { antidot: 300 }
const ROW_H = 58
const TOP = 58

export default function ReversalAgents(props: FigureProps) {
  return (
    <Figure title="Antagonisierung und Antidote" {...props}>
      <svg viewBox={`0 0 ${W} ${TOP + REVERSAL_AGENTS.length * ROW_H + 10}`} className="chart" role="img" aria-label="Antidote der Antikoagulanzien">
        <text x={16} y={34} className="fig-value" style={{ fill: 'var(--text)' }}>
          Wirkstoff
        </text>
        <text x={COL.antidot} y={34} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          Antidot
        </text>
        <line x1={16} y1={44} x2={W - 16} y2={44} stroke="var(--fig-line)" strokeWidth={0.8} />
        {REVERSAL_AGENTS.map((r, i) => {
          const y = TOP + i * ROW_H
          return (
            <g key={r.wirkstoff}>
              <text x={16} y={y + 16} className="fig-value" style={{ fill: 'var(--brand)', fontSize: 12 }}>
                {r.wirkstoff}
              </text>
              <text x={COL.antidot} y={y + 16} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
                {r.antidot}
              </text>
              <text x={16} y={y + 38} className="fig-note" style={{ fontSize: 10.5 }}>
                {r.hinweis}
              </text>
              <line x1={16} y1={y + 48} x2={W - 16} y2={y + 48} stroke="var(--fig-line)" strokeWidth={0.3} />
            </g>
          )
        })}
      </svg>
    </Figure>
  )
}
