import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Altersabhängige Normbereiche von Herzfrequenz, systolischem Blutdruck und
 * Atemfrequenz als Balken. Gerundete Richtwerte aus Lehrbuchtabellen; die
 * Grenzen variieren zwischen Quellen um einige Schläge bzw. mmHg.
 */

const ROWS = [
  { label: 'Frühgeborenes', hf: [120, 170], rr: [45, 60], af: [40, 60] },
  { label: 'Neugeborenes', hf: [100, 160], rr: [60, 75], af: [35, 50] },
  { label: 'Säugling', hf: [100, 150], rr: [70, 95], af: [30, 40] },
  { label: 'Kleinkind 1–3 J', hf: [90, 140], rr: [80, 100], af: [25, 35] },
  { label: 'Vorschulkind 3–6 J', hf: [80, 120], rr: [85, 105], af: [20, 30] },
  { label: 'Schulkind 6–12 J', hf: [70, 110], rr: [90, 115], af: [18, 25] },
  { label: 'Jugendliche', hf: [60, 100], rr: [100, 125], af: [12, 20] },
]

const W = 700
const ROW_H = 34
const TOP = 58
const H = TOP + ROWS.length * ROW_H + 30
const LABEL_W = 140
const COLS = [
  { key: 'hf' as const, title: 'Herzfrequenz [/min]', min: 40, max: 180, color: 'var(--fig-art)' },
  { key: 'rr' as const, title: 'RR systolisch [mmHg]', min: 40, max: 130, color: 'var(--fig-ven)' },
  { key: 'af' as const, title: 'Atemfrequenz [/min]', min: 0, max: 60, color: 'var(--fig-cond)' },
]
const COL_W = (W - LABEL_W - 20) / 3

export default function PdVitalNorms(props: FigureProps) {
  return (
    <Figure title="Altersabhängige Normwerte" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Normbereiche von Herzfrequenz, systolischem Blutdruck und Atemfrequenz nach Alter">
        {COLS.map((c, ci) => {
          const x0 = LABEL_W + ci * COL_W + 10
          const sx = (v: number) => x0 + ((v - c.min) / (c.max - c.min)) * (COL_W - 24)
          return (
            <g key={c.key}>
              <text x={x0 + (COL_W - 24) / 2} y={22} textAnchor="middle" className="fig-label">
                {c.title}
              </text>
              {[c.min, (c.min + c.max) / 2, c.max].map((v) => (
                <g key={v}>
                  <line x1={sx(v)} x2={sx(v)} y1={TOP - 14} y2={H - 26} className="grid" />
                  <text x={sx(v)} y={H - 10} textAnchor="middle" className="tick">
                    {v}
                  </text>
                </g>
              ))}
              {ROWS.map((r, ri) => {
                const [a, b] = r[c.key]
                const y = TOP + ri * ROW_H
                return (
                  <g key={r.label}>
                    <rect x={sx(a)} y={y} width={sx(b) - sx(a)} height={16} rx={3} fill={c.color} opacity={0.8} />
                    <text x={sx(b) + 4} y={y + 12} className="fig-note">
                      {a}–{b}
                    </text>
                  </g>
                )
              })}
            </g>
          )
        })}
        {ROWS.map((r, ri) => (
          <text key={r.label} x={8} y={TOP + ri * ROW_H + 12} className="fig-label">
            {r.label}
          </text>
        ))}
      </svg>
    </Figure>
  )
}
