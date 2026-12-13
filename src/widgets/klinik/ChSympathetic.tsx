import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { SYMP_BLOCKS } from './models/chronschmerz'

/**
 * Höhenlokalisation der Sympathikusblockaden entlang der Wirbelsäule
 * mit Indikation und typischem Risiko.
 */

const TOP = 16
const STEP = 9.2
const y = (seg: number) => TOP + seg * STEP + STEP / 2
const REGIONS = [
  { label: 'HWS', from: 0, to: 7 },
  { label: 'BWS', from: 7, to: 19 },
  { label: 'LWS', from: 19, to: 24 },
  { label: 'Sakrum, Steiß', from: 24, to: 26 },
]

export default function ChSympathetic(props: FigureProps) {
  const [id, setId] = useState('coeliacus')
  const b = SYMP_BLOCKS.find((s) => s.id === id) ?? SYMP_BLOCKS[0]
  const wrap = (s: string, n: number) =>
    s.split(' ').reduce<string[]>((acc, w) => {
      const last = acc[acc.length - 1]
      if (last !== undefined && (last + ' ' + w).length <= n) acc[acc.length - 1] = last + ' ' + w
      else acc.push(w)
      return acc
    }, [])
  return (
    <Figure title="Sympathikusblockaden" interactive {...props}>
      <div className="chips row">
        {SYMP_BLOCKS.map((s) => (
          <button key={s.id} type="button" className={`chip ${s.id === id ? 'on' : ''}`} onClick={() => setId(s.id)}>
            {s.label}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 720 270" className="chart" role="img" aria-label={`${b.label} auf Höhe ${b.levelLabel}`}>
        {Array.from({ length: 26 }, (_, i) => (
          <rect
            key={i}
            x={i >= 24 ? 92 : 80}
            y={TOP + i * STEP + 1}
            width={i >= 24 ? 36 : 60}
            height={STEP - 2}
            rx={2}
            fill="var(--fig-line)"
            opacity={0.22}
          />
        ))}
        {REGIONS.map((r) => (
          <text key={r.label} x={70} y={(y(r.from) + y(r.to - 1)) / 2 + 4} textAnchor="end" className="fig-note" style={{ fontSize: 10.5 }}>
            {r.label}
          </text>
        ))}
        {SYMP_BLOCKS.map((s) => {
          const on = s.id === id
          return (
            <g key={s.id} onClick={() => setId(s.id)} style={{ cursor: 'pointer' }}>
              <circle cx={152} cy={y(s.level)} r={on ? 7 : 4.5} fill={on ? 'var(--bad)' : 'var(--fig-cond)'} />
              <line
                x1={160}
                x2={on ? 260 : 176}
                y1={y(s.level)}
                y2={y(s.level)}
                stroke={on ? 'var(--bad)' : 'var(--fig-grid)'}
                strokeWidth={on ? 2 : 1}
              />
              {!on && (
                <text x={180} y={y(s.level) + 4} className="fig-note" style={{ fontSize: 10 }}>
                  {s.levelLabel}
                </text>
              )}
            </g>
          )
        })}
        <g transform={`translate(270,${Math.min(Math.max(y(b.level) - 30, 14), 150)})`}>
          <rect x={0} y={0} width={440} height={104} rx={8} fill="var(--surface)" stroke="var(--bad)" strokeWidth={1.5} />
          <text x={14} y={22} className="fig-label">
            {b.label} · {b.levelLabel}
          </text>
          {wrap(b.indication, 62).map((l, i) => (
            <text key={i} x={14} y={44 + i * 15} className="fig-note">
              {l}
            </text>
          ))}
          {wrap(`Risiko: ${b.risk}`, 62).map((l, i, arr) => (
            <text key={i} x={14} y={104 - 12 - (arr.length - 1 - i) * 15} className="fig-note" style={{ fill: 'var(--bad)' }}>
              {l}
            </text>
          ))}
        </g>
      </svg>
      <div className="controls">
        <p className="muted small">
          Die Blockade wird mit Lokalanästhetikum unter Bildwandler-, CT- oder Ultraschallkontrolle durchgeführt; die Neurolyse mit Alkohol
          oder Phenol ist Tumorschmerzen vorbehalten. Erfolgszeichen ist der Temperaturanstieg der Extremität.
        </p>
      </div>
    </Figure>
  )
}
