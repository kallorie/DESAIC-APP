import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { DEPTH_ENDPOINTS, hill } from './models/eeg'

/**
 * Die Komponenten der Narkose als getrennte Dosis-Wirkungs-Kurven über dem
 * MAC-Vielfachen: Bewusstlosigkeit, Immobilität, vegetative Blockade und
 * Burst Suppression liegen weit auseinander.
 */

const W = 620
const H = 340
const P = { l: 52, r: 16, t: 20, b: 92 }
const MAC_MAX = 2.5
const COLORS = ['var(--fig-art)', 'var(--fig-ven)', 'var(--fig-cond)', 'var(--violet)']

const de = (v: number, d = 2) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

export default function DepthComponents(props: FigureProps) {
  const [mac, setMac] = useState(1)

  const x = (m: number) => P.l + (m / MAC_MAX) * (W - P.l - P.r)
  const y = (p: number) => H - P.b - p * (H - P.t - P.b)
  const curve = (mac50: number, gamma: number) =>
    Array.from({ length: 121 }, (_, i) => {
      const m = (i / 120) * MAC_MAX
      return `${x(m).toFixed(1)},${y(hill(m, mac50, gamma)).toFixed(1)}`
    }).join(' ')

  return (
    <Figure title="Narkosetiefe ist keine einzige Größe" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Wahrscheinlichkeiten der Endpunkte bei ${de(mac)} MAC`}>
        {[0, 0.25, 0.5, 0.75, 1].map((p) => (
          <g key={p}>
            <line x1={P.l} x2={W - P.r} y1={y(p)} y2={y(p)} className="grid" />
            <text x={P.l - 8} y={y(p) + 4} textAnchor="end" className="tick">
              {Math.round(p * 100)}
            </text>
          </g>
        ))}
        {[0, 0.5, 1, 1.5, 2, 2.5].map((m) => (
          <text key={m} x={x(m)} y={H - P.b + 18} textAnchor="middle" className="tick">
            {de(m, 1)}
          </text>
        ))}
        <text x={(W + P.l) / 2} y={H - P.b + 38} textAnchor="middle" className="axis-label">
          Dosis [MAC-Vielfache]
        </text>
        <text className="axis-label" transform={`translate(14 ${(H - P.b + P.t) / 2}) rotate(-90)`} textAnchor="middle">
          Anteil der Patienten [%]
        </text>

        {DEPTH_ENDPOINTS.map((e, i) => (
          <polyline key={e.id} points={curve(e.mac50, e.gamma)} fill="none" stroke={COLORS[i]} strokeWidth={2.4} />
        ))}

        <line x1={x(mac)} x2={x(mac)} y1={P.t} y2={H - P.b} className="fig-dash" />
        {DEPTH_ENDPOINTS.map((e, i) => (
          <circle key={e.id} cx={x(mac)} cy={y(hill(mac, e.mac50, e.gamma))} r={4.5} fill={COLORS[i]} />
        ))}

        {/* Legende unter der Achse, damit sie die Kurven nicht verdeckt */}
        {DEPTH_ENDPOINTS.map((e, i) => (
          <g key={e.id} transform={`translate(${P.l + (i % 2) * 290} ${H - 42 + Math.floor(i / 2) * 18})`}>
            <line x1={0} x2={22} y1={-4} y2={-4} stroke={COLORS[i]} strokeWidth={2.4} />
            <text x={28} y={0} className="fig-note">
              {e.label}
            </text>
          </g>
        ))}
      </svg>
      <div className="controls">
        <Slider label="Dosis" value={mac} min={0} max={MAC_MAX} step={0.05} unit="MAC" format={(v) => de(v)} onChange={setMac} />
        <div className="readout">
          {DEPTH_ENDPOINTS.map((e) => (
            <div key={e.id}>
              <span className="muted small">{e.short}</span>
              <strong>{Math.round(hill(mac, e.mac50, e.gamma) * 100)} %</strong>
            </div>
          ))}
        </div>
        <p className="muted small">
          Die Kurven gelten für ein volatiles Anästhetikum ohne Opioid. Ein Opioid verschiebt Immobilität und vegetative Blockade
          deutlich nach links, den Bewusstseinsverlust kaum. Darum kann kein einzelner Zahlenwert alle Komponenten abbilden.
        </p>
      </div>
    </Figure>
  )
}
