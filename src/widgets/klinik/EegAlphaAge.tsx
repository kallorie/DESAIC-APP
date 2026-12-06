import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { alphaPowerForAge } from './models/eeg'

/**
 * Leistung des frontalen Alphabandes unter GABAerger Narkose über das Leben:
 * sie erscheint im ersten Lebensjahr, erreicht im Schulkindalter ihr Maximum
 * und fällt danach stetig ab.
 */

const W = 620
const H = 300
const P = { l: 56, r: 18, t: 20, b: 58 }
const AGE_MAX = 90

const de = (v: number, d = 0) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

/** Nichtlineare Achse, damit die ersten Lebensjahre erkennbar bleiben. */
const pos = (a: number) => Math.sqrt(a / AGE_MAX)

const MARKS = [
  { age: 0.4, label: 'erstes Erscheinen, etwa 4.–5. Monat', anchor: 'start' as const, dx: 8, y: H - P.b - 10 },
  { age: 7, label: 'Maximum im Schulkindalter', anchor: 'start' as const, dx: 10, y: P.t + 38 },
  { age: 85, label: 'oft nicht mehr abgrenzbar', anchor: 'end' as const, dx: -8, y: P.t + 16 },
]

export default function EegAlphaAge(props: FigureProps) {
  const [age, setAge] = useState(70)
  const x = (a: number) => P.l + pos(a) * (W - P.l - P.r)
  const y = (v: number) => H - P.b - v * (H - P.t - P.b)
  const pts = Array.from({ length: 181 }, (_, i) => {
    const a = (i / 180) * AGE_MAX
    return `${x(a).toFixed(1)},${y(alphaPowerForAge(a)).toFixed(1)}`
  }).join(' ')
  const value = alphaPowerForAge(age)

  return (
    <Figure title="Frontales Alpha und Lebensalter" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Relative Alpha-Leistung mit ${de(age)} Jahren: ${de(value * 100)} Prozent`}>
        {[0, 0.25, 0.5, 0.75, 1].map((v) => (
          <g key={v}>
            <line x1={P.l} x2={W - P.r} y1={y(v)} y2={y(v)} className="grid" />
            <text x={P.l - 8} y={y(v) + 4} textAnchor="end" className="tick">
              {Math.round(v * 100)}
            </text>
          </g>
        ))}
        {[1, 5, 10, 20, 40, 60, 90].map((a) => (
          <text key={a} x={x(a)} y={H - P.b + 18} textAnchor="middle" className="tick">
            {de(a, a < 1 ? 1 : 0)}
          </text>
        ))}
        <text x={(W + P.l) / 2} y={H - 10} textAnchor="middle" className="axis-label">
          Alter [Jahre, gestauchte Achse]
        </text>
        <text className="axis-label" transform={`translate(14 ${(H - P.b + P.t) / 2}) rotate(-90)`} textAnchor="middle">
          Alpha-Leistung [% des Maximums]
        </text>

        <polyline points={pts} className="fig-art" />
        {MARKS.map((m) => (
          <g key={m.age}>
            <line x1={x(m.age)} x2={x(m.age)} y1={y(alphaPowerForAge(m.age))} y2={H - P.b} className="fig-dash" />
            <text x={x(m.age) + m.dx} y={m.y} textAnchor={m.anchor} className="fig-note">
              {m.label}
            </text>
          </g>
        ))}
        <line x1={x(age)} x2={x(age)} y1={P.t} y2={H - P.b} stroke="var(--fig-ven)" strokeWidth={1.4} />
        <circle cx={x(age)} cy={y(value)} r={5} fill="var(--fig-art)" />
        <text x={x(age) + (age > 30 ? -14 : 14)} y={y(value) + 24} textAnchor={age > 30 ? 'end' : 'start'} className="fig-value">
          {de(value * 100)} %
        </text>
      </svg>
      <div className="controls">
        <Slider label="Alter" value={age} min={0} max={AGE_MAX} step={1} unit="Jahre" onChange={setAge} />
        <p className="muted small">
          Schematischer Verlauf. Praktische Folge: Beim Säugling fehlt die Alpha-Signatur, auf die sich die Indexmonitore stützen,
          und bei alten Patienten ist sie oft kaum vorhanden. Ein niedriger Index kann dann das Alter abbilden und nicht die
          Narkosetiefe. Die Streuung zwischen Patienten gleichen Alters ist groß.
        </p>
      </div>
    </Figure>
  )
}
