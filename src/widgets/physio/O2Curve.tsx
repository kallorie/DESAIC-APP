import Figure, { type FigureProps } from '../../components/Figure'
import { useMemo, useState } from 'react'
import Slider from '../Slider'
import { MMHG_PER_KPA, NORMAL, p50, saturation, type Conditions } from './models/physiology'

const W = 560
const H = 340
const PAD = { l: 48, r: 16, t: 16, b: 44 }
const MAX_MMHG = 105

const de = (v: number, d = 1) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

/** Interactive O2-Hb dissociation curve with Bohr effect, temperature and HbF. */
export default function O2Curve(props: FigureProps) {
  const [pH, setPH] = useState(7.4)
  const [tempC, setTemp] = useState(37)
  const [pco2Kpa, setPco2] = useState(5.3)
  const [hbf, setHbf] = useState(false)
  const [kpa, setKpa] = useState(true)
  const [readKpa, setRead] = useState(5.3)

  const cond: Conditions = { pH, tempC, pco2: pco2Kpa * MMHG_PER_KPA, p50Factor: hbf ? 19 / 26.8 : 1 }
  const x = (mmHg: number) => PAD.l + (mmHg / MAX_MMHG) * (W - PAD.l - PAD.r)
  const y = (s: number) => H - PAD.b - s * (H - PAD.t - PAD.b)

  const path = (c: Conditions) => {
    let d = ''
    for (let p = 0; p <= MAX_MMHG; p += 0.5) d += `${p === 0 ? 'M' : 'L'}${x(p).toFixed(1)},${y(saturation(p, c)).toFixed(1)}`
    return d
  }
  const normalPath = useMemo(() => path(NORMAL), [])
  const curPath = path(cond)
  const p50Now = p50(cond)
  const p50Norm = p50(NORMAL)
  const shift = p50Now - p50Norm
  const readMm = readKpa * MMHG_PER_KPA
  const sNow = saturation(readMm, cond)
  const sNorm = saturation(readMm, NORMAL)

  const fmtP = (mm: number) => (kpa ? `${de(mm / MMHG_PER_KPA)} kPa` : `${de(mm, 0)} mmHg`)
  const ticks = kpa ? [0, 2, 4, 6, 8, 10, 12, 14] : [0, 20, 40, 60, 80, 100]
  const reset = () => { setPH(7.4); setTemp(37); setPco2(5.3); setHbf(false) }

  return (
    <Figure title="Sauerstoffbindungskurve" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Sauerstoffbindungskurve, P50 ${fmtP(p50Now)}`}>
        {/* grid */}
        {[0, 0.25, 0.5, 0.75, 1].map((s) => (
          <g key={s}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(s)} y2={y(s)} className="grid" />
            <text x={PAD.l - 8} y={y(s) + 4} textAnchor="end" className="tick">{s * 100}</text>
          </g>
        ))}
        {ticks.map((t) => {
          const mm = kpa ? t * MMHG_PER_KPA : t
          return mm <= MAX_MMHG ? (
            <g key={t}>
              <line x1={x(mm)} x2={x(mm)} y1={PAD.t} y2={H - PAD.b} className="grid" />
              <text x={x(mm)} y={H - PAD.b + 18} textAnchor="middle" className="tick">{t}</text>
            </g>
          ) : null
        })}
        <text x={(W + PAD.l) / 2} y={H - 6} textAnchor="middle" className="axis-label">PO₂ ({kpa ? 'kPa' : 'mmHg'})</text>
        <text x={14} y={(H - PAD.b) / 2} textAnchor="middle" className="axis-label" transform={`rotate(-90 14 ${(H - PAD.b) / 2})`}>SO₂ (%)</text>

        {/* P50 markers */}
        <line x1={PAD.l} x2={x(p50Now)} y1={y(0.5)} y2={y(0.5)} className="guide" />
        <line x1={x(p50Now)} x2={x(p50Now)} y1={y(0.5)} y2={H - PAD.b} className="guide" />

        <path d={normalPath} className="curve-ref" />
        <path d={curPath} className="curve" />

        {/* typical arterial and mixed venous points on the normal curve */}
        <circle cx={x(100)} cy={y(saturation(100, NORMAL))} r={4} className="pt-art" />
        <text x={x(100) - 6} y={y(saturation(100, NORMAL)) + 18} textAnchor="end" className="tick">a</text>
        <circle cx={x(40)} cy={y(saturation(40, NORMAL))} r={4} className="pt-ven" />
        <text x={x(40) + 8} y={y(saturation(40, NORMAL)) + 14} className="tick">v̄</text>

        {/* reading line */}
        <line x1={x(readMm)} x2={x(readMm)} y1={PAD.t} y2={H - PAD.b} className="reader" />
        <circle cx={x(readMm)} cy={y(sNow)} r={5} className="pt-read" />
      </svg>

      <div className="readout">
        <div>
          <span className="muted small">P50</span>
          <strong>{fmtP(p50Now)}</strong>
          <span className={`small ${Math.abs(shift) < 0.3 ? 'muted' : shift > 0 ? 'right' : 'left'}`}>
            {Math.abs(shift) < 0.3 ? 'normal' : shift > 0 ? 'Rechtsverschiebung' : 'Linksverschiebung'}
          </span>
        </div>
        <div>
          <span className="muted small">SO₂ bei {fmtP(readMm)}</span>
          <strong>{de(sNow * 100)} %</strong>
          <span className="muted small">normal: {de(sNorm * 100)} %</span>
        </div>
      </div>

      <div className="controls">
        <Slider label="Ablesen bei PO₂" value={readKpa} min={0.5} max={14} step={0.1} format={(v) => fmtP(v * MMHG_PER_KPA)} onChange={setRead} />
        <Slider label="pH" value={pH} min={7.0} max={7.7} step={0.01} format={(v) => de(v, 2)} onChange={setPH} />
        <Slider label="PCO₂" value={pco2Kpa} min={2.5} max={12} step={0.1} format={(v) => fmtP(v * MMHG_PER_KPA)} onChange={setPco2} />
        <Slider label="Temperatur" value={tempC} min={30} max={42} step={0.5} unit="°C" format={(v) => de(v)} onChange={setTemp} />
        <div className="row">
          <label className="check"><input type="checkbox" checked={hbf} onChange={(e) => setHbf(e.target.checked)} /> Fetales Hb (HbF)</label>
          <label className="check"><input type="checkbox" checked={kpa} onChange={(e) => setKpa(e.target.checked)} /> kPa statt mmHg</label>
          <button className="btn small secondary" onClick={reset}>Normalwerte</button>
        </div>
      </div>
      <p className="muted small">
        Gestrichelt: Normalkurve (pH 7,40, 37 °C, PCO₂ 5,3 kPa). Modell nach Severinghaus; Punkte a und v̄ markieren typische arterielle und
        gemischtvenöse Werte.
      </p>
    </Figure>
  )
}
