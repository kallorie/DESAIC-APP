import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { macForAge } from './models/ger'

/** MAC volatiler Anästhetika in Abhängigkeit vom Alter (Mapleson-Gleichung). */

const AGENTS = {
  Sevofluran: 1.8,
  Desfluran: 6.6,
  Isofluran: 1.17,
} as const
type Agent = keyof typeof AGENTS

const W = 600
const H = 300
const P = { l: 56, r: 20, t: 22, b: 48 }
const de = (v: number, d = 2) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

export default function GerMacAge(props: FigureProps) {
  const [agent, setAgent] = useState<Agent>('Sevofluran')
  const [age, setAge] = useState(80)
  const mac40 = AGENTS[agent]
  const yMax = mac40 * 1.45
  const x = (a: number) => P.l + ((a - 1) / 99) * (W - P.l - P.r)
  const y = (v: number) => H - P.b - (v / yMax) * (H - P.t - P.b)
  const pts = Array.from({ length: 100 }, (_, i) => i + 1)
    .map((a) => `${x(a).toFixed(1)},${y(macForAge(mac40, a)).toFixed(1)}`)
    .join(' ')
  const mac = macForAge(mac40, age)
  const ticksY = [0, 0.25, 0.5, 0.75, 1, 1.25].map((f) => f * mac40)
  return (
    <Figure title="MAC und Lebensalter" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`MAC von ${agent} mit ${age} Jahren: ${de(mac)} Vol.-%`}>
        {ticksY.map((v) => (
          <g key={v}>
            <line x1={P.l} x2={W - P.r} y1={y(v)} y2={y(v)} className="grid" />
            <text x={P.l - 8} y={y(v) + 4} textAnchor="end" className="tick">
              {de(v, 1)}
            </text>
          </g>
        ))}
        {[1, 20, 40, 60, 80, 100].map((a) => (
          <text key={a} x={x(a)} y={H - P.b + 18} textAnchor="middle" className="tick">
            {a}
          </text>
        ))}
        <text x={(W + P.l) / 2} y={H - 8} textAnchor="middle" className="axis-label">
          Alter [Jahre]
        </text>
        <text className="axis-label" transform={`translate(14 ${(H - P.b + P.t) / 2}) rotate(-90)`} textAnchor="middle">
          MAC [Vol.-%]
        </text>
        <polyline points={pts} className="fig-art" />
        <line x1={x(40)} x2={x(40)} y1={y(mac40)} y2={H - P.b} className="fig-dash" />
        <text x={x(40) + 4} y={y(mac40) - 8} className="fig-note">
          MAC₄₀ {de(mac40)}
        </text>
        <line x1={x(age)} x2={x(age)} y1={P.t} y2={H - P.b} className="fig-dash" />
        <circle cx={x(age)} cy={y(mac)} r={5} fill="var(--fig-art)" />
        <text x={x(age) + (age > 55 ? -10 : 10)} y={y(mac) + 26} textAnchor={age > 55 ? 'end' : 'start'} className="fig-value">
          {de(mac)} Vol.-% ({Math.round((mac / mac40) * 100)} % von MAC₄₀)
        </text>
      </svg>
      <div className="controls">
        <div className="segmented">
          {(Object.keys(AGENTS) as Agent[]).map((a) => (
            <button key={a} className={a === agent ? 'is-active' : ''} onClick={() => setAgent(a)}>
              {a}
            </button>
          ))}
        </div>
        <Slider label="Alter" value={age} min={1} max={100} step={1} unit="Jahre" onChange={setAge} />
        <p className="muted small">
          MAC(Alter) = MAC₄₀ · 10<sup>−0,00269 · (Alter − 40)</sup>, gültig ab dem ersten Lebensjahr. Im Säuglingsalter liegt die
          MAC höher, als die Gleichung angibt.
        </p>
      </div>
    </Figure>
  )
}
