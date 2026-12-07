import Figure, { type FigureProps } from '../../components/Figure'
import { ANTIEMETICS } from './models/weitere'

/**
 * Die perioperativ gebräuchlichen Antiemetika mit ihrer Wirkstoffklasse, dem
 * günstigsten Applikationszeitpunkt und den wichtigsten Nebenwirkungen.
 * Dexamethason wirkt nach der Einleitung, 5-HT₃- und D₂-Antagonisten am
 * Operationsende.
 */

const W = 720
const COL = { klasse: 230, zeit: 470 }
const ROW_H = 58
const TOP = 58

export default function AntiemeticAgents(props: FigureProps) {
  return (
    <Figure title="Antiemetika im Überblick" {...props}>
      <svg viewBox={`0 0 ${W} ${TOP + ANTIEMETICS.length * ROW_H + 10}`} className="chart" role="img" aria-label="Antiemetika mit Klasse, Zeitpunkt und Nebenwirkungen">
        <text x={16} y={34} className="fig-value" style={{ fill: 'var(--text)' }}>
          Wirkstoff
        </text>
        <text x={COL.klasse} y={34} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          Klasse
        </text>
        <text x={COL.zeit} y={34} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          Zeitpunkt
        </text>
        <line x1={16} y1={44} x2={W - 16} y2={44} stroke="var(--fig-line)" strokeWidth={0.8} />
        {ANTIEMETICS.map((a, i) => {
          const y = TOP + i * ROW_H
          return (
            <g key={a.name}>
              <text x={16} y={y + 16} className="fig-value" style={{ fill: 'var(--brand)', fontSize: 12 }}>
                {a.name}
              </text>
              <text x={COL.klasse} y={y + 16} className="fig-note" style={{ fontSize: 10.5 }}>
                {a.klasse}
              </text>
              <text x={COL.zeit} y={y + 16} className="fig-note" style={{ fontSize: 10.5 }}>
                {a.zeitpunkt}
              </text>
              <text x={16} y={y + 38} className="fig-note" style={{ fontSize: 10.5, fontStyle: 'italic' }}>
                {a.hinweis}
              </text>
              <line x1={16} y1={y + 48} x2={W - 16} y2={y + 48} stroke="var(--fig-line)" strokeWidth={0.3} />
            </g>
          )
        })}
      </svg>
    </Figure>
  )
}
