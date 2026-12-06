import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Zeit bis zur Desaturation nach Apnoebeginn, nach Altersgruppe.
 * Zeiten bis SpO₂ 90 % nach Präoxygenierung angelehnt an Patel et al. 1994
 * und Benumof 1997; der Kurvenverlauf ist eine logistische Näherung.
 */

const W = 600
const H = 320
const PAD = { l: 52, r: 20, t: 22, b: 44 }
const TMAX = 10 // min

const GROUPS = [
  { key: 'ng', label: 'Neugeborenes', t90: 1.2, color: 'var(--fig-art)' },
  { key: 'sg', label: 'Säugling < 6 Mo', t90: 1.6, color: 'var(--fig-cond)' },
  { key: 'kk', label: 'Kind 2–5 J', t90: 2.7, color: 'var(--fig-ven)' },
  { key: 'er', label: 'Erwachsener', t90: 8, color: 'var(--fig-line)' },
]

function spo2(t: number, t90: number) {
  const w = t90 * 0.12
  const t70 = t90 + w * Math.log(6.5)
  return Math.max(25, 100 - 75 / (1 + Math.exp(-(t - t70) / w)))
}

export default function PdDesaturation(props: FigureProps) {
  const [preox, setPreox] = useState(true)
  const f = preox ? 1 : 0.22
  const x = (t: number) => PAD.l + (t / TMAX) * (W - PAD.l - PAD.r)
  const y = (s: number) => PAD.t + ((100 - s) / 80) * (H - PAD.t - PAD.b)
  return (
    <Figure title="Apnoetoleranz nach Alter" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Sauerstoffsättigung über die Zeit nach Apnoebeginn für verschiedene Altersgruppen">
        {[100, 90, 80, 60, 40, 20].map((s) => (
          <g key={s}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(s)} y2={y(s)} className={s === 90 ? 'fig-dash' : 'grid'} />
            <text x={PAD.l - 8} y={y(s) + 4} textAnchor="end" className="tick">
              {s}
            </text>
          </g>
        ))}
        {[0, 2, 4, 6, 8, 10].map((t) => (
          <text key={t} x={x(t)} y={H - PAD.b + 18} textAnchor="middle" className="tick">
            {t}
          </text>
        ))}
        <text x={(PAD.l + W - PAD.r) / 2} y={H - 6} textAnchor="middle" className="axis-label">
          Zeit nach Apnoebeginn [min]
        </text>
        <text className="axis-label" transform={`translate(14 ${(PAD.t + H - PAD.b) / 2}) rotate(-90)`} textAnchor="middle">
          SpO₂ [%]
        </text>
        {GROUPS.map((g) => {
          const t90 = g.t90 * f
          const pts = Array.from({ length: 121 }, (_, i) => (i / 120) * TMAX).map((t) => `${x(t)},${y(spo2(t, t90))}`)
          return (
            <g key={g.key}>
              <polyline points={pts.join(' ')} fill="none" stroke={g.color} strokeWidth="2.4" />
              <circle cx={x(t90)} cy={y(90)} r="3.5" fill={g.color} />
            </g>
          )
        })}
        {/* Legende im freien Bereich rechts unten */}
        {GROUPS.map((g, i) => (
          <g key={`leg-${g.key}`}>
            <line x1={x(5.4)} x2={x(5.9)} y1={y(54 - i * 7)} y2={y(54 - i * 7)} stroke={g.color} strokeWidth="2.4" />
            <text x={x(6.05)} y={y(54 - i * 7) + 4} className="fig-label" style={{ fill: g.color }}>
              {g.label}
            </text>
          </g>
        ))}
      </svg>
      <div className="controls">
        <div className="segmented">
          <button className={preox ? 'is-active' : ''} onClick={() => setPreox(true)}>
            nach Präoxygenierung
          </button>
          <button className={preox ? '' : 'is-active'} onClick={() => setPreox(false)}>
            ohne Präoxygenierung (Raumluft)
          </button>
        </div>
        <p className="muted small">
          Punkte markieren SpO₂ 90 %. Näherung: Die Zeiten hängen von FRC, Sauerstoffverbrauch, Hämoglobin und Atemwegsoffenheit ab und
          streuen individuell stark.
        </p>
      </div>
    </Figure>
  )
}
