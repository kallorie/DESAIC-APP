import Figure, { type FigureProps } from '../../components/Figure'
import { Axes } from '../physio/lib/chart'
import { de, scales, type Frame } from '../physio/lib/scale'
import { flushResponse, overshootRatio } from './models/monitoring'

/**
 * Der Schnellspültest (fast flush test) prüft das Messsystem: Nach Loslassen
 * des Spülventils fällt der Druck ab und schwingt nach. Aus dem Abstand der
 * Nachschwinger folgt die Eigenfrequenz, aus ihrem Amplitudenverhältnis die
 * Dämpfung.
 */

const FN = 15
const T_MAX = 0.3
const CASES = [
  { zeta: 0.15, label: 'unterdämpft (ζ 0,15)', color: 'var(--bad)' },
  { zeta: 0.6, label: 'optimal (ζ 0,6)', color: 'var(--brand)' },
  { zeta: 1.5, label: 'überdämpft (ζ 1,5)', color: 'var(--violet)' },
]

const f: Frame = { w: 470, h: 270, pad: { l: 50, r: 16, t: 20, b: 46 }, x: [-0.05, T_MAX], y: [-1, 1.5] }
const { sx, sy } = scales(f)

function path(zeta: number) {
  const pre = `M${sx(-0.05)},${sy(1)}L${sx(0)},${sy(1)}`
  const pts = Array.from({ length: 151 }, (_, i) => {
    const t = (i / 150) * T_MAX
    return `L${sx(t).toFixed(1)},${sy(flushResponse(t, FN, zeta)).toFixed(1)}`
  })
  return pre + pts.join('')
}

export default function FlushTest(props: FigureProps) {
  return (
    <Figure title="Schnellspültest" {...props}>
      <svg viewBox="0 0 720 270" className="chart" role="img" aria-label="Sprungantworten bei Unter-, optimaler und Überdämpfung">
        <Axes
          f={f}
          xTicks={[0, 0.1, 0.2, 0.3]}
          yTicks={[-1, 0, 1]}
          xLabel="Zeit nach Loslassen [s]"
          yLabel="Druck (relativ)"
          xFormat={(x) => de(x, 1)}
          yFormat={(y) => de(y, 0)}
        >
          {CASES.map((c) => (
            <path key={c.zeta} d={path(c.zeta)} fill="none" stroke={c.color} strokeWidth={2} />
          ))}
        </Axes>
        <g transform="translate(508 50)">
          {CASES.map((c, i) => (
            <g key={c.zeta} transform={`translate(0 ${i * 50})`}>
              <rect x={0} y={-10} width={12} height={12} rx={2} fill={c.color} />
              <text x={20} y={0} className="fig-value" style={{ fill: 'var(--text)', fontSize: 11 }}>
                {c.label}
              </text>
              <text x={20} y={18} className="fig-note" style={{ fontSize: 10 }}>
                {c.zeta < 1 ? `Nachschwinger-Verhältnis ${de(overshootRatio(c.zeta), 2)}` : 'kein Nachschwingen'}
              </text>
            </g>
          ))}
          <text x={0} y={166} className="fig-note" style={{ fontSize: 10.5, fontStyle: 'italic' }}>
            Eigenfrequenz =
          </text>
          <text x={0} y={182} className="fig-note" style={{ fontSize: 10.5, fontStyle: 'italic' }}>
            1 / Abstand der Nachschwinger
          </text>
        </g>
      </svg>
    </Figure>
  )
}
