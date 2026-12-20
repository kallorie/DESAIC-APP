import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { de } from './lib/pkScale'
import { PRIMING_STRATEGIES, clinicalDuration, drugById } from './models/relaxanzien'

/**
 * Die vier Wege zum schnellen Anschlag im Vergleich: Zeit bis zu guten
 * Intubationsbedingungen nach der Literatur und die Wirkdauer, die dafür in
 * Kauf genommen wird.
 */

const W = 720
const H = 250
const PAD = { l: 210, r: 90, t: 40, b: 46 }
const MAX_S = 120

export default function NmbPriming(props: FigureProps) {
  const [id, setId] = useState('standard')
  const strategy = PRIMING_STRATEGIES.find((s) => s.id === id) ?? PRIMING_STRATEGIES[0]
  const roc = drugById('rocuronium')
  const sux = drugById('succinylcholin')
  const plotW = W - PAD.l - PAD.r
  const rowH = (H - PAD.t - PAD.b) / PRIMING_STRATEGIES.length

  const duration = (sid: string) => {
    const s = PRIMING_STRATEGIES.find((x) => x.id === sid)!
    return s.dose > 0 ? clinicalDuration(roc, s.dose) : clinicalDuration(sux, 1.5)
  }

  return (
    <Figure title="Den Anschlag beschleunigen: Priming, hohe Dosis, Präkurarisierung" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Zeit bis zu guten Intubationsbedingungen unter den vier Strategien">
        <text x={16} y={22} className="fig-label">
          Zeit bis zu guten Intubationsbedingungen
        </text>
        {[0, 30, 60, 90, 120].map((t) => {
          const x = PAD.l + (t / MAX_S) * plotW
          return (
            <g key={t}>
              <line className="grid" x1={x} x2={x} y1={PAD.t} y2={H - PAD.b} />
              <text className="tick" x={x} y={H - PAD.b + 18} textAnchor="middle">
                {t}
              </text>
            </g>
          )
        })}
        <text className="axis-label" x={PAD.l + plotW / 2} y={H - 8} textAnchor="middle">
          Sekunden
        </text>
        {PRIMING_STRATEGIES.map((s, i) => {
          const y = PAD.t + i * rowH + 6
          const w = (Math.min(MAX_S, s.readySeconds) / MAX_S) * plotW
          const active = s.id === id
          return (
            <g key={s.id}>
              <text x={PAD.l - 10} y={y + 15} textAnchor="end" className="fig-note" style={{ fontWeight: active ? 700 : 400 }}>
                {s.label}
              </text>
              <rect x={PAD.l} y={y} width={Math.max(2, w)} height={rowH - 14} rx={4} fill={active ? 'var(--fig-art)' : 'var(--fig-ven)'} opacity={active ? 0.85 : 0.5} />
              <text x={PAD.l + w + 8} y={y + 15} className="fig-note">
                {s.readySeconds} s
              </text>
            </g>
          )
        })}
      </svg>

      <div className="controls">
        <div className="chips row">
          {PRIMING_STRATEGIES.map((s) => (
            <button key={s.id} type="button" className={`chip ${s.id === id ? 'on' : ''}`} onClick={() => setId(s.id)}>
              {s.label}
            </button>
          ))}
        </div>
        <div className="readout">
          <div>
            <span className="fig-value">{strategy.ready}</span>
            <span>bis zu guten Intubationsbedingungen (Literatur)</span>
          </div>
          <div>
            <span className="fig-value">{de(duration(strategy.id), 0)} min</span>
            <span>klinische Wirkdauer bis T1 25 % (Modell)</span>
          </div>
        </div>
        <p className="fig-note">{strategy.note}</p>
      </div>
    </Figure>
  )
}
