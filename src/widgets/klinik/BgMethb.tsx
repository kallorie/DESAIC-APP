import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { methemoglobinemia } from './models/begleit'

/**
 * Methämoglobinämie: fraktionelle Sättigung und Sauerstoffgehalt fallen mit dem
 * Methämoglobinanteil, die Anzeige des Pulsoxymeters bleibt bei etwa 85 % stehen.
 */

const X0 = 70
const W = 420
const Y0 = 200
const H = 160
const sx = (m: number) => X0 + (m / 80) * W
const sy = (s: number) => Y0 - ((s - 20) / 80) * H
const fmt = (v: number, d = 0) => v.toLocaleString('de-DE', { maximumFractionDigits: d, minimumFractionDigits: d })

export default function BgMethb(props: FigureProps) {
  const [m, setM] = useState(25)
  const [hb, setHb] = useState(13)
  const r = methemoglobinemia(m, hb)
  const xs = Array.from({ length: 81 }, (_, i) => i)
  const path = (f: (x: number) => number) => xs.map((x, i) => `${i ? 'L' : 'M'}${sx(x)},${sy(f(x))}`).join(' ')
  const tone = r.stage === 'unauffällig' ? 'var(--brand)' : r.stage === 'Zyanose' ? 'var(--fig-cond)' : 'var(--bad)'
  return (
    <Figure title="Methämoglobinämie: Pulsoxymetrie und Sauerstoffgehalt" interactive {...props}>
      <svg viewBox="0 0 720 250" className="chart" role="img" aria-label={`Methämoglobin ${m} %, SpO₂ ${fmt(r.spo2)} %, fraktionelle Sättigung ${fmt(r.fractionalO2Hb)} %`}>
        <line x1={X0} x2={X0 + W} y1={Y0} y2={Y0} stroke="var(--fig-line)" />
        <line x1={X0} x2={X0} y1={Y0} y2={Y0 - H} stroke="var(--fig-line)" />
        {[0, 20, 40, 60, 80].map((v) => (
          <text key={v} x={sx(v)} y={Y0 + 16} textAnchor="middle" className="fig-note">
            {v}
          </text>
        ))}
        {[20, 40, 60, 80, 100].map((v) => (
          <text key={v} x={X0 - 8} y={sy(v) + 4} textAnchor="end" className="fig-note">
            {v}
          </text>
        ))}
        <text x={X0 + W / 2} y={Y0 + 36} textAnchor="middle" className="fig-label">
          Methämoglobin [%]
        </text>
        <text x={18} y={Y0 - H / 2} textAnchor="middle" className="fig-label" transform={`rotate(-90 18 ${Y0 - H / 2})`}>
          Sättigung [%]
        </text>
        <path d={path((x) => methemoglobinemia(x, hb).spo2)} fill="none" stroke="var(--fig-ven)" strokeWidth={2.5} />
        <path d={path((x) => methemoglobinemia(x, hb).fractionalO2Hb)} fill="none" stroke="var(--fig-art)" strokeWidth={2.5} />
        <line x1={sx(m)} x2={sx(m)} y1={Y0} y2={Y0 - H} stroke="var(--fig-line)" strokeDasharray="4 3" />
        <circle cx={sx(m)} cy={sy(r.spo2)} r={5} fill="var(--fig-ven)" />
        <circle cx={sx(m)} cy={sy(r.fractionalO2Hb)} r={5} fill="var(--fig-art)" />
        <text x={520} y={50} className="fig-label" style={{ fill: 'var(--fig-ven)' }}>
          SpO₂ (Pulsoxymeter) {fmt(r.spo2)} %
        </text>
        <text x={520} y={74} className="fig-label" style={{ fill: 'var(--fig-art)' }}>
          O₂Hb (Kooxymetrie) {fmt(r.fractionalO2Hb)} %
        </text>
        <text x={520} y={104} className="fig-note">
          CaO₂ {fmt(r.cao2, 1)} ml/dl
        </text>
        <text x={520} y={136} className="fig-value" style={{ fontSize: 17, fill: tone }}>
          {r.stage}
        </text>
        <text x={520} y={160} className="fig-note">
          {r.treat ? 'Methylenblau 1–2 mg/kg i.v.' : 'Auslöser absetzen, O₂'}
        </text>
        <text x={520} y={178} className="fig-note">
          {r.treat ? 'bei G6PD-Mangel: Ascorbinsäure,' : ''}
        </text>
        <text x={520} y={194} className="fig-note">
          {r.treat ? 'Austauschtransfusion' : ''}
        </text>
      </svg>
      <div className="controls">
        <Slider label="Methämoglobinanteil" min={0} max={80} step={1} value={m} onChange={setM} format={(v) => `${v} %`} />
        <Slider label="Hämoglobin" min={6} max={18} step={0.5} value={hb} onChange={setHb} format={(v) => `${fmt(v, 1)} g/dl`} />
        <p className="muted small">
          Methämoglobin absorbiert beide Wellenlängen des Pulsoxymeters etwa gleich stark; die Anzeige nähert sich deshalb 85 %, gleich wie hoch
          der Anteil ist. Nur die Kooxymetrie misst die tatsächliche Oxyhämoglobinfraktion. Eine Anämie verstärkt die Gewebehypoxie bei gleichem
          Methämoglobinanteil. Die Kurve des Pulsoxymeters ist eine Annäherung.
        </p>
      </div>
    </Figure>
  )
}
