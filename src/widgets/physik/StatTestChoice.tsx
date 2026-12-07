import Figure, { type FigureProps } from '../../components/Figure'
import { TEST_CHOICES } from './models/statistik'

/**
 * Die Wahl des statistischen Tests folgt aus dem Skalenniveau, der Verteilung,
 * der Zahl der Gruppen und der Frage, ob die Stichproben unverbunden
 * (verschiedene Patienten) oder verbunden (dieselben Patienten) sind.
 */

const W = 720
const COL = { u: 300, v: 520 }
const ROW_H = 40
const TOP = 58

export default function StatTestChoice(props: FigureProps) {
  return (
    <Figure title="Auswahl statistischer Tests" {...props}>
      <svg
        viewBox={`0 0 ${W} ${TOP + TEST_CHOICES.length * ROW_H + 10}`}
        className="chart"
        role="img"
        aria-label="Statistische Tests nach Datentyp und Stichprobenart"
      >
        <text x={16} y={34} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          Daten und Fragestellung
        </text>
        <text x={COL.u} y={34} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          unverbunden
        </text>
        <text x={COL.v} y={34} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          verbunden
        </text>
        <line x1={16} y1={44} x2={W - 16} y2={44} stroke="var(--fig-line)" strokeWidth={0.8} />
        {TEST_CHOICES.map((t, i) => {
          const y = TOP + i * ROW_H
          return (
            <g key={t.frage}>
              <text x={16} y={y + 12} className="fig-note" style={{ fontSize: 10.5 }}>
                {t.frage}
              </text>
              <text x={COL.u} y={y + 12} className="fig-value" style={{ fill: 'var(--brand)', fontSize: 10.5 }}>
                {t.unverbunden}
              </text>
              <text x={COL.v} y={y + 12} className="fig-value" style={{ fill: 'var(--violet)', fontSize: 10.5 }}>
                {t.verbunden}
              </text>
              <line x1={16} y1={y + 26} x2={W - 16} y2={y + 26} stroke="var(--fig-line)" strokeWidth={0.3} />
            </g>
          )
        })}
      </svg>
    </Figure>
  )
}
