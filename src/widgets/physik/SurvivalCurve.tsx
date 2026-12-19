import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { Axes } from '../physio/lib/chart'
import { de, scales, type Frame } from '../physio/lib/scale'
import { medianSurvival, survivalCurve } from './models/statistik'

/**
 * Kaplan-Meier-ähnliche Überlebenskurven zweier Gruppen. Die Hazard Ratio
 * beschreibt das Verhältnis der Ereignisraten und damit den Abstand der
 * Kurven; die mediane Überlebenszeit ist der Schnittpunkt mit der 50-%-Linie.
 */

const f: Frame = { w: 400, h: 310, pad: { l: 52, r: 14, t: 16, b: 48 }, x: [0, 36], y: [0, 1] }
const { sx, sy } = scales(f)

function path(points: { t: number; s: number }[]) {
  return points.map((p, i) => `${i ? 'L' : 'M'}${sx(p.t).toFixed(1)},${sy(p.s).toFixed(1)}`).join('')
}

export default function SurvivalCurve(props: FigureProps) {
  const [rate, setRate] = useState(0.03)
  const [hr, setHr] = useState(0.7)

  const control = survivalCurve(rate, 1, 36)
  const treated = survivalCurve(rate, hr, 36)
  const medControl = medianSurvival(rate, 1)
  const medTreated = medianSurvival(rate, hr)

  return (
    <Figure title="Überlebenskurven und Hazard Ratio" interactive {...props}>
      <svg viewBox="0 0 720 310" className="chart" role="img" aria-label={`Hazard Ratio ${de(hr, 2)}`}>
        <Axes
          f={f}
          xTicks={[0, 12, 24, 36]}
          yTicks={[0, 0.25, 0.5, 0.75, 1]}
          xLabel="Monate nach Einschluss"
          yLabel="Überlebenswahrscheinlichkeit"
          xFormat={(x) => de(x, 0)}
          yFormat={(y) => de(y, 2)}
        >
          <line x1={sx(0)} x2={sx(36)} y1={sy(0.5)} y2={sy(0.5)} className="fig-dash" />
          <path d={path(control)} fill="none" stroke="var(--fig-ven)" strokeWidth={2.4} />
          <path d={path(treated)} fill="none" stroke="var(--fig-art)" strokeWidth={2.4} />
          {medControl <= 36 && <circle cx={sx(medControl)} cy={sy(0.5)} r={4.5} fill="var(--fig-ven)" />}
          {medTreated <= 36 && <circle cx={sx(medTreated)} cy={sy(0.5)} r={4.5} fill="var(--fig-art)" />}
        </Axes>
        <g transform="translate(450 46)">
          <text x={0} y={0} className="fig-note">
            Hazard Ratio
          </text>
          <text x={0} y={28} className="fig-value" style={{ fontSize: 24, fill: 'var(--brand)' }}>
            {de(hr, 2)}
          </text>
          <text x={0} y={66} className="fig-value" style={{ fontSize: 13, fill: 'var(--fig-ven)' }}>
            Kontrolle: median {medControl <= 36 ? `${de(medControl, 1)} Monate` : 'nicht erreicht'}
          </text>
          <text x={0} y={88} className="fig-value" style={{ fontSize: 13, fill: 'var(--fig-art)' }}>
            Therapie: median {medTreated <= 36 ? `${de(medTreated, 1)} Monate` : 'nicht erreicht'}
          </text>
          <text x={0} y={124} className="fig-note" style={{ fontSize: 10.5 }}>
            HR unter 1: Therapie senkt die Ereignisrate
          </text>
          <text x={0} y={142} className="fig-note" style={{ fontSize: 10.5 }}>
            HR gleich 1: kein Unterschied
          </text>
          <text x={0} y={160} className="fig-note" style={{ fontSize: 10.5 }}>
            Die HR ist ein Verhältnis von Raten,
          </text>
          <text x={0} y={176} className="fig-note" style={{ fontSize: 10.5 }}>
            nicht von gewonnenen Monaten.
          </text>
        </g>
      </svg>
      <div className="controls">
        <Slider label="Ereignisrate der Kontrollgruppe" value={rate} min={0.01} max={0.08} step={0.005} format={(v) => `${de(v * 100, 1)} % je Monat`} onChange={setRate} />
        <Slider label="Hazard Ratio" value={hr} min={0.3} max={1.6} step={0.05} format={(v) => de(v, 2)} onChange={setHr} />
        <p className="muted small">
          Dargestellt ist ein Exponentialmodell mit konstanter Ereignisrate. Es zeigt, warum dieselbe Hazard Ratio je nach Ereignisrate
          sehr unterschiedlich viele Monate bedeutet, und warum eine mediane Überlebenszeit nicht erreicht wird, solange mehr als die
          Hälfte der Gruppe lebt.
        </p>
      </div>
    </Figure>
  )
}
