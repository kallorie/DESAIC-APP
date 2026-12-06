import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Eliminationshalbwertszeiten gebräuchlicher Benzodiazepine zur Prämedikation
 * (Muttersubstanz und aktive Metaboliten) und der Einfluss des Alters.
 */

const W = 680
const H = 260
const PAD = { l: 120, r: 24, t: 24, b: 50 }
const MAXH = 100

const ROWS = [
  { name: 'Midazolam', from: 1.5, to: 3, met: 0, note: 'Wirkbeginn p. o. 20–30 min' },
  { name: 'Oxazepam', from: 5, to: 15, met: 0, note: 'keine aktiven Metaboliten' },
  { name: 'Lorazepam', from: 12, to: 16, met: 0, note: 'Glukuronidierung' },
  { name: 'Diazepam', from: 20, to: 40, met: 80, note: 'Desmethyldiazepam' },
  { name: 'Diazepam, 80 J.', from: 60, to: 90, met: 0, note: 'HWZ in Stunden ≈ Lebensalter' },
]

export default function PreBenzoHalfLife(props: FigureProps) {
  const pw = W - PAD.l - PAD.r
  const x = (h: number) => PAD.l + (h / MAXH) * pw
  const rh = (H - PAD.t - PAD.b) / ROWS.length
  return (
    <Figure title="Halbwertszeiten von Benzodiazepinen" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Balken der Eliminationshalbwertszeiten von Benzodiazepinen">
        {[0, 20, 40, 60, 80, 100].map((h) => (
          <g key={h}>
            <line x1={x(h)} x2={x(h)} y1={PAD.t} y2={H - PAD.b} className="grid" />
            <text x={x(h)} y={H - PAD.b + 16} textAnchor="middle" className="tick">
              {h}
            </text>
          </g>
        ))}
        <text x={PAD.l + pw / 2} y={H - 8} textAnchor="middle" className="axis-label">
          Eliminationshalbwertszeit [h]
        </text>
        {ROWS.map((r, i) => {
          const y = PAD.t + i * rh + rh / 2
          return (
            <g key={r.name}>
              <text x={PAD.l - 8} y={y + 4} textAnchor="end" className="fig-label">
                {r.name}
              </text>
              {r.met > 0 && <rect x={x(r.to)} y={y - 5} width={x(r.met) - x(r.to)} height={10} fill="var(--fig-ven)" opacity="0.35" />}
              <rect x={x(r.from)} y={y - 8} width={Math.max(4, x(r.to) - x(r.from))} height={16} rx="3" fill={i === 4 ? 'var(--fig-art)' : 'var(--fig-ven)'} opacity="0.85" />
              <text x={i === 4 ? x(r.from) - 8 : x(Math.max(r.to, r.met)) + 8} y={y + 4} textAnchor={i === 4 ? 'end' : 'start'} className="fig-note">
                {r.note}
              </text>
            </g>
          )
        })}
      </svg>
    </Figure>
  )
}
