import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'

/**
 * Widerstand am Spritzenstempel beim Vorschieben der Tuohy-Kanüle
 * (Loss-of-Resistance-Technik, lumbal median). Qualitative Darstellung.
 */

const W = 640
const H = 300
const PAD = { l: 56, r: 20, t: 26, b: 70 }
const MAX = 65

interface Zone {
  from: number
  to: number
  name: string
  r: number
}
const ZONES: Zone[] = [
  { from: 0, to: 3, name: 'Haut', r: 0.45 },
  { from: 3, to: 26, name: 'Subkutis', r: 0.12 },
  { from: 26, to: 29, name: 'Lig. supraspinale', r: 0.6 },
  { from: 29, to: 44, name: 'Lig. interspinale', r: 0.5 },
  { from: 44, to: 49, name: 'Lig. flavum', r: 0.95 },
  { from: 49, to: 54, name: 'Periduralraum', r: 0.06 },
  { from: 54, to: 55, name: 'Dura mater', r: 0.4 },
  { from: 55, to: 65, name: 'Subarachnoidalraum', r: 0.04 },
]

const zoneAt = (d: number) => ZONES.find((z) => d >= z.from && d < z.to) ?? ZONES[ZONES.length - 1]

export default function RaLossOfResistance(props: FigureProps) {
  const [depth, setDepth] = useState(40)
  const plotW = W - PAD.l - PAD.r
  const plotH = H - PAD.t - PAD.b
  const x = (d: number) => PAD.l + (d / MAX) * plotW
  const y = (r: number) => PAD.t + plotH - r * plotH
  const path = ZONES.map((z, i) => `${i ? 'L' : 'M'}${x(z.from)} ${y(z.r)} L${x(z.to)} ${y(z.r)}`).join(' ')
  const z = zoneAt(depth)
  const text: Record<string, string> = {
    Haut: 'Hautquaddel; die Kanüle sitzt noch nicht fest.',
    Subkutis: 'Kaum Widerstand; Kanüle noch ohne Halt.',
    'Lig. supraspinale': 'Erster fester Halt der Kanüle.',
    'Lig. interspinale': 'Kanüle steht fest; der Stempel federt zurück.',
    'Lig. flavum': 'Höchster Widerstand, „knirschendes“ Gefühl: kurz vor dem Ziel.',
    Periduralraum: 'Widerstandsverlust: Kochsalz oder Luft lässt sich mühelos injizieren.',
    'Dura mater': 'Zu tief: Gefahr der akzidentellen Durapunktion.',
    Subarachnoidalraum: 'Liquor tropft aus der Tuohy-Kanüle: akzidentelle Durapunktion.',
  }

  return (
    <Figure title="Loss-of-Resistance" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Kanülentiefe ${depth} mm, ${z.name}`}>
        {ZONES.map((zz, i) => (
          <rect key={zz.name} x={x(zz.from)} y={PAD.t} width={x(zz.to) - x(zz.from)} height={plotH} fill={zz.name === 'Periduralraum' ? 'var(--fig-art)' : i % 2 ? 'var(--fig-fill)' : 'transparent'} opacity={zz.name === 'Periduralraum' ? 0.15 : 1} />
        ))}
        <line x1={PAD.l} x2={W - PAD.r} y1={y(0)} y2={y(0)} className="fig-line" />
        <line x1={PAD.l} x2={PAD.l} y1={PAD.t} y2={y(0)} className="fig-line" />
        {[0, 10, 20, 30, 40, 50, 60].map((d) => (
          <text key={d} x={x(d)} y={y(0) + 16} textAnchor="middle" className="tick">
            {d}
          </text>
        ))}
        <text x={PAD.l + plotW / 2} y={y(0) + 34} textAnchor="middle" className="axis-label">
          Tiefe der Kanülenspitze [mm]
        </text>
        <text className="axis-label" transform={`translate(18 ${PAD.t + plotH / 2}) rotate(-90)`} textAnchor="middle">
          Widerstand [rel.]
        </text>
        <path d={path} className="fig-art" />
        {/* Beschriftung der Zonen, schräg */}
        {ZONES.filter((zz) => zz.to - zz.from >= 3).map((zz) => (
          <text key={`t-${zz.name}`} transform={`translate(${x((zz.from + zz.to) / 2) + 3} ${PAD.t + 6}) rotate(90)`} className="fig-note" style={{ fontSize: 10 }}>
            {zz.name}
          </text>
        ))}
        <line x1={x(depth)} x2={x(depth)} y1={PAD.t} y2={y(0)} stroke="var(--fig-ven)" strokeWidth="2" />
        <circle cx={x(depth)} cy={y(z.r)} r="5" fill="var(--fig-ven)" />
        <text x={PAD.l} y={H - 12} className="fig-label">
          {z.name}: <tspan className="fig-note">{text[z.name]}</tspan>
        </text>
      </svg>
      <div className="controls">
        <Slider label="Tiefe der Tuohy-Kanüle" value={depth} min={0} max={64} step={1} unit="mm" onChange={setDepth} />
      </div>
    </Figure>
  )
}
