import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { Axes } from '../physio/lib/chart'
import { de, scales, type Frame } from '../physio/lib/scale'
import { remainingFraction, timeConstant } from './models/narkosegeraet'

/**
 * Die passive Exspiration folgt einer Exponentialfunktion mit der Zeitkonstante
 * τ = R · C. Nach einer Zeitkonstante sind 63 % ausgeatmet, nach drei 95 %.
 * Ist die Exspirationszeit kürzer, bleibt Luft gefangen (Air Trapping, Auto-PEEP).
 */

const T_MAX = 4
const f: Frame = { w: 470, h: 270, pad: { l: 50, r: 16, t: 20, b: 46 }, x: [0, T_MAX], y: [0, 100] }
const { sx, sy } = scales(f)

export default function ExhalationTimeConstant(props: FigureProps) {
  const [r, setR] = useState(10)
  const [c, setC] = useState(50)
  const [te, setTe] = useState(2)
  const tau = timeConstant(r, c)
  const left = remainingFraction(te, tau) * 100

  const pts = Array.from({ length: 81 }, (_, i) => {
    const t = (i / 80) * T_MAX
    return `${i ? 'L' : 'M'}${sx(t).toFixed(1)},${sy(remainingFraction(t, tau) * 100).toFixed(1)}`
  }).join('')

  return (
    <Figure title="Zeitkonstante der Exspiration" interactive {...props}>
      <svg
        viewBox="0 0 720 270"
        className="chart"
        role="img"
        aria-label={`Zeitkonstante ${de(tau, 2)} Sekunden, nach ${de(te, 1)} Sekunden noch ${de(left, 0)} Prozent in der Lunge`}
      >
        <Axes
          f={f}
          xTicks={[0, 1, 2, 3, 4]}
          yTicks={[0, 25, 50, 75, 100]}
          xLabel="Zeit [s]"
          yLabel="Volumen in der Lunge [%]"
          xFormat={(x) => de(x, 0)}
          yFormat={(y) => de(y, 0)}
        >
          {[1, 2, 3].map((k) =>
            k * tau <= T_MAX ? (
              <g key={k}>
                <line
                  x1={sx(k * tau)}
                  y1={sy(0)}
                  x2={sx(k * tau)}
                  y2={sy(100)}
                  stroke="var(--fig-line)"
                  strokeWidth={0.6}
                  strokeDasharray="2 3"
                />
                <text x={sx(k * tau)} y={sy(100) - 4} textAnchor="middle" className="fig-note" style={{ fontSize: 10 }}>
                  {k}τ
                </text>
              </g>
            ) : null,
          )}
          <rect
            x={sx(te)}
            y={sy(100)}
            width={Math.max(0, sx(T_MAX) - sx(te))}
            height={sy(0) - sy(100)}
            fill="var(--bad-soft)"
            opacity={0.5}
          />
          <path d={pts} fill="none" stroke="var(--brand)" strokeWidth={2.4} />
          <circle cx={sx(te)} cy={sy(left)} r={5} fill="var(--fig-art)" />
        </Axes>

        <g transform="translate(508 60)">
          <text x={0} y={0} className="fig-note">
            τ = R · C
          </text>
          <text x={0} y={26} className="fig-value" style={{ fontSize: 22, fill: 'var(--text)' }}>
            {de(tau, 2)} s
          </text>
          <text x={0} y={62} className="fig-note">
            am Ende der Exspiration
          </text>
          <text x={0} y={88} className="fig-value" style={{ fontSize: 18, fill: left > 5 ? 'var(--bad)' : 'var(--brand)' }}>
            {de(left, 0)} % verbleiben
          </text>
          <text x={0} y={110} className="fig-note" style={{ fontSize: 10.5 }}>
            {left > 5 ? 'Te < 3τ: Air Trapping' : 'Te ≥ 3τ: vollständig'}
          </text>
        </g>
      </svg>

      <div className="controls">
        <Slider label="Resistance" value={r} min={5} max={40} step={1} unit="cmH₂O/(L/s)" format={(x) => de(x, 0)} onChange={setR} />
        <Slider label="Compliance" value={c} min={20} max={100} step={5} unit="mL/cmH₂O" format={(x) => de(x, 0)} onChange={setC} />
        <Slider label="Exspirationszeit" value={te} min={0.5} max={4} step={0.1} unit="s" format={(x) => de(x, 1)} onChange={setTe} />
        <p className="muted small">
          Obstruktion verlängert τ über die Resistance; eine steife Lunge verkürzt sie. Bei langer Zeitkonstante hilft eine niedrigere
          Atemfrequenz mit längerer Exspirationszeit, nicht ein höherer Flow.
        </p>
      </div>
    </Figure>
  )
}
