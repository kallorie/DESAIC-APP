import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { INDEX_CASES, INDEX_TARGET } from './models/eeg'

/**
 * Indexmonitore auf einer Skala von 0 bis 100: dieselbe Zahl bedeutet nicht
 * denselben Zustand. Jeder Fall zeigt den angezeigten Wert, den wirklichen
 * Zustand und die Fehlentscheidung, zu der der Wert verleitet.
 */

const W = 620
const H = 212
const P = { l: 40, r: 40 }
const BAR_Y = 86
const BAR_H = 26

const ZONES = [
  { from: 0, to: 20, label: 'Burst Suppression' },
  { from: 20, to: 40, label: 'tiefe Narkose' },
  { from: 40, to: 60, label: 'Allgemeinanästhesie' },
  { from: 60, to: 80, label: 'Sedierung' },
  { from: 80, to: 100, label: 'wach' },
]

export default function DepthIndexPitfalls(props: FigureProps) {
  const [id, setId] = useState(INDEX_CASES[0].id)
  const c = INDEX_CASES.find((x) => x.id === id) ?? INDEX_CASES[0]
  const x = (v: number) => P.l + (v / 100) * (W - P.l - P.r)
  const inTarget = c.index >= INDEX_TARGET.low && c.index <= INDEX_TARGET.high

  return (
    <Figure title="Was ein Indexwert nicht sagt" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`${c.label}: Index ${c.index}`}>
        {ZONES.map((z) => (
          <g key={z.label}>
            <rect
              x={x(z.from)}
              y={BAR_Y}
              width={x(z.to) - x(z.from)}
              height={BAR_H}
              fill={z.from === INDEX_TARGET.low ? 'var(--brand-soft)' : 'var(--fig-fill)'}
              stroke="var(--fig-line)"
              strokeWidth={0.8}
            />
            <text x={(x(z.from) + x(z.to)) / 2} y={BAR_Y + BAR_H + 16} textAnchor="middle" className="fig-note">
              {z.label}
            </text>
          </g>
        ))}
        {[0, 20, 40, 60, 80, 100].map((v) => (
          <text key={v} x={x(v)} y={BAR_Y - 8} textAnchor="middle" className="tick">
            {v}
          </text>
        ))}
        <text x={(W - P.r + P.l) / 2} y={BAR_Y + BAR_H + 44} textAnchor="middle" className="axis-label">
          angezeigter Index
        </text>

        {/* Zeiger auf den angezeigten Wert */}
        <polygon
          points={`${x(c.index)},${BAR_Y - 22} ${x(c.index) - 7},${BAR_Y - 34} ${x(c.index) + 7},${BAR_Y - 34}`}
          fill="var(--fig-art)"
        />
        <text x={x(c.index)} y={BAR_Y - 40} textAnchor="middle" className="fig-value">
          {c.index}
        </text>
        <line x1={x(c.index)} x2={x(c.index)} y1={BAR_Y} y2={BAR_Y + BAR_H} stroke="var(--fig-art)" strokeWidth={2.4} />

        <text x={P.l} y={20} className="fig-label">
          {c.label}
        </text>
        <text x={P.l} y={BAR_Y + BAR_H + 66} className="fig-note">
          wirklicher Zustand: {c.state}
        </text>
        <text x={P.l} y={BAR_Y + BAR_H + 82} className="fig-note">
          Folge: {c.risk}
        </text>
        <text x={W - P.r} y={BAR_Y + BAR_H + 66} textAnchor="end" className="fig-note">
          {inTarget ? 'im Zielbereich' : 'außerhalb des Zielbereichs'}
        </text>
      </svg>
      <div className="controls">
        <div className="segmented">
          {INDEX_CASES.map((k) => (
            <button key={k.id} className={k.id === id ? 'is-active' : ''} onClick={() => setId(k.id)}>
              {k.label}
            </button>
          ))}
        </div>
        <p className="muted small">
          Der Zielbereich 40 bis 60 gilt für GABAerge Anästhetika. Ketamin, Lachgas, Dexmedetomidin, Muskelaktivität, Relaxanzien,
          hohes Alter und Hypothermie verschieben den Wert, ohne dass sich die Tiefe der Hypnose entsprechend ändert.
        </p>
      </div>
    </Figure>
  )
}
