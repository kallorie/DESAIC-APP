import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { Axes } from '../physio/lib/chart'
import { de, scales, type Frame } from '../physio/lib/scale'
import { capacitorEnergy, dischargeVoltage } from './models/elektro'

/**
 * Der Defibrillator speichert Energie in einem Kondensator (E = ½ · C · U²)
 * und gibt sie über den Thoraxwiderstand ab. Die Energie wächst mit dem
 * Quadrat der Spannung; die Entladung folgt einer Exponentialfunktion mit
 * τ = R · C. Moderne Geräte formen daraus einen biphasischen Impuls.
 */

const C = 32 // µF
const R_THORAX = 50 // Ω
const f: Frame = { w: 470, h: 270, pad: { l: 50, r: 16, t: 20, b: 46 }, x: [0, 8], y: [0, 5] }
const { sx, sy } = scales(f)

export default function DefibCapacitor(props: FigureProps) {
  const [u, setU] = useState(4000)
  const e = capacitorEnergy(C, u)
  const tau = R_THORAX * C * 1e-3 // ms
  const d = Array.from({ length: 81 }, (_, i) => {
    const t = i * 0.1
    return `${i ? 'L' : 'M'}${sx(t).toFixed(1)},${sy(dischargeVoltage(u, C, R_THORAX, t) / 1000).toFixed(1)}`
  }).join('')

  return (
    <Figure title="Kondensator des Defibrillators" interactive {...props}>
      <svg viewBox="0 0 720 270" className="chart" role="img" aria-label={`${de(u, 0)} V an ${C} µF: ${de(e, 0)} J`}>
        <Axes
          f={f}
          xTicks={[0, 2, 4, 6, 8]}
          yTicks={[0, 1, 2, 3, 4, 5]}
          xLabel="Zeit [ms]"
          yLabel="Spannung [kV]"
          xFormat={(x) => de(x, 0)}
          yFormat={(y) => de(y, 0)}
        >
          <path d={d} fill="none" stroke="var(--fig-art)" strokeWidth={2.4} />
          <line
            x1={sx(tau)}
            y1={sy(0)}
            x2={sx(tau)}
            y2={sy((u * Math.exp(-1)) / 1000)}
            stroke="var(--fig-line)"
            strokeWidth={0.8}
            strokeDasharray="3 3"
          />
          <text x={sx(tau) + 4} y={sy((u * Math.exp(-1)) / 1000) - 6} className="fig-note" style={{ fontSize: 10 }}>
            τ = R · C = {de(tau, 1)} ms
          </text>
        </Axes>
        <g transform="translate(508 60)">
          <text x={0} y={0} className="fig-note">
            gespeicherte Energie
          </text>
          <text x={0} y={28} className="fig-value" style={{ fontSize: 24, fill: 'var(--fig-art)' }}>
            {de(e, 0)} J
          </text>
          <text x={0} y={54} className="fig-note" style={{ fontSize: 10.5 }}>
            E = ½ · C · U²
          </text>
          <text x={0} y={72} className="fig-note" style={{ fontSize: 10.5 }}>
            C = {C} µF, R(Thorax) ≈ {R_THORAX} Ω
          </text>
        </g>
      </svg>
      <div className="controls">
        <Slider label="Ladespannung" value={u} min={1000} max={5000} step={100} unit="V" format={(v) => de(v, 0)} onChange={setU} />
        <p className="muted small">
          Die Verdopplung der Spannung vervierfacht die Energie. Ein Teil geht im Gerät und an der Haut verloren; biphasische Impulse wirken
          mit geringerer Energie und werden an die gemessene Thoraximpedanz angepasst.
        </p>
      </div>
    </Figure>
  )
}
