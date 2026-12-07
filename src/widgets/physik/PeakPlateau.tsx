import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { Axes } from '../physio/lib/chart'
import { de, scales, type Frame } from '../physio/lib/scale'
import { vcvPressures } from './models/narkosegeraet'

/**
 * Bei volumenkontrollierter Beatmung mit konstantem Flow setzt sich der
 * Spitzendruck aus PEEP, elastischem Anteil (Vt / C) und resistivem Anteil
 * (R · Flow) zusammen. Eine endinspiratorische Pause trennt beide: Der
 * Plateaudruck enthält nur PEEP und elastischen Anteil.
 */

const VT = 500 // mL
const FLOW = 0.5 // L/s
const PEEP = 5
const TI = VT / 1000 / FLOW // s
const PAUSE = 0.4
const T_END = 2.4

const f: Frame = { w: 470, h: 280, pad: { l: 50, r: 16, t: 20, b: 46 }, x: [0, T_END], y: [0, 60] }
const { sx, sy } = scales(f)

export default function PeakPlateau(props: FigureProps) {
  const [r, setR] = useState(10)
  const [c, setC] = useState(50)
  const { peak, plateau } = vcvPressures(VT, c, r, FLOW, PEEP)
  const resistive = r * FLOW
  const start = PEEP + resistive

  const d = [
    `M${sx(0)},${sy(PEEP)}`,
    `L${sx(0.02)},${sy(start)}`,
    `L${sx(TI)},${sy(Math.min(peak, 60))}`,
    `L${sx(TI + 0.04)},${sy(plateau)}`,
    `L${sx(TI + PAUSE)},${sy(plateau)}`,
    `L${sx(TI + PAUSE + 0.06)},${sy(PEEP)}`,
    `L${sx(T_END)},${sy(PEEP)}`,
  ].join('')

  return (
    <Figure title="Spitzen- und Plateaudruck" interactive {...props}>
      <svg
        viewBox="0 0 720 280"
        className="chart"
        role="img"
        aria-label={`Spitzendruck ${de(peak, 0)}, Plateaudruck ${de(plateau, 0)} cmH₂O`}
      >
        <Axes
          f={f}
          xTicks={[0, 0.5, 1, 1.5, 2]}
          yTicks={[0, 20, 40, 60]}
          xLabel="Zeit [s]"
          yLabel="Atemwegsdruck [cmH₂O]"
          xFormat={(x) => de(x, 1)}
          yFormat={(y) => de(y, 0)}
        >
          <rect x={sx(TI)} y={sy(60)} width={sx(TI + PAUSE) - sx(TI)} height={sy(0) - sy(60)} fill="var(--fig-fill)" opacity={0.6} />
          <path d={d} fill="none" stroke="var(--brand)" strokeWidth={2.4} />
          <circle cx={sx(TI)} cy={sy(Math.min(peak, 60))} r={4.5} fill="var(--fig-art)" />
          <circle cx={sx(TI + PAUSE)} cy={sy(plateau)} r={4.5} fill="var(--fig-ven)" />
          <text x={sx(TI + PAUSE / 2)} y={sy(58)} textAnchor="middle" className="fig-note" style={{ fontSize: 10 }}>
            Pause
          </text>
        </Axes>

        {/* Zerlegung */}
        <g transform="translate(500 30)">
          <text x={0} y={0} className="fig-value" style={{ fill: 'var(--fig-art)', fontSize: 12 }}>
            Spitzendruck {de(peak, 0)}
          </text>
          <text x={0} y={22} className="fig-value" style={{ fill: 'var(--fig-ven)', fontSize: 12 }}>
            Plateaudruck {de(plateau, 0)}
          </text>
          {[
            { label: 'resistiv R · Flow', v: resistive, color: 'var(--fig-art)' },
            { label: 'elastisch Vt / C', v: plateau - PEEP, color: 'var(--fig-ven)' },
            { label: 'PEEP', v: PEEP, color: 'var(--muted)' },
          ].map((p, i) => (
            <g key={p.label} transform={`translate(0 ${54 + i * 40})`}>
              <rect x={0} y={0} width={Math.max(2, p.v * 3)} height={14} rx={2} fill={p.color} opacity={0.8} />
              <text x={0} y={30} className="fig-note" style={{ fontSize: 10.5 }}>
                {p.label}: {de(p.v, 0)} cmH₂O
              </text>
            </g>
          ))}
        </g>
      </svg>

      <div className="controls">
        <Slider label="Resistance" value={r} min={5} max={40} step={1} unit="cmH₂O/(L/s)" format={(x) => de(x, 0)} onChange={setR} />
        <Slider label="Compliance" value={c} min={20} max={100} step={5} unit="mL/cmH₂O" format={(x) => de(x, 0)} onChange={setC} />
        <p className="muted small">
          Tidalvolumen 500 mL, Flow 30 L/min, PEEP 5 cmH₂O. Steigt nur der Spitzendruck, liegt ein Widerstandsproblem vor (Bronchospasmus,
          abgeknickter Tubus); steigen Spitzen- und Plateaudruck gemeinsam, ist die Compliance gesunken.
        </p>
      </div>
    </Figure>
  )
}
