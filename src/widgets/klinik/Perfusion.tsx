import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { co2Gap, CO2_GAP_THRESHOLD, do2, oxygenExtraction, PERFUSION_CASES, venousSaturation } from './models/hemodynamics'
import './intensiv/intensiv.css'

/**
 * Perfusionsmarker aus dem Fick-Prinzip: venöse Sättigung, Extraktionsrate,
 * Sauerstoffangebot und venoarterielle CO₂-Differenz.
 */

const W = 620
const H = 330
const PAD = { l: 58, r: 176, t: 24, b: 50 }
const CO_MIN = 1.5
const CO_MAX = 9

const de = (v: number, d = 0) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

export default function Perfusion(props: FigureProps) {
  const [caseKey, setCaseKey] = useState(PERFUSION_CASES[0].key)
  const c = PERFUSION_CASES.find((p) => p.key === caseKey) ?? PERFUSION_CASES[0]
  const [co, setCo] = useState(c.co)
  const [hb, setHb] = useState(c.hb)
  const [vo2, setVo2] = useState(c.vo2)

  const pick = (key: typeof caseKey) => {
    const next = PERFUSION_CASES.find((p) => p.key === key) ?? PERFUSION_CASES[0]
    setCaseKey(key)
    setCo(next.co)
    setHb(next.hb)
    setVo2(next.vo2)
  }

  const svo2 = venousSaturation(co, hb, vo2, c.sao2)
  const extraction = oxygenExtraction(c.sao2, svo2)
  const delivery = do2(co, hb, c.sao2)
  const gap = co2Gap(co)

  const x = (v: number) => PAD.l + ((v - CO_MIN) / (CO_MAX - CO_MIN)) * (W - PAD.l - PAD.r)
  const clampSat = (v: number) => Math.min(0.9, Math.max(0.2, v))
  const clampGap = (v: number) => Math.min(16, Math.max(0, v))
  const ySat = (v: number) => PAD.t + (1 - (clampSat(v) - 0.2) / 0.7) * (H - PAD.t - PAD.b)
  const yGap = (v: number) => PAD.t + (1 - clampGap(v) / 16) * (H - PAD.t - PAD.b)

  const cos = Array.from({ length: 121 }, (_, i) => CO_MIN + (i * (CO_MAX - CO_MIN)) / 120)
  const satPath = cos.map((v, i) => `${i ? 'L' : 'M'}${x(v).toFixed(1)},${ySat(venousSaturation(v, hb, vo2, c.sao2)).toFixed(1)}`).join('')
  const gapPath = cos.map((v, i) => `${i ? 'L' : 'M'}${x(v).toFixed(1)},${yGap(co2Gap(v)).toFixed(1)}`).join('')

  return (
    <Figure title="Perfusionsmarker: venöse Sättigung und CO₂-Differenz" interactive {...props}>
      <div className="segmented">
        {PERFUSION_CASES.map((p) => (
          <button key={p.key} type="button" className={caseKey === p.key ? 'is-active' : ''} onClick={() => pick(p.key)}>
            {p.label}
          </button>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Herzzeitvolumen ${de(co, 1)} l/min, venöse Sättigung ${de(svo2 * 100)} Prozent, CO2-Differenz ${de(gap, 1)} mmHg`}>
        {[0.3, 0.5, 0.7, 0.9].map((v) => (
          <g key={v}>
            <line x1={PAD.l} x2={W - PAD.r} y1={ySat(v)} y2={ySat(v)} className="grid" />
            <text x={PAD.l - 8} y={ySat(v) + 4} textAnchor="end" className="tick">
              {de(v * 100)}
            </text>
          </g>
        ))}
        {[4, 8, 12, 16].map((v) => (
          <text key={v} x={W - PAD.r + 8} y={yGap(v) + 4} className="tick">
            {v}
          </text>
        ))}
        <text className="axis-label" transform={`translate(14 ${(PAD.t + H - PAD.b) / 2}) rotate(-90)`} textAnchor="middle">
          SvO₂ [%]
        </text>
        <text className="axis-label" transform={`translate(${W - PAD.r + 34} ${(PAD.t + H - PAD.b) / 2}) rotate(-90)`} textAnchor="middle">
          ΔPCO₂ [mmHg]
        </text>

        <line x1={PAD.l} x2={W - PAD.r} y1={ySat(0.65)} y2={ySat(0.65)} className="fig-dash" />
        <text x={PAD.l + 6} y={ySat(0.65) - 6} className="fig-note">
          SvO₂ 65 %
        </text>
        <line x1={PAD.l} x2={W - PAD.r} y1={yGap(CO2_GAP_THRESHOLD)} y2={yGap(CO2_GAP_THRESHOLD)} stroke="var(--fig-cond)" strokeWidth="1.2" strokeDasharray="3 3" />
        <text x={W - PAD.r - 6} y={yGap(CO2_GAP_THRESHOLD) - 6} textAnchor="end" className="fig-note">
          ΔPCO₂ 6 mmHg
        </text>

        <path d={satPath} className="fig-art" />
        <path d={gapPath} className="fig-ven" />
        <line x1={x(co)} x2={x(co)} y1={PAD.t} y2={H - PAD.b} stroke="var(--fig-line)" strokeWidth="1.2" />
        <circle cx={x(co)} cy={ySat(svo2)} r="4.5" fill="var(--fig-art)" />
        <circle cx={x(co)} cy={yGap(gap)} r="4.5" fill="var(--fig-ven)" />

        {[2, 3, 4, 5, 6, 7, 8, 9].map((v) => (
          <text key={v} x={x(v)} y={H - PAD.b + 18} textAnchor="middle" className="tick">
            {v}
          </text>
        ))}
        <text x={(PAD.l + W - PAD.r) / 2} y={H - 10} textAnchor="middle" className="axis-label">
          Herzzeitvolumen [l/min]
        </text>
        <line x1={PAD.l} x2={W - PAD.r} y1={H - PAD.b} y2={H - PAD.b} stroke="var(--fig-line)" strokeWidth="1.2" />

        <g transform={`translate(${W - PAD.r + 58} ${PAD.t + 10})`}>
          <line x1="0" x2="20" y1="-4" y2="-4" stroke="var(--fig-art)" strokeWidth="2.6" />
          <text x="0" y="12" className="fig-label">
            SvO₂
          </text>
          <line x1="0" x2="20" y1="34" y2="34" stroke="var(--fig-ven)" strokeWidth="2.6" />
          <text x="0" y="50" className="fig-label">
            ΔPCO₂
          </text>
          <text x="0" y="84" className="fig-note">
            Laktat
          </text>
          <text x="0" y="102" className="fig-value">
            {de(c.lactate, 1)} mmol/l
          </text>
        </g>
      </svg>

      <div className="readout">
        <div>
          <span className="muted small">gemischtvenöse Sättigung</span>
          <strong>{de(svo2 * 100)} %</strong>
        </div>
        <div>
          <span className="muted small">Extraktionsrate</span>
          <strong>{de(extraction * 100)} %</strong>
        </div>
        <div>
          <span className="muted small">Sauerstoffangebot</span>
          <strong>{de(delivery)} ml/min</strong>
        </div>
        <div>
          <span className="muted small">venoarterielle CO₂-Differenz</span>
          <strong>{de(gap, 1)} mmHg</strong>
        </div>
      </div>

      <div className="controls">
        <p className="small">{c.hint}</p>
        <Slider label="Herzzeitvolumen" value={co} min={1.5} max={9} step={0.1} unit="l/min" format={(v) => de(v, 1)} onChange={setCo} />
        <Slider label="Hämoglobin" value={hb} min={5} max={16} step={0.5} unit="g/dl" format={(v) => de(v, 1)} onChange={setHb} />
        <Slider label="Sauerstoffverbrauch VO₂" value={vo2} min={120} max={500} step={10} unit="ml/min" onChange={setVo2} />
        <p className="muted small">
          Fick-Prinzip ohne den gelösten Anteil, arterielle Sättigung {de(c.sao2 * 100)} %. Die zentralvenöse Sättigung liegt im
          Schock meist etwa 5 Prozentpunkte über der gemischtvenösen.
        </p>
      </div>
    </Figure>
  )
}
