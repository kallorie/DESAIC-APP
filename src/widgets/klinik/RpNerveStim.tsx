import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { Axes } from '../physio/lib/chart'
import { de, scales, type Frame } from '../physio/lib/scale'
import { distanceForCurrent, thresholdAtDistance } from './models/rp'

/**
 * Elektrische Nervenstimulation: Die zur motorischen Antwort nötige Stromstärke
 * steigt mit dem Quadrat des Abstands zwischen Nadelspitze und Nerv. Eine
 * Antwort schon bei sehr kleinem Strom spricht für Kontakt oder intraneurale Lage.
 */

const f: Frame = { w: 470, h: 270, pad: { l: 56, r: 14, t: 18, b: 46 }, x: [0, 2], y: [0, 3.5] }
const { sx, sy } = scales(f)
const CURVE = Array.from({ length: 101 }, (_, i) => {
  const mm = (i / 100) * 2
  return `${i ? 'L' : 'M'}${sx(mm).toFixed(1)},${sy(thresholdAtDistance(mm)).toFixed(1)}`
}).join('')

export default function RpNerveStim(props: FigureProps) {
  const [ma, setMa] = useState(0.5)
  const d = distanceForCurrent(ma)
  const verdict =
    ma < 0.2
      ? { t: 'Antwort unter 0,2 mA: Verdacht auf intraneurale Lage, Nadel zurückziehen', c: 'var(--bad)' }
      : ma <= 0.5
        ? { t: 'Antwort bei 0,2–0,5 mA: Nadel nahe am Nerv', c: 'var(--brand)' }
        : { t: 'Antwort erst über 0,5 mA: noch Abstand zum Nerv', c: 'var(--warn)' }
  return (
    <Figure title="Nervenstimulation: Strom und Abstand" interactive {...props}>
      <svg viewBox="0 0 720 270" className="chart" role="img" aria-label={`Bei ${de(ma, 2)} mA Antwort bis etwa ${de(d, 1)} mm Abstand`}>
        <Axes
          f={f}
          xTicks={[0, 0.5, 1, 1.5, 2]}
          yTicks={[0, 1, 2, 3]}
          xLabel="Abstand Nadelspitze–Nerv [mm]"
          yLabel="Reizschwelle [mA]"
          xFormat={(v) => de(v, 1)}
        >
          <rect x={sx(0)} y={sy(0.5)} width={sx(2) - sx(0)} height={sy(0.2) - sy(0.5)} fill="var(--brand-soft)" opacity={0.6} />
          <path d={CURVE} fill="none" stroke="var(--fig-art)" strokeWidth={2.4} />
          <line x1={sx(0)} y1={sy(ma)} x2={sx(Math.min(2, d))} y2={sy(ma)} stroke="var(--fig-line)" strokeDasharray="4 3" />
          <line x1={sx(Math.min(2, d))} y1={sy(ma)} x2={sx(Math.min(2, d))} y2={sy(0)} stroke="var(--fig-line)" strokeDasharray="4 3" />
          <circle cx={sx(Math.min(2, d))} cy={sy(ma)} r={5} fill="var(--fig-art)" />
        </Axes>
        <g transform="translate(510 50)">
          <text x={0} y={0} className="fig-note">
            eingestellter Strom
          </text>
          <text x={0} y={28} className="fig-value" style={{ fontSize: 22, fill: 'var(--fig-art)' }}>
            {de(ma, 2)} mA
          </text>
          <text x={0} y={62} className="fig-note">
            Antwort bis etwa
          </text>
          <text x={0} y={88} className="fig-value" style={{ fontSize: 22, fill: 'var(--text)' }}>
            {de(d, 1)} mm
          </text>
          <text x={0} y={122} className="fig-note" style={{ fontSize: 10.5 }}>
            Impulsbreite 0,1 ms, 1–2 Hz
          </text>
          <rect x={0} y={136} width={14} height={10} fill="var(--brand-soft)" />
          <text x={20} y={145} className="fig-note" style={{ fontSize: 10.5 }}>
            Zielbereich 0,2–0,5 mA
          </text>
        </g>
      </svg>
      <div className="controls">
        <Slider
          label="Stromstärke bei motorischer Antwort"
          min={0.1}
          max={2}
          step={0.05}
          value={ma}
          onChange={setMa}
          format={(v) => `${de(v, 2)} mA`}
        />
        <p className="muted small" style={{ color: verdict.c }}>
          {verdict.t}. Schematische Kurve; eine fehlende Antwort schließt einen Nervenkontakt nicht aus.
        </p>
      </div>
    </Figure>
  )
}
