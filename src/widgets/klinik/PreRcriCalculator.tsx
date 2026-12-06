import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { RCRI_ITEMS, de, rcriRisk } from './models/prepacu'

/**
 * Revised Cardiac Risk Index nach Lee: sechs gleich gewichtete Faktoren,
 * daraus das Risiko eines schweren kardialen Ereignisses (MACE).
 */

const W = 560
const H = 240
const PAD = { l: 56, r: 16, t: 24, b: 46 }
const STEPS = [0, 1, 2, 3]

export default function PreRcriCalculator(props: FigureProps) {
  const [on, setOn] = useState<boolean[]>(RCRI_ITEMS.map(() => false))
  const points = on.filter(Boolean).length
  const risk = rcriRisk(points)
  const pw = W - PAD.l - PAD.r
  const ph = H - PAD.t - PAD.b
  const bw = 70
  const gap = (pw - STEPS.length * bw) / (STEPS.length + 1)
  const y = (v: number) => PAD.t + ph - (v / 12) * ph
  const active = Math.min(points, 3)

  return (
    <Figure title="Revised Cardiac Risk Index" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`RCRI ${points} Punkte, MACE-Risiko ${de(risk, 1)} Prozent`}>
        {[0, 4, 8, 12].map((v) => (
          <g key={v}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} className="grid" />
            <text x={PAD.l - 8} y={y(v) + 4} textAnchor="end" className="tick">
              {v}
            </text>
          </g>
        ))}
        <text className="axis-label" transform={`translate(14 ${PAD.t + ph / 2}) rotate(-90)`} textAnchor="middle">
          MACE [%]
        </text>
        {STEPS.map((s, i) => {
          const x = PAD.l + gap + i * (bw + gap)
          const r = rcriRisk(s)
          const isOn = s === active
          return (
            <g key={s}>
              <rect x={x} y={y(r)} width={bw} height={y(0) - y(r)} fill={isOn ? 'var(--fig-art)' : 'var(--fig-ven)'} opacity={isOn ? 0.9 : 0.35} />
              <text x={x + bw / 2} y={y(r) - 6} textAnchor="middle" className="fig-value" style={isOn ? undefined : { fill: 'var(--muted)' }}>
                {de(r, 1)} %
              </text>
              <text x={x + bw / 2} y={y(0) + 18} textAnchor="middle" className="fig-label">
                {s === 3 ? '≥ 3 Punkte' : s === 1 ? '1 Punkt' : `${s} Punkte`}
              </text>
            </g>
          )
        })}
      </svg>
      <div className="controls">
        {RCRI_ITEMS.map((t, i) => (
          <label key={t} className="check">
            <input type="checkbox" checked={on[i]} onChange={(e) => setOn(on.map((v, k) => (k === i ? e.target.checked : v)))} /> {t}
          </label>
        ))}
        <p className="muted small">
          {points} {points === 1 ? 'Punkt' : 'Punkte'}: MACE-Risiko etwa {de(risk, 1)} %. Ab zwei Punkten gelten Patienten als kardiale Risikopatienten; der Score
          ersetzt nicht die Frage nach akut symptomatischen Herzerkrankungen.
        </p>
      </div>
    </Figure>
  )
}
