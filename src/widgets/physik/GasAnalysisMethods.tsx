import Figure, { type FigureProps } from '../../components/Figure'
import { GAS_METHODS } from './models/monitoring'

/**
 * Messprinzipien der Atemgasanalyse: Infrarotabsorption für CO₂, Lachgas und
 * Volatile, paramagnetische Messung und Brennstoffzelle für Sauerstoff sowie
 * Massenspektrometrie und Raman-Streuung als universelle Verfahren.
 */

const W = 720
const COL = 300
const ROW_H = 50
const TOP = 58

export default function GasAnalysisMethods(props: FigureProps) {
  return (
    <Figure title="Messprinzipien der Gasanalyse" {...props}>
      <svg
        viewBox={`0 0 ${W} ${TOP + GAS_METHODS.length * ROW_H + 10}`}
        className="chart"
        role="img"
        aria-label="Verfahren der Atemgasanalyse mit gemessenen Gasen und Prinzip"
      >
        <text x={16} y={34} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          Verfahren
        </text>
        <text x={COL} y={34} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          gemessene Gase
        </text>
        <line x1={16} y1={44} x2={W - 16} y2={44} stroke="var(--fig-line)" strokeWidth={0.8} />
        {GAS_METHODS.map((m, i) => {
          const y = TOP + i * ROW_H
          return (
            <g key={m.methode}>
              <text x={16} y={y + 14} className="fig-value" style={{ fill: 'var(--brand)', fontSize: 11.5 }}>
                {m.methode}
              </text>
              <text x={COL} y={y + 14} className="fig-value" style={{ fill: 'var(--text)', fontSize: 11 }}>
                {m.gase}
              </text>
              <text x={16} y={y + 32} className="fig-note" style={{ fontSize: 10.5, fontStyle: 'italic' }}>
                {m.prinzip}
              </text>
              <line x1={16} y1={y + 42} x2={W - 16} y2={y + 42} stroke="var(--fig-line)" strokeWidth={0.3} />
            </g>
          )
        })}
      </svg>
    </Figure>
  )
}
