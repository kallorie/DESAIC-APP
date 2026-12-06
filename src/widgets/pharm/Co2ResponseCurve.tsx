import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { CO2_AWAKE, co2Response, minuteVentilation, steadyStatePaco2 } from './models/opioids'

/**
 * CO2-Antwortkurve unter Opioidwirkung: Rechtsverschiebung und Abflachung,
 * dazu der sich einstellende paCO₂ bei konstanter CO₂-Produktion.
 */

const W = 560
const H = 340
const PAD = { l: 52, r: 18, t: 20, b: 52 }
const X0 = 30
const X1 = 80
const Y_MAX = 28

const de = (v: number, d = 1) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

export default function Co2ResponseCurve(props: FigureProps) {
  const [dose, setDose] = useState(0.5)
  const [asleep, setAsleep] = useState(false)
  const [pain, setPain] = useState(false)

  const cur = co2Response({ opioid: dose, asleep, pain })
  const x = (p: number) => PAD.l + ((p - X0) / (X1 - X0)) * (W - PAD.l - PAD.r)
  const y = (v: number) => H - PAD.b - (Math.min(v, Y_MAX) / Y_MAX) * (H - PAD.t - PAD.b)

  const line = (r: { slope: number; threshold: number }) => {
    const pts: string[] = []
    for (let p = X0; p <= X1; p += 1) {
      const v = minuteVentilation(p, r)
      if (v > Y_MAX) {
        pts.push(`L${x(p).toFixed(1)},${y(Y_MAX).toFixed(1)}`)
        break
      }
      pts.push(`${pts.length === 0 ? 'M' : 'L'}${x(p).toFixed(1)},${y(v).toFixed(1)}`)
    }
    return pts.join('')
  }

  const paco2 = steadyStatePaco2(cur)
  const ve = minuteVentilation(paco2, cur)

  return (
    <Figure title="CO₂-Antwortkurve unter Opioidwirkung" interactive {...props}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="chart"
        role="img"
        aria-label={`CO2-Antwortkurve, Steigung ${de(cur.slope)} Liter pro Minute und Millimeter Quecksilbersäule, Apnoeschwelle ${de(cur.threshold, 0)} Millimeter Quecksilbersäule`}
      >
        {[0, 7, 14, 21, 28].map((v) => (
          <g key={v}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} className="grid" />
            <text x={PAD.l - 8} y={y(v) + 4} textAnchor="end" className="tick">
              {v}
            </text>
          </g>
        ))}
        {[30, 40, 50, 60, 70, 80].map((p) => (
          <g key={p}>
            <line x1={x(p)} x2={x(p)} y1={PAD.t} y2={H - PAD.b} className="grid" />
            <text x={x(p)} y={H - PAD.b + 18} textAnchor="middle" className="tick">
              {p}
            </text>
          </g>
        ))}
        <text x={(W + PAD.l) / 2} y={H - PAD.b + 38} textAnchor="middle" className="axis-label">
          paCO₂ [mmHg]
        </text>
        <text className="axis-label" transform={`translate(15 ${PAD.t + (H - PAD.t - PAD.b) / 2}) rotate(-90)`} textAnchor="middle">
          Atemminutenvolumen [l/min]
        </text>

        {/* Ausgangskurve */}
        <path d={line(CO2_AWAKE)} className="curve-ref" />
        <text x={x(47)} y={y(26)} className="fig-note">
          wach, ohne Opioid
        </text>

        {/* Aktuelle Kurve */}
        <path d={line(cur)} className="curve" />

        {/* Apnoeschwelle */}
        <line x1={x(cur.threshold)} x2={x(cur.threshold)} y1={y(0)} y2={PAD.t} className="guide" />
        <text x={x(cur.threshold) + 6} y={PAD.t + 14} className="fig-value">
          Apnoeschwelle {de(cur.threshold, 0)} mmHg
        </text>

        {/* Arbeitspunkt bei konstanter CO2-Produktion */}
        {Number.isFinite(paco2) && paco2 <= X1 && (
          <g>
            <circle cx={x(paco2)} cy={y(ve)} r="5" className="pt-read" />
            <line x1={x(paco2)} x2={x(paco2)} y1={y(ve)} y2={y(0)} className="reader" strokeDasharray="3 3" />
            <text x={x(paco2) + 8} y={y(ve) - 8} className="fig-value">
              {de(paco2, 0)} mmHg · {de(ve)} l/min
            </text>
          </g>
        )}

        <text x={PAD.l} y={H - 10} className="fig-note">
          Modell: Gerade mit Steigung {de(cur.slope)} l/min je mmHg; der Arbeitspunkt folgt aus konstanter CO₂-Produktion.
        </text>
      </svg>

      <div className="controls">
        <Slider label="Opioidwirkung am Atemzentrum" value={dose * 100} min={0} max={100} step={1} unit="%" onChange={(v) => setDose(v / 100)} />
        <div className="row chips">
          <button className={`chip ${asleep ? 'on' : ''}`} onClick={() => setAsleep(!asleep)} aria-pressed={asleep}>
            Schlaf oder Sedierung
          </button>
          <button className={`chip ${pain ? 'on' : ''}`} onClick={() => setPain(!pain)} aria-pressed={pain}>
            Schmerzreiz
          </button>
        </div>
        <p className="muted small">
          Die Kurve verschiebt sich nach rechts und flacht ab: Das Atemzentrum antwortet erst bei höherem paCO₂ und dann schwächer. Fällt
          der Schmerzreiz weg, etwa nach einer Blockade oder im Aufwachraum, entfällt ein Teil des Atemantriebs.
        </p>
      </div>
    </Figure>
  )
}
