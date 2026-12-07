import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { Axes } from '../physio/lib/chart'
import { de, scales, type Frame } from '../physio/lib/scale'
import { survivalAfterDelay } from './models/rea'

/**
 * Bei beobachtetem Kammerflimmern sinkt die Überlebenschance mit jeder Minute
 * bis zur Defibrillation; Thoraxkompressionen durch Ersthelfer verlangsamen
 * diesen Abfall deutlich, ersetzen die Defibrillation aber nicht.
 */

const f: Frame = { w: 470, h: 280, pad: { l: 66, r: 16, t: 18, b: 46 }, x: [0, 12], y: [0, 0.8] }
const { sx, sy } = scales(f)

function line(cpr: boolean) {
  return Array.from({ length: 121 }, (_, i) => {
    const t = i / 10
    return `${i ? 'L' : 'M'}${sx(t).toFixed(1)},${sy(survivalAfterDelay(t, cpr)).toFixed(1)}`
  }).join('')
}
const NO = line(false)
const YES = line(true)

export default function ReaSurvivalDelay(props: FigureProps) {
  const [t, setT] = useState(5)
  const a = survivalAfterDelay(t, false)
  const b = survivalAfterDelay(t, true)
  return (
    <Figure title="Zeit bis zur Defibrillation" interactive {...props}>
      <svg
        viewBox="0 0 720 280"
        className="chart"
        role="img"
        aria-label={`Nach ${t} Minuten Überleben ohne Wiederbelebung ${de(a * 100, 0)} %, mit ${de(b * 100, 0)} %`}
      >
        <Axes
          f={f}
          xTicks={[0, 2, 4, 6, 8, 10, 12]}
          yTicks={[0, 0.2, 0.4, 0.6, 0.8]}
          xLabel="Minuten bis zur Defibrillation"
          yLabel="Überleben"
          yFormat={(v) => `${de(v * 100, 0)} %`}
        >
          <path d={NO} fill="none" stroke="var(--fig-art)" strokeWidth={2.4} />
          <path d={YES} fill="none" stroke="var(--brand)" strokeWidth={2.4} />
          <line x1={sx(t)} y1={sy(0)} x2={sx(t)} y2={sy(0.8)} stroke="var(--fig-line)" strokeDasharray="4 3" />
          <circle cx={sx(t)} cy={sy(a)} r={5} fill="var(--fig-art)" />
          <circle cx={sx(t)} cy={sy(b)} r={5} fill="var(--brand)" />
        </Axes>
        <g transform="translate(510 50)">
          <text x={0} y={0} className="fig-note">
            nach {t} min
          </text>
          <text x={0} y={34} className="fig-value" style={{ fontSize: 22, fill: 'var(--brand)' }}>
            {de(b * 100, 0)} %
          </text>
          <text x={0} y={52} className="fig-note" style={{ fontSize: 10.5 }}>
            mit Laienreanimation
          </text>
          <text x={0} y={92} className="fig-value" style={{ fontSize: 22, fill: 'var(--fig-art)' }}>
            {de(a * 100, 0)} %
          </text>
          <text x={0} y={110} className="fig-note" style={{ fontSize: 10.5 }}>
            ohne Wiederbelebung
          </text>
          <text x={0} y={150} className="fig-note" style={{ fontSize: 10.5, fontStyle: 'italic' }}>
            Modell: −10 % bzw. −3,5 % je Minute
          </text>
          <text x={0} y={166} className="fig-note" style={{ fontSize: 10.5, fontStyle: 'italic' }}>
            (relativ), Ausgangswert 70 %
          </text>
        </g>
      </svg>
      <div className="controls">
        <Slider label="Minuten bis zur Defibrillation" min={0} max={12} step={1} value={t} onChange={setT} format={(v) => `${v} min`} />
        <p className="muted small">
          Thoraxkompressionen erhalten einen Restfluss zu Herz und Gehirn und halten das Flimmern länger defibrillierbar. Sie verlängern das
          Zeitfenster, beenden das Kammerflimmern aber nicht.
        </p>
      </div>
    </Figure>
  )
}
