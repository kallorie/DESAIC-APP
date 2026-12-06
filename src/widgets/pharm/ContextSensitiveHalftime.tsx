import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { CSHT, contextSensitiveHalftime } from './models/opioids'

/**
 * Kontextsensitive Halbwertszeit der vier klinisch gebräuchlichen
 * Fentanylderivate in Abhängigkeit von der Infusionsdauer.
 */

const W = 560
const H = 340
const PAD = { l: 54, r: 92, t: 20, b: 52 }
const T_MAX = 480
const Y_MAX = 300

const ORDER = ['fentanyl', 'alfentanil', 'sufentanil', 'remifentanil'] as const
const COLOR: Record<string, string> = {
  fentanyl: 'var(--fig-art)',
  alfentanil: 'var(--fig-cond)',
  sufentanil: 'var(--violet)',
  remifentanil: 'var(--fig-ven)',
}

const de = (v: number, d = 0) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

export default function ContextSensitiveHalftime(props: FigureProps) {
  const [minutes, setMinutes] = useState(240)

  const x = (t: number) => PAD.l + (t / T_MAX) * (W - PAD.l - PAD.r)
  const y = (v: number) => H - PAD.b - (Math.min(v, Y_MAX) / Y_MAX) * (H - PAD.t - PAD.b)

  const path = (key: string) => {
    let d = ''
    for (let t = 0; t <= T_MAX; t += 10) {
      const v = contextSensitiveHalftime(CSHT[key], t)
      d += `${t === 0 ? 'M' : 'L'}${x(t).toFixed(1)},${y(v).toFixed(1)}`
    }
    return d
  }

  return (
    <Figure title="Kontextsensitive Halbwertszeit" interactive {...props}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="chart"
        role="img"
        aria-label={`Kontextsensitive Halbwertszeit nach ${de(minutes)} Minuten Infusion: Remifentanil ${de(contextSensitiveHalftime(CSHT.remifentanil, minutes))}, Fentanyl ${de(contextSensitiveHalftime(CSHT.fentanyl, minutes))} Minuten`}
      >
        {[0, 60, 120, 180, 240, 300].map((v) => (
          <g key={v}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} className="grid" />
            <text x={PAD.l - 8} y={y(v) + 4} textAnchor="end" className="tick">
              {v}
            </text>
          </g>
        ))}
        {[0, 120, 240, 360, 480].map((t) => (
          <g key={t}>
            <line x1={x(t)} x2={x(t)} y1={PAD.t} y2={H - PAD.b} className="grid" />
            <text x={x(t)} y={H - PAD.b + 18} textAnchor="middle" className="tick">
              {t / 60}
            </text>
          </g>
        ))}
        <text x={(PAD.l + W - PAD.r) / 2} y={H - PAD.b + 38} textAnchor="middle" className="axis-label">
          Infusionsdauer [h]
        </text>
        <text className="axis-label" transform={`translate(15 ${PAD.t + (H - PAD.t - PAD.b) / 2}) rotate(-90)`} textAnchor="middle">
          Halbwertszeit [min]
        </text>

        {ORDER.map((key) => {
          const v = contextSensitiveHalftime(CSHT[key], minutes)
          return (
            <g key={key}>
              <path d={path(key)} fill="none" stroke={COLOR[key]} strokeWidth="2.6" />
              <text x={W - PAD.r + 8} y={y(v) + 4} className="fig-label" fill={COLOR[key]}>
                {CSHT[key].name}
              </text>
              <circle cx={x(minutes)} cy={y(v)} r="4" fill={COLOR[key]} />
            </g>
          )
        })}

        <line x1={x(minutes)} x2={x(minutes)} y1={PAD.t} y2={H - PAD.b} className="guide" />
        <text x={x(minutes) + 6} y={PAD.t + 14} className="fig-value">
          {de(minutes / 60, 1)} h
        </text>

        <text x={PAD.l} y={H - 10} className="fig-note">
          Nach {de(minutes)} min Infusion: Remifentanil {de(contextSensitiveHalftime(CSHT.remifentanil, minutes))} min, Sufentanil{' '}
          {de(contextSensitiveHalftime(CSHT.sufentanil, minutes))} min, Alfentanil {de(contextSensitiveHalftime(CSHT.alfentanil, minutes))} min,
          Fentanyl {de(contextSensitiveHalftime(CSHT.fentanyl, minutes))} min.
        </text>
      </svg>

      <div className="controls">
        <Slider label="Infusionsdauer" value={minutes} min={10} max={480} step={10} unit="min" onChange={setMinutes} />
        <p className="muted small">
          Stützstellen aus den Verlaufskurven der Lehrbücher, dazwischen linear interpoliert. Remifentanil bleibt wegen der Spaltung durch
          unspezifische Esterasen unabhängig von der Infusionsdauer, Fentanyl steigt stetig an.
        </p>
      </div>
    </Figure>
  )
}
