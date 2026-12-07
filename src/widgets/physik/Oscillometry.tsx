import Figure, { type FigureProps } from '../../components/Figure'
import { Axes } from '../physio/lib/chart'
import { de, scales, type Frame } from '../physio/lib/scale'
import { oscillationAmplitude } from './models/monitoring'

/**
 * Oszillometrische Blutdruckmessung: Während die Manschette langsam entlüftet
 * wird, registriert der Sensor die pulssynchronen Druckschwankungen. Ihr
 * Maximum markiert den arteriellen Mitteldruck; systolischer und diastolischer
 * Druck werden mit herstellerspezifischen Algorithmen daraus abgeleitet.
 */

const MAP = 93
const SYS = 125
const DIA = 77
const f: Frame = { w: 640, h: 290, pad: { l: 50, r: 16, t: 20, b: 46 }, x: [0, 30], y: [0, 180] }
const { sx, sy } = scales(f)

const cuff = (t: number) => 170 - t * 5
const OSC_SCALE = 14

const d = Array.from({ length: 601 }, (_, i) => {
  const t = (i / 600) * 30
  const p = cuff(t)
  const osc = OSC_SCALE * oscillationAmplitude(p, MAP) * Math.max(0, Math.sin(2 * Math.PI * 1.2 * t)) ** 3
  return `${i ? 'L' : 'M'}${sx(t).toFixed(1)},${sy(p + osc).toFixed(1)}`
}).join('')

const marks = [
  { p: SYS, label: 'systolisch', color: 'var(--fig-art)' },
  { p: MAP, label: 'MAP = Maximum', color: 'var(--brand)' },
  { p: DIA, label: 'diastolisch', color: 'var(--fig-ven)' },
]

export default function Oscillometry(props: FigureProps) {
  return (
    <Figure title="Oszillometrische Blutdruckmessung" {...props}>
      <svg
        viewBox="0 0 720 290"
        className="chart"
        role="img"
        aria-label="Manschettendruck mit Oszillationen; Maximum beim arteriellen Mitteldruck"
      >
        <Axes
          f={f}
          xTicks={[0, 10, 20, 30]}
          yTicks={[0, 60, 120, 180]}
          xLabel="Zeit [s]"
          yLabel="Manschettendruck [mmHg]"
          xFormat={(x) => de(x, 0)}
          yFormat={(y) => de(y, 0)}
        >
          <path d={d} fill="none" stroke="var(--fig-line)" strokeWidth={1.3} />
          {marks.map((m) => {
            const t = (170 - m.p) / 5
            return (
              <g key={m.label}>
                <line x1={sx(t)} y1={sy(0)} x2={sx(t)} y2={sy(m.p)} stroke={m.color} strokeWidth={1} strokeDasharray="3 3" />
                <circle cx={sx(t)} cy={sy(m.p)} r={4} fill={m.color} />
                <text x={sx(t) + 6} y={sy(m.p) - 22} className="fig-value" style={{ fill: m.color, fontSize: 10.5 }}>
                  {m.label} {m.p}
                </text>
              </g>
            )
          })}
        </Axes>
      </svg>
    </Figure>
  )
}
