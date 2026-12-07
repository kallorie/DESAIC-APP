import Figure, { type FigureProps } from '../../components/Figure'
import { HYPOTHERMIA_EFFECTS } from './models/thermoreg'

/**
 * Schon eine milde perioperative Hypothermie hat messbare Folgen. Links die
 * Einteilung nach Kerntemperatur, rechts die klinisch wichtigen Auswirkungen
 * bereits weniger Grad unter der Norm.
 */

const W = 700
const H = 320

const GRADES = [
  { label: 'normotherm', from: 37.5, to: 35, color: 'var(--fig-art)' },
  { label: 'mild', from: 35, to: 32, color: 'var(--warn)' },
  { label: 'moderat', from: 32, to: 28, color: 'var(--brand)' },
  { label: 'schwer', from: 28, to: 26, color: 'var(--fig-ven)' },
]

const scaleY = (t: number) => 50 + ((37.5 - t) / (37.5 - 26)) * (H - 90)

export default function HypothermiaEffects(props: FigureProps) {
  return (
    <Figure title="Einteilung und Folgen der Hypothermie" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Hypothermiegrade und ihre Folgen">
        <text x={16} y={30} className="fig-label">
          Kerntemperatur
        </text>
        {GRADES.map((g) => {
          const y1 = scaleY(g.from)
          const y2 = scaleY(g.to)
          return (
            <g key={g.label}>
              <rect x={30} y={y1} width={28} height={y2 - y1} fill={g.color} opacity={0.3} stroke={g.color} strokeWidth={0.6} />
              <text x={66} y={(y1 + y2) / 2 + 4} className="fig-value" style={{ fill: g.color }}>
                {g.label}
              </text>
              <text x={66} y={(y1 + y2) / 2 + 20} className="fig-note">
                {g.label === 'schwer' ? '< 28 °C' : `${g.to}–${g.from} °C`}
              </text>
            </g>
          )
        })}

        <text x={360} y={30} className="fig-label">
          Folgen schon milder Hypothermie
        </text>
        {HYPOTHERMIA_EFFECTS.map((e, i) => {
          const y = 56 + i * 48
          return (
            <g key={e.feld}>
              <circle cx={372} cy={y + 10} r={4} fill="var(--warn)" />
              <text x={388} y={y + 14} className="fig-value" style={{ fill: 'var(--text)' }}>
                {e.feld}
              </text>
              <text x={388} y={y + 32} className="fig-note">
                {e.wirkung}
              </text>
            </g>
          )
        })}
      </svg>
    </Figure>
  )
}
