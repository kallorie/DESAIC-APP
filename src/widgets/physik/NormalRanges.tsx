import Figure, { type FigureProps } from '../../components/Figure'
import { Axes } from '../physio/lib/chart'
import { scales, type Frame } from '../physio/lib/scale'
import { normalPdf } from './models/statistik'

/**
 * Die Normalverteilung ist durch Mittelwert und Standardabweichung vollständig
 * beschrieben: Innerhalb von ±1 SD liegen etwa 68 %, innerhalb von ±1,96 SD
 * 95 % und innerhalb von ±3 SD 99,7 % der Werte.
 */

const f: Frame = { w: 680, h: 280, pad: { l: 30, r: 30, t: 30, b: 46 }, x: [-4, 4], y: [0, 0.45] }
const { sx, sy } = scales(f)

function band(a: number, b: number) {
  const pts = Array.from({ length: 81 }, (_, i) => {
    const x = a + ((b - a) * i) / 80
    return `L${sx(x).toFixed(1)},${sy(normalPdf(x)).toFixed(1)}`
  })
  return `M${sx(a)},${sy(0)}${pts.join('')}L${sx(b)},${sy(0)}Z`
}

const curve = Array.from({ length: 161 }, (_, i) => {
  const x = -4 + i * 0.05
  return `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(normalPdf(x)).toFixed(1)}`
}).join('')

const BANDS = [
  { k: 3, label: '99,7 %', y: 0.035, op: 0.25 },
  { k: 1.96, label: '95 %', y: 0.11, op: 0.4 },
  { k: 1, label: '68 %', y: 0.2, op: 0.6 },
]

export default function NormalRanges(props: FigureProps) {
  return (
    <Figure title="Normalverteilung und Standardabweichung" {...props}>
      <svg
        viewBox="0 0 720 280"
        className="chart"
        role="img"
        aria-label="Normalverteilung mit 68, 95 und 99,7 Prozent der Werte innerhalb von 1, 1,96 und 3 Standardabweichungen"
      >
        <Axes
          f={f}
          xTicks={[-3, -2, -1, 0, 1, 2, 3]}
          yTicks={[0]}
          xLabel="Abstand vom Mittelwert [SD]"
          yLabel=""
          xFormat={(x) => (x === 0 ? 'μ' : `${x > 0 ? '+' : '−'}${Math.abs(x)}`)}
          yFormat={() => ''}
        >
          {BANDS.map((b) => (
            <path key={b.k} d={band(-b.k, b.k)} fill="var(--brand)" opacity={b.op} />
          ))}
          <path d={curve} fill="none" stroke="var(--fig-line)" strokeWidth={1.8} />
          {BANDS.map((b) => (
            <g key={b.label}>
              <line x1={sx(-b.k)} y1={sy(b.y)} x2={sx(b.k)} y2={sy(b.y)} stroke="var(--text)" strokeWidth={0.8} />
              <rect x={sx(0) - 26} y={sy(b.y) - 9} width={52} height={16} rx={3} fill="var(--surface)" />
              <text x={sx(0)} y={sy(b.y) + 4} textAnchor="middle" className="fig-value" style={{ fill: 'var(--text)', fontSize: 11 }}>
                {b.label}
              </text>
            </g>
          ))}
        </Axes>
      </svg>
    </Figure>
  )
}
