import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { CO2_AWAKE, co2Response, minuteVentilation, steadyStatePaco2 } from './models/opioids'
import { Axes } from './lib/pkChart'
import { de, path, scales, type Frame } from './lib/pkScale'

/**
 * CO₂-Antwortkurve unter Opioidwirkung: Die Gerade flacht ab und verschiebt
 * sich nach rechts, der Arbeitspunkt wandert zu höheren paCO₂-Werten.
 */

const F: Frame = { w: 620, h: 360, pad: { l: 60, r: 150, t: 22, b: 54 }, x: [30, 70], y: [0, 30] }

const PACO2 = Array.from({ length: 81 }, (_, i) => 30 + i * 0.5)

export default function Co2ResponseCurve(props: FigureProps) {
  const [opioid, setOpioid] = useState(0.5)
  const [asleep, setAsleep] = useState(false)
  const [pain, setPain] = useState(false)
  const { sx, sy } = scales(F)

  const now = co2Response({ opioid, asleep, pain })
  const work = steadyStatePaco2(now)
  const workAwake = steadyStatePaco2(CO2_AWAKE)

  const line = (r: typeof CO2_AWAKE) =>
    PACO2.map((p) => [p, minuteVentilation(p, r)] as [number, number]).filter(([, v]) => v <= F.y[1])

  return (
    <Figure title="CO₂-Antwortkurve unter Opioidwirkung" interactive {...props}>
      <svg
        viewBox={`0 0 ${F.w} ${F.h}`}
        className="chart"
        role="img"
        aria-label={`Apnoeschwelle ${de(now.threshold)} mmHg, Arbeitspunkt ${de(work)} mmHg`}
      >
        <Axes
          f={F}
          xTicks={[30, 40, 50, 60, 70]}
          yTicks={[0, 10, 20, 30]}
          xLabel="paCO₂ [mmHg]"
          yLabel="Atemminutenvolumen [l/min]"
        >
          <path d={path(F, line(CO2_AWAKE))} className="fig-dash" />
          <path d={path(F, line(now))} className="fig-art" />
          <line x1={sx(now.threshold)} x2={sx(now.threshold)} y1={F.pad.t} y2={sy(0)} stroke="var(--fig-cond)" strokeWidth="1.5" />
          <text x={sx(now.threshold) + 6} y={sy(0) - 10} className="fig-note">
            Apnoeschwelle {de(now.threshold, 1)} mmHg
          </text>
          <circle cx={sx(workAwake)} cy={sy(minuteVentilation(workAwake, CO2_AWAKE))} r="4" fill="var(--fig-line)" />
          <circle cx={sx(work)} cy={sy(minuteVentilation(work, now))} r="5" fill="var(--fig-art)" />
          <text x={sx(work) + 8} y={sy(minuteVentilation(work, now)) - 8} className="fig-value">
            Arbeitspunkt {de(work, 1)} mmHg
          </text>
        </Axes>
        <g transform={`translate(${F.w - F.pad.r + 14} ${F.pad.t + 24})`}>
          <line x1="0" x2="22" y1="0" y2="0" className="fig-dash" />
          <text x="0" y="18" className="fig-label">
            wach, ohne Opioid
          </text>
          <line x1="0" x2="22" y1="48" y2="48" stroke="var(--fig-art)" strokeWidth="2.6" />
          <text x="0" y="66" className="fig-label">
            aktuelle Lage
          </text>
          <text x="0" y="82" className="fig-note">
            Steigung {de(now.slope, 2)} l/min
          </text>
          <text x="0" y="96" className="fig-note">
            je mmHg
          </text>
        </g>
      </svg>
      <div className="controls">
        <Slider
          label="Opioidwirkung am Atemzentrum"
          value={opioid}
          min={0}
          max={1}
          step={0.05}
          format={(v) => de(v * 100)}
          unit="%"
          onChange={setOpioid}
        />
        <div className="row">
          <button className={`btn ${asleep ? '' : 'secondary'}`} onClick={() => setAsleep(!asleep)}>
            Schlaf oder Sedierung
          </button>
          <button className={`btn ${pain ? '' : 'secondary'}`} onClick={() => setPain(!pain)}>
            Schmerzreiz als Atemantrieb
          </button>
        </div>
        <p className="muted small">
          Die Opioidwirkung flacht die Gerade ab und hebt die Apnoeschwelle. Fällt der Schmerzreiz nach dem Ende der Operation weg,
          während die Opioidwirkung anhält, rutscht der Arbeitspunkt weiter nach rechts. Modellhafte Kennwerte.
        </p>
      </div>
    </Figure>
  )
}
