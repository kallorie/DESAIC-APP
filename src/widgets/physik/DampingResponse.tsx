import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { Axes } from '../physio/lib/chart'
import { de, scales, type Frame } from '../physio/lib/scale'
import { arterialPressure } from './models/monitoring'

/**
 * Das Katheter-Schlauch-Wandler-System schwingt wie ein Feder-Masse-System mit
 * Eigenfrequenz und Dämpfung. Liegen Oberschwingungen der Druckkurve nahe der
 * Eigenfrequenz, werden sie bei geringer Dämpfung überhöht (systolischer
 * Overshoot); bei Überdämpfung wird die Kurve geglättet. Der Mitteldruck bleibt
 * in beiden Fällen nahezu unverändert.
 */

const HR = 90
const MEAN = 90
const T_MAX = 1.4
const f: Frame = { w: 470, h: 280, pad: { l: 50, r: 16, t: 20, b: 46 }, x: [0, T_MAX], y: [40, 180] }
const { sx, sy } = scales(f)

function curve(sys?: { fn: number; zeta: number }) {
  const pts = Array.from({ length: 281 }, (_, i) => {
    const t = (i / 280) * T_MAX
    return [t, arterialPressure(t, HR, MEAN, sys)] as const
  })
  const d = pts.map(([t, p], i) => `${i ? 'L' : 'M'}${sx(t).toFixed(1)},${sy(Math.max(40, Math.min(180, p))).toFixed(1)}`).join('')
  const vals = pts.map((p) => p[1])
  return { d, sys: Math.max(...vals), dia: Math.min(...vals) }
}

const truth = curve()

export default function DampingResponse(props: FigureProps) {
  const [fn, setFn] = useState(8)
  const [zeta, setZeta] = useState(0.2)
  const shown = curve({ fn, zeta })
  const state = zeta < 0.4 ? 'unterdämpft' : zeta > 0.8 ? 'überdämpft' : 'optimal gedämpft'
  const stateColor = state === 'optimal gedämpft' ? 'var(--brand)' : 'var(--bad)'

  return (
    <Figure title="Resonanz und Dämpfung der invasiven Druckmessung" interactive {...props}>
      <svg
        viewBox="0 0 720 280"
        className="chart"
        role="img"
        aria-label={`Angezeigt ${de(shown.sys, 0)}/${de(shown.dia, 0)}, wahr ${de(truth.sys, 0)}/${de(truth.dia, 0)} mmHg`}
      >
        <Axes
          f={f}
          xTicks={[0, 0.5, 1]}
          yTicks={[40, 80, 120, 160]}
          xLabel="Zeit [s]"
          yLabel="Druck [mmHg]"
          xFormat={(x) => de(x, 1)}
          yFormat={(y) => de(y, 0)}
        >
          <path d={truth.d} fill="none" stroke="var(--fig-line)" strokeWidth={1.4} strokeDasharray="4 3" />
          <path d={shown.d} fill="none" stroke="var(--fig-art)" strokeWidth={2.2} />
        </Axes>

        <g transform="translate(508 50)">
          <text x={0} y={0} className="fig-value" style={{ fill: stateColor, fontSize: 13 }}>
            {state}
          </text>
          <text x={0} y={34} className="fig-note">
            angezeigt
          </text>
          <text x={0} y={58} className="fig-value" style={{ fontSize: 20, fill: 'var(--fig-art)' }}>
            {de(shown.sys, 0)}/{de(shown.dia, 0)}
          </text>
          <text x={0} y={90} className="fig-note">
            wahr (gestrichelt)
          </text>
          <text x={0} y={114} className="fig-value" style={{ fontSize: 16, fill: 'var(--text)' }}>
            {de(truth.sys, 0)}/{de(truth.dia, 0)}
          </text>
          <text x={0} y={146} className="fig-note" style={{ fontSize: 10.5 }}>
            Mitteldruck bleibt ≈ {MEAN} mmHg
          </text>
        </g>
      </svg>

      <div className="controls">
        <Slider label="Eigenfrequenz" value={fn} min={6} max={40} step={1} unit="Hz" format={(x) => de(x, 0)} onChange={setFn} />
        <Slider label="Dämpfungskoeffizient ζ" value={zeta} min={0.05} max={1.5} step={0.05} format={(x) => de(x, 2)} onChange={setZeta} />
        <p className="muted small">
          Lange, weiche Schläuche und Luftblasen senken die Eigenfrequenz. Liegt sie hoch genug (über etwa dem Achtfachen der Herzfrequenz
          in Hz), wird die Kurve auch bei geringer Dämpfung kaum verfälscht.
        </p>
      </div>
    </Figure>
  )
}
