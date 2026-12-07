import Figure, { type FigureProps } from '../../components/Figure'
import { AIR_COMPOSITION } from './models/gasfluss'

/**
 * Nach dem Daltonschen Gesetz ist der Gesamtdruck eines Gasgemischs die Summe der
 * Partialdrücke seiner Bestandteile. Jeder Partialdruck ist das Produkt aus
 * Gesamtdruck und Volumenanteil. In trockener Luft auf Meereshöhe (760 mmHg)
 * ergibt der Sauerstoffanteil von 21 % einen Partialdruck von rund 160 mmHg.
 */

const W = 720
const BAR_X = 60
const BAR_W = 600
const BAR_Y = 90
const BAR_H = 70
const TOTAL = 760

export default function DaltonPartialPressures(props: FigureProps) {
  const offsets = AIR_COMPOSITION.map((_, i) => AIR_COMPOSITION.slice(0, i).reduce((sum, g) => sum + g.anteil, 0))
  return (
    <Figure title="Daltonsches Gesetz der Partialdrücke" {...props}>
      <svg viewBox={`0 0 ${W} 260`} className="chart" role="img" aria-label="Partialdrücke der Luftbestandteile bei 760 mmHg">
        <text x={BAR_X} y={46} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          Trockene Luft auf Meereshöhe
        </text>
        <text x={BAR_X} y={66} className="fig-note" style={{ fontSize: 11 }}>
          Gesamtdruck 760 mmHg = Summe der Partialdrücke
        </text>
        {AIR_COMPOSITION.map((g, i) => {
          const x = BAR_X + (offsets[i] / 100) * BAR_W
          const w = (g.anteil / 100) * BAR_W
          const pp = Math.round((g.anteil / 100) * TOTAL)
          const labelX = x + w / 2
          return (
            <g key={g.gas}>
              <rect x={x} y={BAR_Y} width={w} height={BAR_H} fill={g.color} opacity={0.82} stroke="var(--surface)" strokeWidth={1} />
              {g.anteil >= 5 && (
                <>
                  <text
                    x={labelX}
                    y={BAR_Y + 30}
                    textAnchor="middle"
                    className="fig-value"
                    style={{ fill: 'var(--surface)', fontSize: 13 }}
                  >
                    {g.anteil} %
                  </text>
                  <text
                    x={labelX}
                    y={BAR_Y + 48}
                    textAnchor="middle"
                    className="fig-value"
                    style={{ fill: 'var(--surface)', fontSize: 11 }}
                  >
                    {pp} mmHg
                  </text>
                </>
              )}
            </g>
          )
        })}
        {AIR_COMPOSITION.map((g, i) => (
          <g key={g.gas} transform={`translate(${BAR_X + i * 220} 200)`}>
            <rect x={0} y={-10} width={12} height={12} rx={2} fill={g.color} />
            <text x={20} y={0} className="fig-value" style={{ fill: 'var(--text)', fontSize: 11 }}>
              {g.gas}
            </text>
            <text x={20} y={16} className="fig-note" style={{ fontSize: 10 }}>
              {Math.round((g.anteil / 100) * TOTAL)} mmHg
            </text>
          </g>
        ))}
      </svg>
    </Figure>
  )
}
