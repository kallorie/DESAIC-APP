import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Körperliche Belastbarkeit in metabolischen Äquivalenten (MET) mit typischen
 * Alltagstätigkeiten und der klinischen Schwelle von 4 MET, die etwa zwei
 * Stockwerken Treppensteigen entspricht.
 */

const W = 720
const H = 320
const PAD = { l: 60, r: 20, t: 34, b: 46 }
const MAX = 12

const ACTS = [
  { m: 1, t: 'Ruhe, Essen, Anziehen' },
  { m: 2.5, t: 'Gehen in der Wohnung, leichte Hausarbeit' },
  { m: 3.5, t: 'ebenes Gehen mit 5 km/h' },
  { m: 4.5, t: 'zwei Stockwerke Treppen, Gartenarbeit' },
  { m: 6, t: 'Fahrradfahren, Tanzen, schwere Hausarbeit' },
  { m: 8, t: 'Joggen, Tennis (Einzel)' },
  { m: 10.5, t: 'Schwimmen zügig, Bergsteigen' },
]

export default function PreMetsLadder(props: FigureProps) {
  const pw = W - PAD.l - PAD.r
  const ph = H - PAD.t - PAD.b
  const x = (m: number) => PAD.l + (m / MAX) * pw
  const rowH = ph / ACTS.length
  return (
    <Figure title="Belastbarkeit in metabolischen Äquivalenten" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Alltagstätigkeiten nach MET geordnet, Schwelle bei 4 MET">
        <rect x={PAD.l} y={PAD.t} width={x(4) - PAD.l} height={ph} fill="var(--fig-art)" opacity="0.08" />
        {[0, 2, 4, 6, 8, 10, 12].map((m) => (
          <g key={m}>
            <line x1={x(m)} x2={x(m)} y1={PAD.t} y2={PAD.t + ph} className="grid" />
            <text x={x(m)} y={PAD.t + ph + 16} textAnchor="middle" className="tick">
              {m}
            </text>
          </g>
        ))}
        <text x={PAD.l + pw / 2} y={H - 6} textAnchor="middle" className="axis-label">
          Belastbarkeit [MET; 1 MET ≈ 3,5 ml O₂/kg/min]
        </text>
        {ACTS.map((a, i) => {
          const y = PAD.t + i * rowH + rowH / 2
          const below = a.m < 4
          const inside = x(a.m) - PAD.l > 330
          return (
            <g key={a.t}>
              <rect x={PAD.l} y={y - 11} width={x(a.m) - PAD.l} height={22} rx="4" fill={below ? 'var(--fig-art)' : 'var(--fig-ven)'} opacity={inside ? 0.85 : 0.75} />
              <text x={inside ? PAD.l + 10 : x(a.m) + 8} y={y + 4} className="fig-label" style={inside ? { fill: 'var(--surface)' } : undefined}>
                {a.t}
              </text>
            </g>
          )
        })}
        <line x1={x(4)} x2={x(4)} y1={PAD.t - 22} y2={PAD.t + ph} stroke="var(--fig-line)" strokeWidth="1.6" strokeDasharray="5 4" />
        <text x={x(4) - 6} y={PAD.t - 10} textAnchor="end" className="fig-note">
          eingeschränkt
        </text>
        <text x={x(4) + 6} y={PAD.t - 10} className="fig-note">
          ausreichend belastbar
        </text>
      </svg>
    </Figure>
  )
}
