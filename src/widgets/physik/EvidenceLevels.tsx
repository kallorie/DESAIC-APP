import Figure, { type FigureProps } from '../../components/Figure'
import { EVIDENCE_LEVELS } from './models/statistik'

/**
 * Evidenzstufen ordnen Studiendesigns nach ihrer Anfälligkeit für systematische
 * Fehler. Die Pyramide verjüngt sich nach oben: Die Zahl der Studien nimmt ab,
 * die Belastbarkeit der Aussage nimmt zu.
 */

const W = 720
const TOP = 20
const ROW_H = 42
const BASE = 300
const APEX = 60
const CX = 170

export default function EvidenceLevels(props: FigureProps) {
  const n = EVIDENCE_LEVELS.length
  const half = (i: number) => APEX / 2 + ((BASE - APEX) / 2) * (i / n)
  return (
    <Figure title="Evidenzstufen" {...props}>
      <svg
        viewBox={`0 0 ${W} ${TOP + n * ROW_H + 40}`}
        className="chart"
        role="img"
        aria-label="Evidenzpyramide von Metaanalyse bis Expertenmeinung"
      >
        {EVIDENCE_LEVELS.map((e, i) => {
          const y0 = TOP + i * ROW_H
          const y1 = y0 + ROW_H - 4
          const a = half(i)
          const b = half(i + 1)
          const strong = i < 2
          return (
            <g key={e.level}>
              <polygon
                points={`${CX - a},${y0} ${CX + a},${y0} ${CX + b},${y1} ${CX - b},${y1}`}
                fill={strong ? 'var(--brand-soft)' : 'var(--fig-fill)'}
                stroke={strong ? 'var(--brand)' : 'var(--fig-line)'}
                strokeWidth={1}
              />
              <text
                x={CX}
                y={y0 + ROW_H / 2 + 3}
                textAnchor="middle"
                className="fig-value"
                style={{ fill: strong ? 'var(--brand)' : 'var(--text)', fontSize: 13 }}
              >
                {e.level}
              </text>
              <line
                x1={CX + b + 6}
                y1={y0 + ROW_H / 2}
                x2={340}
                y2={y0 + ROW_H / 2}
                stroke="var(--fig-line)"
                strokeWidth={0.4}
                strokeDasharray="2 3"
              />
              <text x={350} y={y0 + ROW_H / 2 + 4} className="fig-note" style={{ fontSize: 11 }}>
                {e.text}
              </text>
            </g>
          )
        })}
        <text x={16} y={TOP + n * ROW_H + 24} className="fig-note" style={{ fontSize: 10.5, fontStyle: 'italic' }}>
          oben: geringstes Biasrisiko · unten: höchstes Biasrisiko; die Qualität der Einzelstudie kann die Stufe auf- oder abwerten (GRADE)
        </text>
      </svg>
    </Figure>
  )
}
