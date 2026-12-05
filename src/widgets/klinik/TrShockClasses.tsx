import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { shockState } from './tr'

/**
 * Hämorrhagischer Schock: modellhafter Verlauf von Herzfrequenz und
 * systolischem Blutdruck über dem Blutverlust mit den Schockklassen nach ATLS.
 */

const W = 620
const H = 330
const PAD = { l: 52, r: 56, t: 40, b: 50 }
const LMAX = 50
const YMAX = 200

const de = (v: number, d = 0) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

export default function TrShockClasses(props: FigureProps) {
  const [loss, setLoss] = useState(20)
  const [weight, setWeight] = useState(75)
  const plotW = W - PAD.l - PAD.r
  const plotH = H - PAD.t - PAD.b
  const x = (l: number) => PAD.l + (l / LMAX) * plotW
  const y = (v: number) => PAD.t + plotH - (v / YMAX) * plotH
  const line = (f: (l: number) => number) => {
    let d = ''
    for (let l = 0; l <= LMAX; l += 0.5) d += `${l === 0 ? 'M' : 'L'}${x(l).toFixed(1)},${y(f(l)).toFixed(1)}`
    return d
  }
  const s = shockState(loss)
  const bloodVolume = weight * 70
  const zones = [
    { from: 0, to: 15, k: 'I' },
    { from: 15, to: 30, k: 'II' },
    { from: 30, to: 40, k: 'III' },
    { from: 40, to: 50, k: 'IV' },
  ]

  return (
    <Figure title="Schockklassen beim hämorrhagischen Schock" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Blutverlust ${loss} Prozent, Klasse ${s.klass}, Schockindex ${de(s.shockIndex, 1)}`}>
        {zones.map((z, i) => (
          <g key={z.k}>
            <rect x={x(z.from)} y={PAD.t} width={x(z.to) - x(z.from)} height={plotH} fill="var(--fig-art)" opacity={0.04 + i * 0.05} />
            <text x={(x(z.from) + x(z.to)) / 2} y={PAD.t - 10} textAnchor="middle" className="fig-label">
              Klasse {z.k}
            </text>
          </g>
        ))}
        {[0, 50, 100, 150, 200].map((v) => (
          <g key={v}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} className="grid" />
            <text x={PAD.l - 8} y={y(v) + 4} textAnchor="end" className="tick">
              {v}
            </text>
          </g>
        ))}
        {[0, 10, 20, 30, 40, 50].map((l) => (
          <text key={l} x={x(l)} y={H - PAD.b + 18} textAnchor="middle" className="tick">
            {l}
          </text>
        ))}
        <text x={PAD.l + plotW / 2} y={H - 10} textAnchor="middle" className="axis-label">
          Blutverlust [% des Blutvolumens]
        </text>
        <text className="axis-label" transform={`translate(14 ${PAD.t + plotH / 2}) rotate(-90)`} textAnchor="middle">
          [1/min] bzw. [mmHg]
        </text>

        <path d={line((l) => shockState(l).hr)} className="fig-art" />
        <path d={line((l) => shockState(l).sbp)} className="fig-ven" />
        <text x={W - PAD.r + 4} y={y(shockState(LMAX).hr) + 4} className="fig-label" style={{ fill: 'var(--fig-art)' }}>
          HF
        </text>
        <text x={W - PAD.r + 4} y={y(shockState(LMAX).sbp) + 4} className="fig-label" style={{ fill: 'var(--fig-ven)' }}>
          RRsys
        </text>

        <line x1={x(loss)} x2={x(loss)} y1={PAD.t} y2={PAD.t + plotH} stroke="var(--fig-line)" strokeWidth="1.5" />
        <circle cx={x(loss)} cy={y(s.hr)} r={4.5} fill="var(--fig-art)" />
        <circle cx={x(loss)} cy={y(s.sbp)} r={4.5} fill="var(--fig-ven)" />
      </svg>
      <div className="readout">
        <div>
          <span className="muted small">Blutverlust</span>
          <strong>{de((bloodVolume * loss) / 100)} ml</strong>
        </div>
        <div>
          <span className="muted small">Klasse</span>
          <strong>{s.klass}</strong>
        </div>
        <div>
          <span className="muted small">Schockindex HF/RRsys</span>
          <strong>{de(s.shockIndex, 1)}</strong>
        </div>
        <div>
          <span className="muted small">Base Excess [mmol/l]</span>
          <strong>{s.baseDeficit}</strong>
        </div>
      </div>
      <div className="controls">
        <Slider label="Blutverlust" value={loss} min={0} max={50} step={1} unit="%" onChange={setLoss} />
        <Slider label="Körpergewicht" value={weight} min={40} max={120} step={5} unit="kg" onChange={setWeight} />
        <p className="muted small">
          Modellverlauf eines jungen, vorher gesunden Erwachsenen (Blutvolumen 70 ml/kg). Der systolische Druck bleibt bis etwa 30 %
          Verlust kompensiert; ältere Patienten, Betablocker und Schrittmacher maskieren die Tachykardie.
        </p>
      </div>
    </Figure>
  )
}
