import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { maintenance421 } from './models/pd'

/**
 * Erhaltungsbedarf nach der 4-2-1-Regel gegenüber der heute empfohlenen
 * intraoperativen Basisinfusion von 10 ml/kg/h isotoner, balancierter
 * Lösung mit 1–2 % Glukose in der ersten Stunde.
 */

const W = 600
const H = 300
const PAD = { l: 56, r: 24, t: 20, b: 46 }
const KMAX = 40
const YMAX = 400
const de = (v: number) => v.toLocaleString('de-DE', { maximumFractionDigits: 0 })

export default function PdFluidPlan(props: FigureProps) {
  const [kg, setKg] = useState(12)
  const x = (k: number) => PAD.l + (k / KMAX) * (W - PAD.l - PAD.r)
  const y = (v: number) => H - PAD.b - (v / YMAX) * (H - PAD.t - PAD.b)
  const ks = Array.from({ length: KMAX * 2 + 1 }, (_, i) => i / 2)
  const m = maintenance421(kg)
  return (
    <Figure title="Intraoperative Basisinfusion" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Bei ${kg} kg: 4-2-1-Regel ${de(m)} ml/h, 10 ml/kg/h ${de(10 * kg)} ml/h`}>
        {[0, 100, 200, 300, 400].map((v) => (
          <g key={v}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} className="grid" />
            <text x={PAD.l - 8} y={y(v) + 4} textAnchor="end" className="tick">
              {v}
            </text>
          </g>
        ))}
        {[0, 10, 20, 30, 40].map((k) => (
          <text key={k} x={x(k)} y={H - PAD.b + 18} textAnchor="middle" className="tick">
            {k}
          </text>
        ))}
        <text x={(PAD.l + W - PAD.r) / 2} y={H - 8} textAnchor="middle" className="axis-label">
          Körpergewicht [kg]
        </text>
        <text className="axis-label" transform={`translate(14 ${(PAD.t + H - PAD.b) / 2}) rotate(-90)`} textAnchor="middle">
          Infusionsrate [ml/h]
        </text>
        <polyline className="fig-art" points={ks.map((k) => `${x(k)},${y(10 * k)}`).join(' ')} />
        <polyline className="fig-ven" points={ks.map((k) => `${x(k)},${y(maintenance421(k))}`).join(' ')} />
        <text x={x(34)} y={y(10 * 34) - 8} className="fig-label" textAnchor="end">
          10 ml/kg/h (1. Stunde)
        </text>
        <text x={x(38)} y={y(maintenance421(38)) + 18} className="fig-label" textAnchor="end">
          4-2-1-Regel
        </text>
        <line x1={x(kg)} x2={x(kg)} y1={PAD.t} y2={H - PAD.b} className="fig-dash" />
        <circle cx={x(kg)} cy={y(10 * kg)} r="4.5" fill="var(--fig-art)" />
        <circle cx={x(kg)} cy={y(m)} r="4.5" fill="var(--fig-ven)" />
      </svg>
      <div className="controls">
        <Slider label="Körpergewicht" value={kg} min={2} max={40} step={1} unit="kg" onChange={setKg} />
      </div>
      <div className="readout">
        <div>
          <span className="muted small">4-2-1-Regel (Holliday-Segar)</span>
          <strong>{de(m)} ml/h</strong>
          <span className="muted small">Erhaltungsbedarf, ursprünglich hypotone Lösung</span>
        </div>
        <div>
          <span className="muted small">Intraoperativ, 1. Stunde</span>
          <strong>{de(10 * kg)} ml/h</strong>
          <span className="muted small">isoton, balanciert, 1–2 % Glukose; danach nach Bedarf</span>
        </div>
      </div>
    </Figure>
  )
}
