import Figure, { type FigureProps } from '../../components/Figure'
import { GAS_LAWS } from './models/gasfluss'

/**
 * Die Gasgesetze verbinden Druck, Volumen, Temperatur und Stoffmenge eines
 * idealen Gases. Jedes der einfachen Gesetze hält eine Größe konstant; die
 * allgemeine Gasgleichung fasst sie zusammen.
 */

const W = 720
const COL = { konst: 230, bez: 400 }
const ROW_H = 54
const TOP = 58

export default function GasLaws(props: FigureProps) {
  return (
    <Figure title="Die Gasgesetze" {...props}>
      <svg viewBox={`0 0 ${W} ${TOP + GAS_LAWS.length * ROW_H + 10}`} className="chart" role="img" aria-label="Übersicht der Gasgesetze">
        <text x={16} y={34} className="fig-value" style={{ fill: 'var(--text)' }}>
          Gesetz
        </text>
        <text x={COL.konst} y={34} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          konstant
        </text>
        <text x={COL.bez} y={34} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          Beziehung
        </text>
        <line x1={16} y1={44} x2={W - 16} y2={44} stroke="var(--fig-line)" strokeWidth={0.8} />
        {GAS_LAWS.map((g, i) => {
          const y = TOP + i * ROW_H
          return (
            <g key={g.name}>
              <text x={16} y={y + 16} className="fig-value" style={{ fill: 'var(--brand)', fontSize: 11.5 }}>
                {g.name}
              </text>
              <text x={COL.konst} y={y + 16} className="fig-note" style={{ fontSize: 10.5 }}>
                {g.konstant}
              </text>
              <text x={COL.bez} y={y + 16} className="fig-value" style={{ fill: 'var(--text)', fontSize: 11.5 }}>
                {g.beziehung}
              </text>
              <text x={16} y={y + 36} className="fig-note" style={{ fontSize: 10.5, fontStyle: 'italic' }}>
                {g.aussage}
              </text>
              <line x1={16} y1={y + 46} x2={W - 16} y2={y + 46} stroke="var(--fig-line)" strokeWidth={0.3} />
            </g>
          )
        })}
      </svg>
    </Figure>
  )
}
