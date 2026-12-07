import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { DISCHARGE_SCORES, scoreMax, scoreReady, scoreTotal } from './models/pacu'

/**
 * Verlegungs- und Entlassungsscores im Vergleich: klassischer Aldrete-Score
 * (fünf Kategorien, ab 9 Punkten), erweiterter Aldrete-Score (sieben
 * Kategorien, ab 12 Punkten, keine Kategorie mit 0) und PADSS für die
 * Entlassung ambulanter Patienten nach Hause (ab 9 von 10 Punkten).
 */

const X0 = 16
const NAME = 116
const CELL = 196
const ROW = 32
const TOP = 34

export default function PacuDischarge(props: FigureProps) {
  const [which, setWhich] = useState(1)
  const score = DISCHARGE_SCORES[which]
  const [vals, setVals] = useState<number[][]>(() => DISCHARGE_SCORES.map((s) => s.items.map((_, i) => (i === 0 ? 1 : 2))))
  const v = vals[which]
  const total = scoreTotal(v)
  const ready = scoreReady(score, v)
  const zero = score.noZero && v.some((x) => x === 0)
  const set = (row: number, level: number) =>
    setVals(vals.map((arr, k) => (k === which ? arr.map((x, r) => (r === row ? level : x)) : arr)))
  const H = TOP + score.items.length * ROW + 78
  const barW = 3 * CELL
  const bx = (p: number) => X0 + NAME + (p / scoreMax(score)) * barW
  return (
    <Figure title="Verlegungs- und Entlassungskriterien" interactive {...props}>
      <div className="chips row">
        {DISCHARGE_SCORES.map((s, i) => (
          <button key={s.id} type="button" className={`chip ${i === which ? 'on' : ''}`} onClick={() => setWhich(i)}>
            {s.label}
          </button>
        ))}
      </div>
      <svg
        viewBox={`0 0 720 ${H}`}
        className="chart"
        role="img"
        aria-label={`${score.label}: ${total} von ${scoreMax(score)} Punkten, ${ready ? 'Kriterium erfüllt' : 'Kriterium nicht erfüllt'}`}
      >
        {[0, 1, 2].map((p) => (
          <text key={p} x={X0 + NAME + p * CELL + CELL / 2} y={20} textAnchor="middle" className="fig-note">
            {p} {p === 1 ? 'Punkt' : 'Punkte'}
          </text>
        ))}
        {score.items.map((it, r) => (
          <g key={it.name}>
            <text x={X0} y={TOP + r * ROW + 20} className="fig-label">
              {it.name}
            </text>
            {it.levels.map((l, p) => {
              const on = v[r] === p
              const tone = p === 0 ? 'var(--bad)' : p === 1 ? 'var(--fig-cond)' : 'var(--brand)'
              return (
                <g key={p} onClick={() => set(r, p)} style={{ cursor: 'pointer' }}>
                  <rect
                    x={X0 + NAME + p * CELL + 2}
                    y={TOP + r * ROW + 2}
                    width={CELL - 4}
                    height={ROW - 4}
                    rx={6}
                    fill={on ? tone : 'var(--surface)'}
                    stroke="var(--fig-line)"
                    strokeWidth={on ? 0 : 1}
                    opacity={on ? 0.9 : 1}
                  />
                  <text
                    x={X0 + NAME + p * CELL + CELL / 2}
                    y={TOP + r * ROW + 20}
                    textAnchor="middle"
                    className="fig-note"
                    style={{ fill: on ? 'var(--surface)' : 'var(--text)' }}
                  >
                    {l}
                  </text>
                </g>
              )
            })}
          </g>
        ))}
        <g transform={`translate(0 ${TOP + score.items.length * ROW + 14})`}>
          <rect x={bx(0)} y={0} width={barW} height={12} rx={6} fill="var(--fig-line)" opacity={0.15} />
          <rect x={bx(0)} y={0} width={bx(total) - bx(0)} height={12} rx={6} fill={ready ? 'var(--brand)' : 'var(--bad)'} />
          <line
            x1={bx(score.threshold)}
            x2={bx(score.threshold)}
            y1={-6}
            y2={18}
            stroke="var(--text)"
            strokeWidth={2}
            strokeDasharray="4 3"
          />
          <text x={bx(score.threshold)} y={32} textAnchor="middle" className="fig-note">
            Schwelle {score.threshold}
          </text>
          <text x={X0} y={10} className="fig-label">
            Summe
          </text>
          <text x={X0} y={56} className="fig-value" style={{ fontSize: 15, fill: ready ? 'var(--brand)' : 'var(--bad)' }}>
            {total} von {scoreMax(score)} Punkten:{' '}
            {ready ? `${score.goal} möglich` : zero ? 'eine Kategorie mit 0 Punkten' : 'Schwelle nicht erreicht'}
          </text>
        </g>
      </svg>
      <div className="controls">
        <p className="muted small">
          Felder anklicken, um eine Kategorie zu bewerten. Beim Aldrete-Score und seiner erweiterten Form darf keine Kategorie mit 0 Punkten
          bewertet sein. Nach Regionalanästhesie kommt eine rückläufige motorische Blockade (Bromage unter II) hinzu, nach ambulanten
          Eingriffen die Begleitperson und schriftliche Verhaltensregeln.
        </p>
      </div>
    </Figure>
  )
}
