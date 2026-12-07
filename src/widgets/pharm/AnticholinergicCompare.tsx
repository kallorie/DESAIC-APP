import Figure, { type FigureProps } from '../../components/Figure'
import { ANTICHOLINERGICS } from './models/vegetativ'

/**
 * Die drei perioperativ relevanten Anticholinergika unterscheiden sich in der
 * ZNS-Gängigkeit (tertiär versus quartär), im Verhältnis von Tachykardie zu
 * antisekretorischer Wirkung und in der Wirkdauer. Atropin ist das Mittel der
 * Wahl bei Bradykardie, Glycopyrronium die ZNS-freie Kombination mit Neostigmin.
 */

const W = 720
const COLS = [
  { key: 'zns', label: 'ZNS', x: 170 },
  { key: 'tachykardie', label: 'Tachykardie', x: 290 },
  { key: 'antisialagog', label: 'Antisekretorisch', x: 410 },
  { key: 'wirkdauer', label: 'Wirkdauer', x: 560 },
] as const
const ROW_H = 72
const TOP = 60

export default function AnticholinergicCompare(props: FigureProps) {
  return (
    <Figure title="Anticholinergika im Vergleich" {...props}>
      <svg viewBox={`0 0 ${W} ${TOP + ANTICHOLINERGICS.length * ROW_H + 10}`} className="chart" role="img" aria-label="Vergleich von Atropin, Glycopyrronium und Scopolamin">
        <text x={16} y={34} className="fig-value" style={{ fill: 'var(--text)' }}>
          Wirkstoff
        </text>
        {COLS.map((c) => (
          <text key={c.key} x={c.x} y={34} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
            {c.label}
          </text>
        ))}
        <line x1={16} y1={46} x2={W - 16} y2={46} stroke="var(--fig-line)" strokeWidth={0.8} />
        {ANTICHOLINERGICS.map((a, i) => {
          const y = TOP + i * ROW_H
          return (
            <g key={a.name}>
              <text x={16} y={y + 18} className="fig-value" style={{ fill: 'var(--brand)', fontSize: 13 }}>
                {a.name}
              </text>
              {COLS.map((c) => (
                <text key={c.key} x={c.x} y={y + 18} className="fig-note" style={{ fontSize: 11 }}>
                  {a[c.key]}
                </text>
              ))}
              <text x={16} y={y + 44} className="fig-note" style={{ fontSize: 10.5, fontStyle: 'italic' }}>
                {a.besonderheit}
              </text>
              <line x1={16} y1={y + 58} x2={W - 16} y2={y + 58} stroke="var(--fig-line)" strokeWidth={0.3} />
            </g>
          )
        })}
      </svg>
    </Figure>
  )
}
