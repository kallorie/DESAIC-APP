import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { Axes } from '../physio/lib/chart'
import { de, scales, type Frame } from '../physio/lib/scale'
import { cylinderGasVolume, cylinderMinutes } from './models/narkosegeraet'

/**
 * Restlaufzeit einer Sauerstoffflasche nach Boyle-Mariotte: Der Gasvorrat bei
 * Atmosphärendruck ist Wasservolumen mal Fülldruck; geteilt durch den Flow
 * ergibt sich die Laufzeit. Der Manometerdruck fällt dabei linear ab.
 */

const SIZES = [2, 3, 5, 10]
const T_MAX = 600

const f: Frame = { w: 470, h: 270, pad: { l: 50, r: 16, t: 20, b: 46 }, x: [0, T_MAX], y: [0, 200] }
const { sx, sy } = scales(f)

function hm(min: number) {
  if (!Number.isFinite(min)) return '—'
  const h = Math.floor(min / 60)
  const m = Math.round(min - h * 60)
  return h > 0 ? `${h} h ${m} min` : `${m} min`
}

export default function CylinderDuration(props: FigureProps) {
  const [size, setSize] = useState(10)
  const [pressure, setPressure] = useState(200)
  const [flow, setFlow] = useState(6)
  const volume = cylinderGasVolume(size, pressure)
  const minutes = cylinderMinutes(size, pressure, flow)
  const tEnd = Math.min(minutes, T_MAX)
  const pEnd = minutes > T_MAX ? pressure * (1 - T_MAX / minutes) : 0

  return (
    <Figure title="Restlaufzeit einer Sauerstoffflasche" interactive {...props}>
      <svg viewBox="0 0 720 270" className="chart" role="img" aria-label={`Gasvorrat ${de(volume, 0)} Liter, Laufzeit ${hm(minutes)}`}>
        <Axes
          f={f}
          xTicks={[0, 120, 240, 360, 480, 600]}
          yTicks={[0, 50, 100, 150, 200]}
          xLabel="Zeit [h]"
          yLabel="Manometerdruck [bar]"
          xFormat={(x) => de(x / 60, 0)}
          yFormat={(y) => de(y, 0)}
        >
          <line x1={sx(0)} y1={sy(pressure)} x2={sx(tEnd)} y2={sy(pEnd)} stroke="var(--fig-art)" strokeWidth={2.4} />
          {minutes <= T_MAX && <circle cx={sx(tEnd)} cy={sy(0)} r={5} fill="var(--fig-art)" />}
        </Axes>

        <g transform="translate(508 60)">
          <text x={0} y={0} className="fig-note">
            Gasvorrat
          </text>
          <text x={0} y={24} className="fig-value" style={{ fontSize: 18, fill: 'var(--text)' }}>
            {de(volume, 0)} L
          </text>
          <text x={0} y={44} className="fig-note" style={{ fontSize: 10.5 }}>
            {de(size, 0)} L × {de(pressure, 0)} bar
          </text>
          <text x={0} y={80} className="fig-note">
            Laufzeit bei {de(flow, 0)} L/min
          </text>
          <text x={0} y={106} className="fig-value" style={{ fontSize: 22, fill: 'var(--fig-art)' }}>
            {hm(minutes)}
          </text>
        </g>
      </svg>

      <div className="controls">
        <div className="chips row">
          {SIZES.map((s) => (
            <button key={s} type="button" className={`chip ${size === s ? 'on' : ''}`} aria-pressed={size === s} onClick={() => setSize(s)}>
              {s} L Flasche
            </button>
          ))}
        </div>
        <Slider
          label="Manometerdruck"
          value={pressure}
          min={10}
          max={200}
          step={10}
          unit="bar"
          format={(x) => de(x, 0)}
          onChange={setPressure}
        />
        <Slider label="Sauerstoff-Flow" value={flow} min={1} max={15} step={1} unit="L/min" format={(x) => de(x, 0)} onChange={setFlow} />
        <p className="muted small">
          Bei komprimiertem Gas zeigt der Manometerdruck den Inhalt direkt an. Eine halb leere 10-Liter-Flasche enthält noch rund 1000
          Liter; bei 15 L/min über eine Maske reicht das nur gut eine Stunde.
        </p>
      </div>
    </Figure>
  )
}
