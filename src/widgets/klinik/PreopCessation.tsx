import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { CESSATION_STEPS, de, smokingPulmonaryRisk, smokingWoundRisk } from './models/prepacu'

/**
 * Nikotinkarenz vor einem elektiven Eingriff. Das pulmonale Risiko steigt in
 * den ersten beiden Wochen vorübergehend leicht an, weil Sekretion und
 * bronchiale Reagibilität zunehmen, und fällt danach deutlich. Das Risiko für
 * Wundheilungsstörungen fällt von Beginn an.
 */

const W = 700
const H = 340
const PAD = { l: 58, r: 24, t: 26, b: 92 }
const WEEKS = 12

export default function PreopCessation(props: FigureProps) {
  const [weeks, setWeeks] = useState(4)

  const x = (w: number) => PAD.l + (w / WEEKS) * (W - PAD.l - PAD.r)
  const y = (r: number) => PAD.t + ((2.4 - r) / 1.6) * (H - PAD.t - PAD.b)

  const path = (f: (w: number) => number) => {
    const pts: string[] = []
    for (let w = 0; w <= WEEKS; w += 0.25) pts.push(`${w === 0 ? 'M' : 'L'}${x(w).toFixed(1)} ${y(f(w)).toFixed(1)}`)
    return pts.join(' ')
  }

  const pulm = smokingPulmonaryRisk(weeks)
  const wound = smokingWoundRisk(weeks)
  const step = [...CESSATION_STEPS].reverse().find((s) => weeks >= s.weeks) ?? CESSATION_STEPS[0]

  return (
    <Figure title="Nikotinkarenz vor dem Eingriff" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Relatives Risiko nach Dauer der Nikotinkarenz">
        {[1, 1.4, 1.8, 2.2].map((r) => (
          <g key={r}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(r)} y2={y(r)} className="grid" />
            <text x={PAD.l - 8} y={y(r) + 4} textAnchor="end" className="tick">
              {de(r, 1)}
            </text>
          </g>
        ))}
        {[0, 2, 4, 6, 8, 10, 12].map((w) => (
          <text key={w} x={x(w)} y={H - PAD.b + 18} textAnchor="middle" className="tick">
            {w}
          </text>
        ))}
        <text x={(PAD.l + W - PAD.r) / 2} y={H - PAD.b + 38} textAnchor="middle" className="axis-label">
          Wochen ohne Nikotin
        </text>
        <text className="axis-label" transform={`translate(14 ${(PAD.t + H - PAD.b) / 2}) rotate(-90)`} textAnchor="middle">
          relatives Risiko
        </text>

        <line x1={PAD.l} x2={W - PAD.r} y1={y(1)} y2={y(1)} stroke="var(--fig-line)" strokeDasharray="4 4" />
        <text x={W - PAD.r} y={y(1) - 6} textAnchor="end" className="fig-note">
          Niveau des Nichtrauchers
        </text>

        <path d={path(smokingPulmonaryRisk)} className="fig-art" />
        <path d={path(smokingWoundRisk)} className="fig-ven" />
        <text x={x(8.4)} y={y(smokingPulmonaryRisk(8.4)) - 10} className="fig-note" style={{ fill: 'var(--fig-art)' }}>
          pulmonale Komplikationen
        </text>
        <text x={x(5.6)} y={y(smokingWoundRisk(5.6)) - 10} className="fig-note" style={{ fill: 'var(--fig-ven)' }}>
          Wundheilungsstörungen
        </text>

        <line x1={x(weeks)} x2={x(weeks)} y1={PAD.t} y2={H - PAD.b} stroke="var(--fig-line)" strokeDasharray="2 4" />
        <circle cx={x(weeks)} cy={y(pulm)} r={4.5} fill="var(--fig-art)" />
        <circle cx={x(weeks)} cy={y(wound)} r={4.5} fill="var(--fig-ven)" />

        <text x={PAD.l} y={H - 26} className="fig-note">
          Nach {weeks} Wochen: pulmonales Risiko {de(pulm, 2)}-fach, Wundheilungsstörungen {de(wound, 2)}-fach
        </text>
        <text x={PAD.l} y={H - 8} className="fig-note">
          {step.label}: {step.detail}
        </text>
      </svg>

      <div className="controls">
        <Slider label="Dauer der Karenz" min={0} max={12} step={1} value={weeks} onChange={setWeeks} format={(v) => `${v} Wochen`} />
        <p className="muted small">
          Die Kurven sind Größenordnungen aus Metaanalysen, keine gemessenen Werte. Wichtig ist das Muster: In den ersten ein bis zwei
          Wochen bringt die Karenz pulmonal noch keinen Gewinn, weil Sekretion und bronchiale Reagibilität zunehmen. Das ist kein Grund,
          vom Rauchstopp abzuraten, denn jede Woche danach zählt und das Risiko für Wundheilungsstörungen fällt von Beginn an.
        </p>
      </div>
    </Figure>
  )
}
