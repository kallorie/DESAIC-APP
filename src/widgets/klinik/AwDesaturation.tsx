import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { APNOEA_PRESETS, desaturationCurve, timeToSat } from './airway'

/**
 * Apnoetoleranz: Sättigungsverlauf in Apnoe in Abhängigkeit von FRC,
 * Sauerstoffverbrauch und Präoxygenierung. Vergleichskurve: dieselbe Person
 * mit Raumluft.
 */

const W = 600
const H = 320
const PAD = { l: 52, r: 18, t: 22, b: 46 }
const TMAX = 12

const de = (v: number, d = 1) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })
type Key = keyof typeof APNOEA_PRESETS

export default function AwDesaturation(props: FigureProps) {
  const [preset, setPreset] = useState<Key>('erwachsen')
  const [feo2, setFeo2] = useState(0.9)
  const p = APNOEA_PRESETS[preset]
  const input = { frc: p.frc, vo2: p.vo2, weight: p.weight, feo2 }

  const curve = desaturationCurve(input, TMAX, 0.05)
  const air = desaturationCurve({ ...input, feo2: 0.15 }, TMAX, 0.05)
  const t90 = timeToSat(input, 0.9)
  const t90air = timeToSat({ ...input, feo2: 0.15 }, 0.9)

  const pw = W - PAD.l - PAD.r
  const ph = H - PAD.t - PAD.b
  const x = (t: number) => PAD.l + (t / TMAX) * pw
  const y = (s: number) => PAD.t + (1 - (s - 0.4) / 0.6) * ph
  const path = (c: [number, number][]) => c.filter(([, s]) => s >= 0.4).map(([t, s], i) => `${i ? 'L' : 'M'}${x(t).toFixed(1)} ${y(s).toFixed(1)}`).join(' ')

  return (
    <Figure title="Apnoetoleranz nach Präoxygenierung" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Sättigung unter 90 Prozent nach ${de(t90)} Minuten`}>
        {[0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1].map((s) => (
          <g key={s}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(s)} y2={y(s)} className="grid" />
            <text x={PAD.l - 6} y={y(s) + 4} textAnchor="end" className="tick">
              {Math.round(s * 100)}
            </text>
          </g>
        ))}
        {[0, 2, 4, 6, 8, 10, 12].map((t) => (
          <text key={t} x={x(t)} y={H - PAD.b + 16} textAnchor="middle" className="tick">
            {t}
          </text>
        ))}
        <text x={PAD.l + pw / 2} y={H - 8} textAnchor="middle" className="axis-label">
          Apnoedauer [min]
        </text>
        <text className="axis-label" transform={`translate(14 ${PAD.t + ph / 2}) rotate(-90)`} textAnchor="middle">
          SpO₂ [%]
        </text>
        <line x1={PAD.l} x2={W - PAD.r} y1={y(0.9)} y2={y(0.9)} className="fig-dash" />
        <path d={path(air)} className="fig-ven" />
        <path d={path(curve)} className="fig-art" />
        {Number.isFinite(t90) && t90 <= TMAX && (
          <g>
            <line x1={x(t90)} x2={x(t90)} y1={y(0.9)} y2={H - PAD.b} className="fig-dash" />
            <text x={x(t90) + 4} y={y(0.9) - 6} className="fig-value">
              {de(t90)} min
            </text>
          </g>
        )}
        <text x={x(Math.min(t90air, TMAX)) + 6} y={y(0.6)} className="fig-note" fill="var(--fig-ven)">
          Raumluft
        </text>
      </svg>
      <div className="controls">
        <div className="row">
          {(Object.keys(APNOEA_PRESETS) as Key[]).map((k) => (
            <button key={k} className={`btn small ${preset === k ? '' : 'secondary'}`} onClick={() => setPreset(k)}>
              {APNOEA_PRESETS[k].label}
            </button>
          ))}
        </div>
        <Slider label="Endexspiratorische O₂-Fraktion zu Beginn" value={feo2 * 100} min={15} max={95} step={1} unit="%" onChange={(v) => setFeo2(v / 100)} />
        <div className="readout">
          <div>
            <span className="muted small">bis SpO₂ 90 %</span>
            <strong>{Number.isFinite(t90) ? `${de(t90)} min` : '> 20 min'}</strong>
            <span className="muted small">mit Raumluft {de(t90air)} min</span>
          </div>
          <div>
            <span className="muted small">FRC · O₂-Verbrauch</span>
            <strong>
              {de(p.frc / 1000)} l · {p.vo2} ml/min
            </strong>
            <span className="muted small">O₂-Vorrat der Lunge {Math.round(p.frc * feo2)} ml</span>
          </div>
        </div>
        <p className="muted small">
          Modell: Sauerstoffvorrat aus FRC und Hämoglobin, linearer Verbrauch, keine apnoeische Oxygenierung, kein Shunt. Die
          Zeiten sind Näherungen und gelten für freie Atemwege nach vollständiger Denitrogenisierung.
        </p>
      </div>
    </Figure>
  )
}
