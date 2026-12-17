import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { alpha2Response } from './models/vegetativ'

/** Biphasische Kreislaufreaktion nach einem α₂-Agonisten: periphere Vasokonstriktion, dann zentrale Sympathikolyse. */

const X0 = 70
const W = 470
const Y0 = 200
const H = 160
const T = 45
const sx = (m: number) => X0 + (m / T) * W
const sy = (v: number) => Y0 - ((v - 30) / 100) * H
const fmt = (v: number) => v.toLocaleString('de-DE', { maximumFractionDigits: 0 })

export default function Alpha2Response(props: FigureProps) {
  const [dose, setDose] = useState(2)
  const [fast, setFast] = useState(true)
  const [t, setT] = useState(5)
  const ms = Array.from({ length: T + 1 }, (_, i) => i)
  const path = (f: (m: number) => number) => ms.map((m, i) => `${i ? 'L' : 'M'}${sx(m)},${sy(f(m))}`).join(' ')
  const r = alpha2Response(dose, t, fast)
  return (
    <Figure title="α₂-Agonisten: biphasische Kreislaufwirkung" interactive {...props}>
      <div className="chips row">
        <button type="button" className={`chip ${fast ? 'on' : ''}`} onClick={() => setFast(true)}>
          Bolus über 1 min
        </button>
        <button type="button" className={`chip ${!fast ? 'on' : ''}`} onClick={() => setFast(false)}>
          langsam über 10–15 min
        </button>
      </div>
      <svg viewBox="0 0 720 240" className="chart" role="img" aria-label={`MAD ${fmt(r.map)} mmHg, Herzfrequenz ${fmt(r.hr)} pro Minute nach ${t} Minuten`}>
        <line x1={X0} x2={X0 + W} y1={Y0} y2={Y0} stroke="var(--fig-line)" />
        <line x1={X0} x2={X0} y1={Y0} y2={Y0 - H} stroke="var(--fig-line)" />
        {[0, 15, 30, 45].map((v) => (
          <text key={v} x={sx(v)} y={Y0 + 16} textAnchor="middle" className="fig-note">
            {v}
          </text>
        ))}
        {[40, 60, 80, 100, 120].map((v) => (
          <text key={v} x={X0 - 8} y={sy(v) + 4} textAnchor="end" className="fig-note">
            {v}
          </text>
        ))}
        <text x={X0 + W / 2} y={Y0 + 34} textAnchor="middle" className="fig-label">
          Zeit nach Gabe [min]
        </text>
        <line x1={X0} x2={X0 + W} y1={sy(85)} y2={sy(85)} stroke="var(--fig-line)" strokeDasharray="4 3" />
        <path d={path((m) => alpha2Response(dose, m, fast).map)} fill="none" stroke="var(--fig-art)" strokeWidth={2.5} />
        <path d={path((m) => alpha2Response(dose, m, fast).hr)} fill="none" stroke="var(--fig-ven)" strokeWidth={2.5} />
        <line x1={sx(t)} x2={sx(t)} y1={Y0} y2={Y0 - H} stroke="var(--fig-line)" strokeDasharray="3 3" />
        <circle cx={sx(t)} cy={sy(r.map)} r={5} fill="var(--fig-art)" />
        <circle cx={sx(t)} cy={sy(r.hr)} r={5} fill="var(--fig-ven)" />
        <text x={565} y={54} className="fig-label" style={{ fill: 'var(--fig-art)' }}>
          MAD {fmt(r.map)} mmHg
        </text>
        <text x={565} y={78} className="fig-label" style={{ fill: 'var(--fig-ven)' }}>
          HF {fmt(r.hr)}/min
        </text>
        <text x={565} y={108} className="fig-note">
          Phase:
        </text>
        <text x={565} y={126} className="fig-value" style={{ fontSize: 15 }}>
          {r.phase}
        </text>
      </svg>
      <div className="controls">
        <Slider label="Dosis" min={0} max={3} step={0.5} value={dose} onChange={setDose} format={(v) => `${v.toLocaleString('de-DE')} µg/kg`} />
        <Slider label="Zeit nach Gabe" min={0} max={T} step={1} value={t} onChange={setT} format={(v) => `${v} min`} />
        <p className="muted small">
          Ein rascher Bolus erreicht zuerst die α₂B-Rezeptoren der Gefäßmuskulatur und steigert kurz den Blutdruck, bevor die zentrale
          Sympathikolyse über α₂A im Locus caeruleus Blutdruck und Herzfrequenz senkt. Langsame Gabe lässt den Druckanstieg weitgehend
          entfallen. Stark vereinfachtes Lehrmodell mit Ausgangswerten von 85 mmHg und 75/min.
        </p>
      </div>
    </Figure>
  )
}
