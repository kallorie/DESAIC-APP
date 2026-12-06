import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { ICTERUS_TYPES } from './models/leber'

/**
 * Drei Formen des Ikterus trennen sich an wenigen Befunden: welches Bilirubin
 * überwiegt, ob Bilirubin im Urin erscheint und ob der Stuhl entfärbt ist. Die
 * Auswahl hebt eine Form hervor und zeigt das zugehörige Muster.
 */

const W = 700
const H = 300
const COLS = [
  { key: 'bilirubin' as const, label: 'Bilirubin' },
  { key: 'urin' as const, label: 'Urin' },
  { key: 'stuhl' as const, label: 'Stuhl' },
]
const COL_X = [250, 420, 575]
const ROW_Y = (i: number) => 96 + i * 56

export default function IcterusTypes(props: FigureProps) {
  const [sel, setSel] = useState(0)
  const active = ICTERUS_TYPES[sel]

  return (
    <Figure title="Formen des Ikterus" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Unterscheidung von prä-, intra- und posthepatischem Ikterus">
        <text x={16} y={26} className="fig-label">
          Drei Befunde trennen die Formen
        </text>

        {COLS.map((c, i) => (
          <text key={c.key} x={COL_X[i]} y={74} textAnchor="middle" className="fig-value">
            {c.label}
          </text>
        ))}

        {ICTERUS_TYPES.map((t, r) => {
          const on = r === sel
          return (
            <g key={t.id} onClick={() => setSel(r)} style={{ cursor: 'pointer' }}>
              <rect
                x={16}
                y={ROW_Y(r) - 22}
                width={W - 32}
                height={48}
                rx={6}
                fill={on ? 'var(--brand-soft)' : 'transparent'}
                stroke={on ? 'var(--brand)' : 'var(--fig-line)'}
                strokeWidth={on ? 1.4 : 0.5}
              />
              <text x={32} y={ROW_Y(r) + 4} className="fig-value">
                {t.label}
              </text>
              <text x={32} y={ROW_Y(r) + 20} className="fig-note">
                {t.ursache}
              </text>
              {COLS.map((c, i) => (
                <text key={c.key} x={COL_X[i]} y={ROW_Y(r) + 6} textAnchor="middle" className="fig-note">
                  {t[c.key]}
                </text>
              ))}
            </g>
          )
        })}

        <text x={16} y={H - 10} className="fig-note">
          Entfärbter Stuhl und fehlendes Urobilinogen sprechen für eine Cholestase; ein rein indirektes Bilirubin für
          eine Hämolyse.
        </text>
      </svg>

      <div className="controls">
        <div className="segmented">
          {ICTERUS_TYPES.map((t, r) => (
            <button key={t.id} type="button" className={r === sel ? 'is-active' : ''} onClick={() => setSel(r)}>
              {t.label}
            </button>
          ))}
        </div>
        <p className="fig-note">
          {active.label}: {active.ursache}. Bilirubin {active.bilirubin}, {active.urin}, Stuhl {active.stuhl}.
        </p>
      </div>
    </Figure>
  )
}
