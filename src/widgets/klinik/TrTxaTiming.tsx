import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { txaBenefit } from './tr'

/**
 * Zeitabhängigkeit der Tranexamsäure beim Trauma: Der Überlebensvorteil ist
 * bei Gabe in der ersten Stunde am größten und nach drei Stunden aufgehoben.
 */

const W = 600
const H = 300
const PAD = { l: 56, r: 20, t: 30, b: 50 }
const TMAX = 240

const de = (v: number, d = 0) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

export default function TrTxaTiming(props: FigureProps) {
  const [t, setT] = useState(45)
  const plotW = W - PAD.l - PAD.r
  const plotH = H - PAD.t - PAD.b
  const x = (m: number) => PAD.l + (m / TMAX) * plotW
  const y = (v: number) => PAD.t + plotH - v * plotH
  let d = ''
  for (let m = 0; m <= TMAX; m += 2) d += `${m === 0 ? 'M' : 'L'}${x(m).toFixed(1)},${y(txaBenefit(m)).toFixed(1)}`
  const b = txaBenefit(t)

  return (
    <Figure title="Tranexamsäure: Nutzen in Abhängigkeit vom Zeitpunkt" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Gabe nach ${t} Minuten: ${de(b * 100)} Prozent des maximalen Nutzens`}>
        <rect x={x(180)} y={PAD.t} width={x(TMAX) - x(180)} height={plotH} fill="var(--fig-art)" opacity={0.1} />
        <text x={(x(180) + x(TMAX)) / 2} y={PAD.t + 18} textAnchor="middle" className="fig-note">
          kein Nutzen,
        </text>
        <text x={(x(180) + x(TMAX)) / 2} y={PAD.t + 32} textAnchor="middle" className="fig-note">
          eher Schaden
        </text>
        {[0, 0.25, 0.5, 0.75, 1].map((v) => (
          <g key={v}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} className="grid" />
            <text x={PAD.l - 8} y={y(v) + 4} textAnchor="end" className="tick">
              {v * 100}
            </text>
          </g>
        ))}
        {[0, 60, 120, 180, 240].map((m) => (
          <text key={m} x={x(m)} y={H - PAD.b + 18} textAnchor="middle" className="tick">
            {m}
          </text>
        ))}
        <text x={PAD.l + plotW / 2} y={H - 10} textAnchor="middle" className="axis-label">
          Zeit vom Trauma bis zur Gabe [min]
        </text>
        <text className="axis-label" transform={`translate(16 ${PAD.t + plotH / 2}) rotate(-90)`} textAnchor="middle">
          relativer Nutzen [%]
        </text>
        <path d={d} className="fig-art" />
        <line x1={x(t)} x2={x(t)} y1={PAD.t} y2={PAD.t + plotH} className="fig-dash" />
        <circle cx={x(t)} cy={y(b)} r={5} fill="var(--fig-art)" />
        <text x={x(t) + 8} y={y(b) - 8} className="fig-value">
          {de(b * 100)} %
        </text>
      </svg>
      <div className="controls">
        <Slider label="Zeit bis zur Gabe" value={t} min={0} max={240} step={5} unit="min" onChange={setT} />
        <p className="muted small">
          Lineare Näherung an gepoolte Daten aus CRASH-2 und WOMAN: etwa 10 % weniger Nutzen je 15 min Verzögerung. Dosierung: 1 g über
          10 min, danach 1 g über 8 h; außerhalb des Drei-Stunden-Fensters keine Erstgabe.
        </p>
      </div>
    </Figure>
  )
}
