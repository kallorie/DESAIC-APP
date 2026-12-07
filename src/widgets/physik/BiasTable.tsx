import Figure, { type FigureProps } from '../../components/Figure'
import { BIAS_TYPES } from './models/statistik'

/**
 * Systematische Fehler (Bias) verzerren das Ergebnis in eine Richtung und
 * lassen sich, anders als der Zufallsfehler, nicht durch eine größere
 * Fallzahl beseitigen, sondern nur durch das Studiendesign.
 */

const W = 720
const COL = { b: 150, g: 470 }
const ROW_H = 40
const TOP = 58

export default function BiasTable(props: FigureProps) {
  return (
    <Figure title="Bias und Gegenmaßnahmen" {...props}>
      <svg
        viewBox={`0 0 ${W} ${TOP + BIAS_TYPES.length * ROW_H + 10}`}
        className="chart"
        role="img"
        aria-label="Biasformen mit Beschreibung und Gegenmaßnahme"
      >
        <text x={16} y={34} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          Bias
        </text>
        <text x={COL.b} y={34} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          Mechanismus
        </text>
        <text x={COL.g} y={34} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          Gegenmaßnahme
        </text>
        <line x1={16} y1={44} x2={W - 16} y2={44} stroke="var(--fig-line)" strokeWidth={0.8} />
        {BIAS_TYPES.map((t, i) => {
          const y = TOP + i * ROW_H
          return (
            <g key={t.name}>
              <text x={16} y={y + 12} className="fig-value" style={{ fill: 'var(--bad)', fontSize: 11 }}>
                {t.name}
              </text>
              <text x={COL.b} y={y + 12} className="fig-note" style={{ fontSize: 10.5 }}>
                {t.beschreibung}
              </text>
              <text x={COL.g} y={y + 12} className="fig-value" style={{ fill: 'var(--brand)', fontSize: 10.5 }}>
                {t.gegenmittel}
              </text>
              <line x1={16} y1={y + 26} x2={W - 16} y2={y + 26} stroke="var(--fig-line)" strokeWidth={0.3} />
            </g>
          )
        })}
      </svg>
    </Figure>
  )
}
