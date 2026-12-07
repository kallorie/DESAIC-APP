import Figure, { type FigureProps } from '../../components/Figure'
import { ACH_CYCLE } from './models/vegetativ'

/**
 * Der Lebenszyklus des Acetylcholins an der cholinergen Synapse: Synthese,
 * Speicherung, Ca²⁺-abhängige Freisetzung, rascher enzymatischer Abbau durch
 * die Acetylcholinesterase und präsynaptische Wiederaufnahme des Cholins.
 */

const W = 700
const STEPS = [
  { label: 'Synthese', text: ACH_CYCLE.synthese, color: 'var(--brand)' },
  { label: 'Speicherung', text: ACH_CYCLE.speicherung, color: 'var(--brand)' },
  { label: 'Freisetzung', text: ACH_CYCLE.freisetzung, color: 'var(--fig-cond)' },
  { label: 'Abbau', text: ACH_CYCLE.abbau, color: 'var(--fig-art)' },
  { label: 'Wiederaufnahme', text: ACH_CYCLE.wiederaufnahme, color: 'var(--violet)' },
]
const ROW_H = 52
const TOP = 20

export default function AcetylcholineCycle(props: FigureProps) {
  return (
    <Figure title="Lebenszyklus des Acetylcholins" {...props}>
      <svg viewBox={`0 0 ${W} ${TOP + STEPS.length * ROW_H + 20}`} className="chart" role="img" aria-label="Zyklus von Synthese bis Wiederaufnahme des Acetylcholins">
        <defs>
          <marker id="achStep" markerWidth="9" markerHeight="9" refX="4" refY="7" orient="auto">
            <path d="M1,0 L7,0 L4,7 Z" fill="var(--fig-line)" />
          </marker>
        </defs>
        {STEPS.map((s, i) => {
          const y = TOP + i * ROW_H
          return (
            <g key={s.label}>
              {i < STEPS.length - 1 && <line x1={44} y1={y + 40} x2={44} y2={y + 52} stroke="var(--fig-line)" strokeWidth={1.4} markerEnd="url(#achStep)" />}
              <circle cx={44} cy={y + 20} r={15} fill={s.color} opacity={0.2} stroke={s.color} strokeWidth={1.4} />
              <text x={44} y={y + 25} textAnchor="middle" className="fig-value" style={{ fill: s.color }}>
                {i + 1}
              </text>
              <text x={76} y={y + 14} className="fig-value" style={{ fill: 'var(--text)' }}>
                {s.label}
              </text>
              <text x={76} y={y + 32} className="fig-note" style={{ fontSize: 11 }}>
                {s.text}
              </text>
            </g>
          )
        })}
      </svg>
    </Figure>
  )
}
