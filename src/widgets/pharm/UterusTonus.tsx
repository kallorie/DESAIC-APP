import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { sectioBlutverlust, uterusTonus } from './models/inhalation'

/**
 * Volatile Anästhetika relaxieren den Uterus dosisabhängig. Vor der
 * Entwicklung des Kindes ist das unerwünscht, bei Plazentaretention und
 * Uterusinversion ist es das Therapieziel.
 */

const W = 700
const H = 330
const PAD = { l: 58, r: 58, t: 26, b: 82 }
const MAX = 2
const de = (v: number, d = 0) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

export default function UterusTonus(props: FigureProps) {
  const [mac, setMac] = useState(0.75)

  const x = (m: number) => PAD.l + (m / MAX) * (W - PAD.l - PAD.r)
  const y = (p: number) => PAD.t + (1 - (p - 80) / 100) * (H - PAD.t - PAD.b)

  const curve = (f: (m: number) => number) => {
    const pts: string[] = []
    for (let m = 0; m <= MAX; m += 0.02) pts.push(`${m === 0 ? 'M' : 'L'}${x(m).toFixed(1)} ${y(f(m)).toFixed(1)}`)
    return pts.join(' ')
  }

  const tonus = uterusTonus(mac)
  const verlust = sectioBlutverlust(mac)

  return (
    <Figure title="Uterustonus unter volatilen Anästhetika" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Uterustonus und Blutverlust in Abhängigkeit von der Narkosetiefe">
        {[100, 140, 180].map((p) => (
          <g key={p}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(p)} y2={y(p)} className="grid" />
            <text x={PAD.l - 8} y={y(p) + 4} textAnchor="end" className="tick">
              {p}
            </text>
          </g>
        ))}
        {[0, 0.5, 1, 1.5, 2].map((m) => (
          <text key={m} x={x(m)} y={H - PAD.b + 18} textAnchor="middle" className="tick">
            {de(m, 1)}
          </text>
        ))}
        <text x={(PAD.l + W - PAD.r) / 2} y={H - PAD.b + 38} textAnchor="middle" className="axis-label">
          Narkosetiefe [Vielfache der MAC]
        </text>
        <text className="axis-label" transform={`translate(14 ${(PAD.t + H - PAD.b) / 2}) rotate(-90)`} textAnchor="middle">
          Prozent
        </text>

        <path d={curve(uterusTonus)} className="fig-ven" />
        <path d={curve(sectioBlutverlust)} className="fig-art" />
        <text x={x(1.45)} y={y(uterusTonus(1.45)) - 10} className="fig-note" style={{ fill: 'var(--fig-ven)' }}>
          Uterustonus
        </text>
        <text x={x(1.2)} y={y(sectioBlutverlust(1.2)) - 10} className="fig-note" style={{ fill: 'var(--fig-art)' }}>
          relativer Blutverlust
        </text>

        <line x1={x(0.75)} x2={x(0.75)} y1={PAD.t} y2={H - PAD.b} stroke="var(--fig-line)" strokeDasharray="5 4" />
        <text x={x(0.75) + 6} y={PAD.t + 14} className="fig-note">
          Grenze vor der Entwicklung
        </text>

        <line x1={x(mac)} x2={x(mac)} y1={PAD.t} y2={H - PAD.b} stroke="var(--fig-line)" strokeDasharray="2 4" />
        <circle cx={x(mac)} cy={y(tonus)} r={4.5} fill="var(--fig-ven)" />
        <circle cx={x(mac)} cy={y(verlust)} r={4.5} fill="var(--fig-art)" />

        <text x={PAD.l} y={H - 26} className="fig-note" style={{ fill: mac > 0.75 ? 'var(--bad)' : 'var(--text)' }}>
          Bei {de(mac, 2)} MAC: Uterustonus {de(tonus)} % des Ausgangswerts, Blutverlust {de(verlust)} % des Werts bei 0,5 MAC
        </text>
        <text x={PAD.l} y={H - 8} className="fig-note">
          Lachgas relaxiert den Uterus nicht und eignet sich deshalb zur Ergänzung vor der Entwicklung.
        </text>
      </svg>

      <div className="controls">
        <Slider label="Narkosetiefe" value={mac} min={0} max={2} step={0.05} unit="MAC" onChange={setMac} />
        <p className="muted small">
          Die Kurven geben Größenordnungen aus experimentellen Arbeiten wieder, keine gemessenen Werte am Menschen. Die Aussage ist
          qualitativ: Bis etwa 0,75 MAC bleibt der Uterus ansprechbar und reagiert auf Oxytocin, darüber nimmt der Tonus rasch ab.
          Dieselbe Eigenschaft macht volatile Anästhetika bei Plazentaretention und Uterusinversion nützlich.
        </p>
      </div>
    </Figure>
  )
}
