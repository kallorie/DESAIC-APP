import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { Axes } from '../physio/lib/chart'
import { de, scales, type Frame } from '../physio/lib/scale'
import { spo2FromRatio } from './models/monitoring'

/**
 * Das Pulsoxymeter bildet aus dem pulsatilen (AC) und dem konstanten (DC)
 * Anteil beider Wellenlängen das Verhältnis R und liest die Sättigung aus
 * einer empirischen Kalibrierkurve ab, die an Probanden bis etwa 70 bis 80 %
 * gewonnen wurde. R = 1 entspricht etwa 85 % — der Wert, gegen den
 * Methämoglobin die Anzeige zieht.
 */

const f: Frame = { w: 470, h: 280, pad: { l: 50, r: 16, t: 20, b: 46 }, x: [0.3, 2.2], y: [50, 100] }
const { sx, sy } = scales(f)
const curve = Array.from({ length: 77 }, (_, i) => {
  const r = 0.3 + i * 0.025
  return `${i ? 'L' : 'M'}${sx(r).toFixed(1)},${sy(Math.max(50, spo2FromRatio(r))).toFixed(1)}`
}).join('')

export default function PulseOxCalibration(props: FigureProps) {
  const [r, setR] = useState(0.6)
  const spo2 = spo2FromRatio(r)
  return (
    <Figure title="Kalibrierkurve des Pulsoxymeters" interactive {...props}>
      <svg viewBox="0 0 720 280" className="chart" role="img" aria-label={`R ${de(r, 2)} entspricht SpO₂ ${de(spo2, 0)} Prozent`}>
        <Axes
          f={f}
          xTicks={[0.5, 1, 1.5, 2]}
          yTicks={[50, 60, 70, 80, 90, 100]}
          xLabel="R = (AC/DC)₆₆₀ / (AC/DC)₉₄₀"
          yLabel="SpO₂ [%]"
          xFormat={(x) => de(x, 1)}
          yFormat={(y) => de(y, 0)}
        >
          <rect x={sx(0.3)} y={sy(75)} width={sx(2.2) - sx(0.3)} height={sy(50) - sy(75)} fill="var(--warn-soft)" opacity={0.5} />
          <text x={sx(2.15)} y={sy(52)} textAnchor="end" className="fig-note" style={{ fontSize: 10 }}>
            extrapoliert, ungenau
          </text>
          <path d={curve} fill="none" stroke="var(--brand)" strokeWidth={2.4} />
          <line x1={sx(1)} y1={sy(50)} x2={sx(1)} y2={sy(85)} stroke="var(--fig-line)" strokeWidth={0.8} strokeDasharray="3 3" />
          <line
            x1={sx(r)}
            y1={sy(50)}
            x2={sx(r)}
            y2={sy(Math.max(50, spo2))}
            stroke="var(--fig-art)"
            strokeWidth={0.8}
            strokeDasharray="3 3"
          />
          <circle cx={sx(r)} cy={sy(Math.max(50, spo2))} r={5} fill="var(--fig-art)" />
        </Axes>
        <g transform="translate(508 60)">
          <text x={0} y={0} className="fig-note">
            angezeigte SpO₂
          </text>
          <text x={0} y={28} className="fig-value" style={{ fontSize: 22, fill: 'var(--fig-art)' }}>
            {de(spo2, 0)} %
          </text>
          <text x={0} y={52} className="fig-note">
            bei R = {de(r, 2)}
          </text>
          <text x={0} y={92} className="fig-note" style={{ fontSize: 10.5 }}>
            R = 1 → ≈ 85 %:
          </text>
          <text x={0} y={108} className="fig-note" style={{ fontSize: 10.5 }}>
            Zielwert bei hohem MetHb
          </text>
        </g>
      </svg>
      <div className="controls">
        <Slider label="Verhältnis R" value={r} min={0.4} max={2} step={0.05} format={(x) => de(x, 2)} onChange={setR} />
        <p className="muted small">
          Kohlenmonoxid-Hämoglobin absorbiert bei 660 nm ähnlich wie Oxy-Hb und täuscht eine normale Sättigung vor; Methämoglobin absorbiert
          bei beiden Wellenlängen stark und treibt R gegen 1. Nur die CO-Oxymetrie unterscheidet die Fraktionen.
        </p>
      </div>
    </Figure>
  )
}
