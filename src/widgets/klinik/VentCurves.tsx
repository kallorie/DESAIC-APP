import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { predictedBodyWeight, simulateBreath } from './models/ventilation'
import './intensiv/intensiv.css'

/**
 * Druck- und Flusskurve am Beatmungsgerät im Einkompartimentmodell:
 * volumen- gegen druckkontrolliert, mit Driving Pressure, Auto-PEEP und
 * mechanischer Leistung.
 */

const W = 560
const PAD = { l: 52, r: 14 }
const P_TOP = 14
const P_H = 150
const F_TOP = P_TOP + P_H + 34
const F_H = 110
const H = F_TOP + F_H + 34

const de = (v: number, d = 0) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

export default function VentCurves(props: FigureProps) {
  const [mode, setMode] = useState<'vc' | 'pc'>('vc')
  const [height, setHeight] = useState(175)
  const [sex, setSex] = useState<'m' | 'w'>('m')
  const [vtKg, setVtKg] = useState(6)
  const [pinsp, setPinsp] = useState(14)
  const [peep, setPeep] = useState(8)
  const [compliance, setCompliance] = useState(35)
  const [resistance, setResistance] = useState(12)
  const [rate, setRate] = useState(18)

  const pbw = predictedBodyWeight(height, sex)
  const r = simulateBreath({ mode, vt: vtKg * pbw, pinsp, peep, compliance, resistance, rate })
  const cycle = 60 / rate
  const pts = [...r.points, ...r.points.slice(1).map((p) => ({ ...p, t: p.t + cycle }))]
  const tMax = 2 * cycle

  const x = (t: number) => PAD.l + (t / tMax) * (W - PAD.l - PAD.r)
  const pMax = 50
  const yP = (p: number) => P_TOP + P_H - (Math.min(p, pMax) / pMax) * P_H
  const fMax = 1.2
  const yF = (f: number) => F_TOP + F_H / 2 - (Math.max(-fMax, Math.min(fMax, f)) / fMax) * (F_H / 2)
  const pathP = pts.map((p, i) => `${i ? 'L' : 'M'}${x(p.t).toFixed(1)},${yP(p.p).toFixed(1)}`).join('')
  const pathF = pts.map((p, i) => `${i ? 'L' : 'M'}${x(p.t).toFixed(1)},${yF(p.flow).toFixed(1)}`).join('')

  const vtPerKg = r.vt / pbw
  const warn: string[] = []
  if (r.pplat > 30) warn.push('Plateaudruck über 30 cmH₂O')
  if (r.drivingPressure > 15) warn.push('Driving Pressure über 15 cmH₂O')
  if (vtPerKg > 8) warn.push('Tidalvolumen über 8 ml/kg ideales Körpergewicht')
  if (r.autoPeep > 1) warn.push('unvollständige Exspiration mit intrinsischem PEEP')

  return (
    <Figure title="Druck- und Flusskurve unter Beatmung" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Spitzendruck ${de(r.ppeak)}, Plateau ${de(r.pplat)} cmH2O`}>
        {[0, 10, 20, 30, 40, 50].map((v) => (
          <g key={v}>
            <line x1={PAD.l} x2={W - PAD.r} y1={yP(v)} y2={yP(v)} className="grid" />
            <text x={PAD.l - 8} y={yP(v) + 4} textAnchor="end" className="tick">
              {v}
            </text>
          </g>
        ))}
        <text className="axis-label" transform={`translate(14 ${P_TOP + P_H / 2}) rotate(-90)`} textAnchor="middle">
          Paw [cmH₂O]
        </text>
        <line x1={PAD.l} x2={W - PAD.r} y1={yP(30)} y2={yP(30)} className="fig-dash" />
        <text x={W - PAD.r} y={yP(30) - 4} textAnchor="end" className="fig-note">
          Plateau-Grenze 30
        </text>
        <path d={pathP} className="fig-art" />
        {mode === 'vc' && (
          <g>
            <text x={x(cycle / 3 - 0.2) - 6} y={yP(r.ppeak) - 6} textAnchor="end" className="fig-value">
              Ppeak {de(r.ppeak)}
            </text>
            <text x={x(cycle / 3) + 6} y={yP(r.pplat) - 6} className="fig-value">
              Pplat {de(r.pplat)}
            </text>
          </g>
        )}
        {/* Driving Pressure als Klammer */}
        <line x1={x(cycle * 0.55)} x2={x(cycle * 0.55)} y1={yP(r.pplat)} y2={yP(peep + r.autoPeep)} stroke="var(--fig-ven)" strokeWidth={2} />
        <text x={x(cycle * 0.55) + 6} y={(yP(r.pplat) + yP(peep)) / 2 + 4} className="fig-label" style={{ fill: 'var(--fig-ven)' }}>
          ΔP {de(r.drivingPressure)}
        </text>
        <text x={x(cycle * 0.8)} y={yP(peep) - 6} className="fig-note">
          PEEP {de(peep)}
        </text>

        {[-1, 0, 1].map((v) => (
          <g key={v}>
            <line x1={PAD.l} x2={W - PAD.r} y1={yF(v)} y2={yF(v)} className={v === 0 ? 'fig-line' : 'grid'} />
            <text x={PAD.l - 8} y={yF(v) + 4} textAnchor="end" className="tick">
              {de(v * 60)}
            </text>
          </g>
        ))}
        <text className="axis-label" transform={`translate(14 ${F_TOP + F_H / 2}) rotate(-90)`} textAnchor="middle">
          Flow [l/min]
        </text>
        <path d={pathF} className="fig-ven" />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].filter((s) => s <= tMax).map((s) => (
          <text key={s} x={x(s)} y={H - 12} textAnchor="middle" className="tick">
            {s}
          </text>
        ))}
        <text x={W - PAD.r} y={H - 12} textAnchor="end" className="axis-label">
          t [s]
        </text>
        {r.autoPeep > 1 && (
          <text x={x(cycle) - 4} y={yF(-0.4) - 6} textAnchor="end" className="fig-value">
            Flow erreicht nicht null
          </text>
        )}
      </svg>

      <div className="readout">
        <div>
          <span className="muted small">Tidalvolumen</span>
          <strong>
            {de(r.vt)} ml · {de(vtPerKg, 1)} ml/kg
          </strong>
        </div>
        <div>
          <span className="muted small">Driving Pressure</span>
          <strong>{de(r.drivingPressure, 1)} cmH₂O</strong>
        </div>
        <div>
          <span className="muted small">Auto-PEEP</span>
          <strong>{de(r.autoPeep, 1)} cmH₂O</strong>
        </div>
        <div>
          <span className="muted small">Mechanische Leistung</span>
          <strong>{de(r.mechanicalPower, 1)} J/min</strong>
        </div>
      </div>

      <div className="controls">
        <div className="row">
          <button className={`btn ${mode === 'vc' ? '' : 'secondary'}`} onClick={() => setMode('vc')}>
            volumenkontrolliert
          </button>
          <button className={`btn ${mode === 'pc' ? '' : 'secondary'}`} onClick={() => setMode('pc')}>
            druckkontrolliert
          </button>
          <button className="btn secondary" onClick={() => setSex(sex === 'm' ? 'w' : 'm')}>
            {sex === 'm' ? 'männlich' : 'weiblich'}, ideales KG {de(pbw)} kg
          </button>
        </div>
        <Slider label="Körpergröße" value={height} min={150} max={200} step={1} unit="cm" onChange={setHeight} />
        {mode === 'vc' ? (
          <Slider label="Tidalvolumen" value={vtKg} min={4} max={12} step={0.5} unit="ml/kg" onChange={setVtKg} format={(v) => de(v, 1)} />
        ) : (
          <Slider label="Inspirationsdruck über PEEP" value={pinsp} min={5} max={30} step={1} unit="cmH₂O" onChange={setPinsp} />
        )}
        <Slider label="PEEP" value={peep} min={0} max={20} step={1} unit="cmH₂O" onChange={setPeep} />
        <Slider label="Compliance" value={compliance} min={10} max={80} step={1} unit="ml/cmH₂O" onChange={setCompliance} />
        <Slider label="Resistance" value={resistance} min={5} max={40} step={1} unit="cmH₂O·s/l" onChange={setResistance} />
        <Slider label="Atemfrequenz" value={rate} min={8} max={35} step={1} unit="/min" onChange={setRate} />
        <p className="muted small">
          {warn.length ? `Außerhalb der lungenprotektiven Grenzen: ${warn.join(', ')}.` : 'Alle Werte innerhalb der lungenprotektiven Grenzen.'} Modell:
          eine Kammer mit linearer Compliance und Resistance, I:E 1:2; reale Lungen sind inhomogen, die Grafik zeigt die Richtung der
          Effekte, nicht exakte Werte.
        </p>
      </div>
    </Figure>
  )
}
