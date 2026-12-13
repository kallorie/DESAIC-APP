import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { Axes } from '../physio/lib/chart'
import { de, scales, type Frame } from '../physio/lib/scale'
import { allowableLoss, bloodVolume, hbAfterLoss, type Group } from './models/fluid'

/**
 * Tolerabler Blutverlust bei normovolämer Hämodilution: Wird jeder Verlust
 * sofort zellfrei ersetzt, fällt das Hb exponentiell. Ein anämischer Patient
 * erreicht die Transfusionsschwelle nach deutlich geringerem Verlust.
 */

const f: Frame = { w: 470, h: 270, pad: { l: 56, r: 14, t: 16, b: 46 }, x: [0, 6000], y: [0, 16] }
const { sx, sy } = scales(f)

export default function FlAllowableLoss(props: FigureProps) {
  const [weight, setWeight] = useState(75)
  const [group, setGroup] = useState<Group>('mann')
  const [hb0, setHb0] = useState(14)
  const [hbMin, setHbMin] = useState(7)
  const ebv = bloodVolume(weight, group)
  const loss = allowableLoss(ebv, hb0, hbMin)
  const pts = Array.from({ length: 61 }, (_, i) => i * 100)
  const path = pts.map((v, i) => `${i ? 'L' : 'M'}${sx(v).toFixed(1)},${sy(hbAfterLoss(hb0, ebv, v)).toFixed(1)}`).join('')
  return (
    <Figure title="Tolerabler Blutverlust" interactive {...props}>
      <div className="chips row">
        {(['mann', 'frau', 'kind'] as const).map((g) => (
          <button key={g} type="button" className={`chip ${group === g ? 'on' : ''}`} onClick={() => setGroup(g)}>
            {g === 'mann' ? 'Mann (70 ml/kg)' : g === 'frau' ? 'Frau (65 ml/kg)' : 'Kind (80 ml/kg)'}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 720 270" className="chart" role="img" aria-label={`Tolerabler Blutverlust ${de(loss)} ml`}>
        <Axes
          f={f}
          xTicks={[0, 1000, 2000, 3000, 4000, 5000, 6000]}
          yTicks={[0, 4, 8, 12, 16]}
          xLabel="Blutverlust [ml]"
          yLabel="Hb [g/dl]"
        >
          <line x1={sx(0)} x2={sx(6000)} y1={sy(hbMin)} y2={sy(hbMin)} stroke="var(--bad)" strokeDasharray="5 4" />
          <path d={path} fill="none" stroke="var(--fig-art)" strokeWidth={2.4} />
          {loss <= 6000 && loss > 0 && (
            <>
              <line x1={sx(loss)} x2={sx(loss)} y1={sy(0)} y2={sy(hbMin)} stroke="var(--text)" strokeDasharray="4 3" />
              <circle cx={sx(loss)} cy={sy(hbMin)} r={5} fill="var(--bad)" />
            </>
          )}
        </Axes>
        <g transform="translate(510 50)">
          <text x={0} y={0} className="fig-note">
            Blutvolumen
          </text>
          <text x={0} y={26} className="fig-value" style={{ fontSize: 20, fill: 'var(--text)' }}>
            {de(ebv)} ml
          </text>
          <text x={0} y={64} className="fig-note">
            tolerabler Verlust
          </text>
          <text x={0} y={90} className="fig-value" style={{ fontSize: 20, fill: 'var(--fig-art)' }}>
            {de(loss)} ml
          </text>
          <text x={0} y={114} className="fig-note">
            {de((loss / ebv) * 100)} % des Blutvolumens
          </text>
        </g>
      </svg>
      <div className="controls">
        <Slider label="Körpergewicht" min={10} max={120} step={5} value={weight} onChange={setWeight} format={(v) => `${v} kg`} />
        <Slider label="Ausgangs-Hb" min={8} max={16} step={0.5} value={hb0} onChange={setHb0} format={(v) => `${de(v, 1)} g/dl`} />
        <Slider
          label="Transfusionsschwelle"
          min={6}
          max={10}
          step={0.5}
          value={hbMin}
          onChange={setHbMin}
          format={(v) => `${de(v, 1)} g/dl`}
        />
        <p className="muted small">
          Exponentielle Verdünnung: Verlust = Blutvolumen · ln(Hb₀ / Hb_min). Voraussetzung ist strikte Normovolämie; bei rascher Blutung
          bildet der gemessene Hb den Verlust verzögert ab.
        </p>
      </div>
    </Figure>
  )
}
