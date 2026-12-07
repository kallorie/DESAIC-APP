import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { bundle, type SepsisScenario } from './models/sepsis'

/**
 * Zeitfenster der Erstbehandlung: Die Dringlichkeit der Antibiotikagabe richtet
 * sich nach Schock und Wahrscheinlichkeit der Infektion.
 */

const W = 720
const X0 = 190
const X1 = 640
const TMAX = 6
const sx = (h: number) => X0 + (h / TMAX) * (X1 - X0)
const ROW_H = 40
const TOP = 30

const SCEN: { id: SepsisScenario; label: string }[] = [
  { id: 'schock', label: 'septischer Schock' },
  { id: 'wahrscheinlich', label: 'Sepsis wahrscheinlich' },
  { id: 'moeglich', label: 'Sepsis möglich' },
  { id: 'unwahrscheinlich', label: 'Infektion unwahrscheinlich' },
]

export default function SepsisBundle(props: FigureProps) {
  const [s, setS] = useState<SepsisScenario>('schock')
  const steps = bundle(s)
  const yAxis = TOP + steps.length * ROW_H + 4
  return (
    <Figure title="Zeitfenster der Erstbehandlung" interactive {...props}>
      <div className="chips row">
        {SCEN.map((c) => (
          <button key={c.id} type="button" className={`chip ${s === c.id ? 'on' : ''}`} onClick={() => setS(c.id)}>
            {c.label}
          </button>
        ))}
      </div>
      <svg
        viewBox={`0 0 ${W} ${yAxis + 44}`}
        className="chart"
        role="img"
        aria-label={`Zeitfenster bei ${SCEN.find((c) => c.id === s)?.label}`}
      >
        {steps.map((b, i) => {
          const y = TOP + i * ROW_H
          return (
            <g key={b.label}>
              <text
                x={16}
                y={y + 14}
                className="fig-value"
                style={{ fontSize: 11.5, fill: b.hours === null && !b.note ? 'var(--muted)' : 'var(--text)' }}
              >
                {b.label}
              </text>
              {b.hours !== null ? (
                <g>
                  <rect
                    x={sx(0)}
                    y={y + 2}
                    width={sx(b.hours) - sx(0)}
                    height={16}
                    rx={8}
                    fill={b.hours <= 1 ? 'var(--bad)' : b.hours <= 3 ? 'var(--warn)' : 'var(--brand)'}
                    opacity={0.8}
                  />
                  <text x={sx(b.hours) + 8} y={y + 14} className="fig-value" style={{ fontSize: 11, fill: 'var(--text)' }}>
                    ≤ {b.hours} h
                  </text>
                </g>
              ) : (
                <text x={sx(0)} y={y + 14} className="fig-note" style={{ fontSize: 10.5, fontStyle: b.note ? 'normal' : 'italic' }}>
                  {b.note ?? 'kein festes Zeitziel'}
                </text>
              )}
              {b.note && b.hours !== null && (
                <text x={sx(b.hours) + 50} y={y + 14} className="fig-note" style={{ fontSize: 10 }}>
                  {b.note}
                </text>
              )}
            </g>
          )
        })}
        <line x1={X0} y1={yAxis} x2={X1} y2={yAxis} stroke="var(--fig-line)" />
        {[0, 1, 2, 3, 4, 5, 6].map((h) => (
          <g key={h}>
            <line x1={sx(h)} y1={yAxis} x2={sx(h)} y2={yAxis + 5} stroke="var(--fig-line)" />
            <text x={sx(h)} y={yAxis + 18} textAnchor="middle" className="tick">
              {h}
            </text>
          </g>
        ))}
        <text x={(X0 + X1) / 2} y={yAxis + 36} textAnchor="middle" className="axis-label">
          Stunden ab Erkennen
        </text>
      </svg>
    </Figure>
  )
}
