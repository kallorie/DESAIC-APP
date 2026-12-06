import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { organReserve } from './models/ger'

/**
 * Organreserve im Alter: Funktionsgrößen in Prozent des Werts eines
 * 30-Jährigen. Lineare Näherungen aus Querschnittsdaten, die Streuung
 * zwischen gleichaltrigen Menschen ist größer als der mittlere Alterseffekt.
 */

const W = 620
const H = 330
const L = 170
const R = 590
const T = 28
const ROW = 38

const de = (v: number) => Math.round(v).toLocaleString('de-DE')

export default function GerOrganReserve(props: FigureProps) {
  const [age, setAge] = useState(80)
  const r = organReserve(age)
  const rows: [string, number][] = [
    ['max. Herzfrequenz', r.hrMax],
    ['max. O₂-Aufnahme', r.vo2max],
    ['Vitalkapazität', r.vc],
    ['PaO₂ (Raumluft)', r.pao2],
    ['GFR', r.gfr],
    ['Leberdurchblutung', r.liver],
    ['Gesamtkörperwasser', r.tbw],
  ]
  const x = (v: number) => L + (R - L) * v
  const crossSupine = age >= 44
  const crossSitting = age >= 65
  return (
    <Figure title="Organreserve im Alter" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Organfunktionen im Alter von ${age} Jahren`}>
        {[0, 0.25, 0.5, 0.75, 1].map((v) => (
          <g key={v}>
            <line x1={x(v)} x2={x(v)} y1={T} y2={T + rows.length * ROW} className="grid" />
            <text x={x(v)} y={T + rows.length * ROW + 16} textAnchor="middle" className="tick">
              {v * 100}
            </text>
          </g>
        ))}
        <text x={(L + R) / 2} y={T + rows.length * ROW + 34} textAnchor="middle" className="axis-label">
          Funktion [% des Werts mit 30 Jahren]
        </text>
        {rows.map(([label, v], i) => {
          const y = T + i * ROW + 8
          return (
            <g key={label}>
              <text x={L - 10} y={y + 15} textAnchor="end" className="fig-label">
                {label}
              </text>
              <rect x={L} y={y} width={x(1) - L} height={22} fill="var(--fig-fill)" stroke="var(--border)" />
              <rect x={L} y={y} width={x(v) - L} height={22} fill="var(--fig-art)" opacity={0.8} />
              <text x={x(v) - 6} y={y + 15} textAnchor="end" className="fig-label" style={{ fill: 'var(--surface)' }}>
                {de(v * 100)} %
              </text>
            </g>
          )
        })}
        <line x1={x(1)} x2={x(1)} y1={T - 6} y2={T + rows.length * ROW} className="fig-dash" />
      </svg>
      <div className="controls">
        <Slider label="Alter" value={age} min={30} max={95} step={1} unit="Jahre" onChange={setAge} />
        <p className="muted small">
          Closing Capacity über FRC: im Liegen {crossSupine ? 'ja' : 'nein'} (ab etwa 44 Jahren), im Sitzen{' '}
          {crossSitting ? 'ja' : 'nein'} (ab etwa 65 Jahren). Lineare Näherungen; die Ruhewerte bleiben lange erhalten, es
          schwindet vor allem die Reserve unter Belastung.
        </p>
      </div>
    </Figure>
  )
}
