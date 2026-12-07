import Figure, { type FigureProps } from '../../components/Figure'
import { scales, type Frame } from '../physio/lib/scale'

/**
 * Der Differenzverstärker des EKG-Monitors verstärkt die Spannungsdifferenz
 * zwischen zwei Elektroden. Netzbrummen erreicht beide Eingänge nahezu
 * gleich (Gleichtaktsignal) und wird durch die Differenzbildung unterdrückt;
 * das EKG unterscheidet sich zwischen den Eingängen und bleibt erhalten.
 */

const W = 720
const ROW = 80
const f: Frame = { w: 420, h: ROW, pad: { l: 0, r: 0, t: 8, b: 8 }, x: [0, 1.2], y: [-1.6, 1.6] }
const { sx, sy } = scales(f)

function ecg(t: number) {
  const x = t % 0.8
  const g = (c: number, w: number, a: number) => a * Math.exp(-(((x - c) / w) ** 2))
  return g(0.1, 0.03, 0.15) + g(0.25, 0.012, 1.0) - g(0.23, 0.01, 0.15) - g(0.27, 0.01, 0.25) + g(0.45, 0.05, 0.3)
}
const hum = (t: number) => 0.9 * Math.sin(2 * Math.PI * 50 * t * 0.2)

function trace(fn: (t: number) => number) {
  return Array.from({ length: 401 }, (_, i) => {
    const t = (i / 400) * 1.2
    return `${i ? 'L' : 'M'}${sx(t).toFixed(1)},${sy(fn(t)).toFixed(1)}`
  }).join('')
}

const ROWS = [
  { label: 'Eingang A', sub: 'EKG + Brummen', fn: (t: number) => ecg(t) * 0.5 + hum(t), color: 'var(--fig-line)' },
  { label: 'Eingang B', sub: 'Brummen (gleich)', fn: (t: number) => -ecg(t) * 0.5 + hum(t), color: 'var(--fig-line)' },
  { label: 'A − B', sub: 'Brummen ausgelöscht', fn: (t: number) => ecg(t), color: 'var(--brand)' },
]

export default function CommonModeRejection(props: FigureProps) {
  return (
    <Figure title="Differenzverstärker und Gleichtaktunterdrückung" {...props}>
      <svg
        viewBox={`0 0 ${W} ${ROWS.length * ROW + 40}`}
        className="chart"
        role="img"
        aria-label="Zwei Eingänge mit gleichem Brummen und das Differenzsignal"
      >
        {ROWS.map((r, i) => (
          <g key={r.label} transform={`translate(0 ${10 + i * ROW})`}>
            <text
              x={16}
              y={34}
              className="fig-value"
              style={{ fill: r.color === 'var(--brand)' ? 'var(--brand)' : 'var(--text)', fontSize: 11.5 }}
            >
              {r.label}
            </text>
            <text x={16} y={52} className="fig-note" style={{ fontSize: 10 }}>
              {r.sub}
            </text>
            <g transform="translate(160 0)">
              <path d={trace(r.fn)} fill="none" stroke={r.color} strokeWidth={r.color === 'var(--brand)' ? 2 : 1.3} />
            </g>
          </g>
        ))}
        <text x={600} y={ROWS.length * ROW + 30} textAnchor="end" className="fig-note" style={{ fontSize: 10, fontStyle: 'italic' }}>
          Brummfrequenz zur Darstellung verlangsamt
        </text>
      </svg>
    </Figure>
  )
}
