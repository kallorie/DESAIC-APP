import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Analgetische Potenz gegen Zeit bis zum Wirkmaximum: Die Potenz spannt vier
 * Zehnerpotenzen und sagt nichts über die Geschwindigkeit; diese folgt der
 * Lipophilie und dem nichtionisierten Anteil.
 */

const W = 620
const H = 420
const PAD = { l: 62, r: 30, t: 44, b: 76 }

interface Point {
  name: string
  /** Potenz bezogen auf Morphin i.v. = 1. */
  potency: number
  /** Zeit bis zum Wirkmaximum nach Bolus, in Minuten. */
  peak: number
  dx?: number
  dy?: number
  anchor?: 'end'
}

const POINTS: Point[] = [
  { name: 'Morphin', potency: 1, peak: 20, dx: -4, dy: -12 },
  { name: 'Pethidin', potency: 0.1, peak: 12, dy: -12 },
  { name: 'Piritramid', potency: 0.7, peak: 10, dy: 18 },
  { name: 'Fentanyl', potency: 100, peak: 5, dy: -12 },
  { name: 'Alfentanil', potency: 25, peak: 1.5, dx: 6, dy: 4 },
  { name: 'Sufentanil', potency: 1000, peak: 5, dy: -12 },
  { name: 'Remifentanil', potency: 100, peak: 1.5, dx: 4, dy: 18 },
  { name: 'Tramadol', potency: 0.1, peak: 30, dx: -10, dy: 18, anchor: 'end' as const },
]

const LOG_MIN = -1.2
const LOG_MAX = 3.2
const T_MAX = 32

export default function OpioidProfiles(props: FigureProps) {
  const x = (t: number) => PAD.l + (t / T_MAX) * (W - PAD.l - PAD.r)
  const y = (p: number) => {
    const l = Math.log10(p)
    return H - PAD.b - ((l - LOG_MIN) / (LOG_MAX - LOG_MIN)) * (H - PAD.t - PAD.b)
  }

  return (
    <Figure title="Potenz und Anschlagszeit der Opioide" {...props}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="chart"
        role="img"
        aria-label="Streudiagramm: analgetische Potenz gegen Zeit bis zum Wirkmaximum für die gebräuchlichen Opioide"
      >
        {[0.1, 1, 10, 100, 1000].map((p) => (
          <g key={p}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(p)} y2={y(p)} className="grid" />
            <text x={PAD.l - 8} y={y(p) + 4} textAnchor="end" className="tick">
              {p.toLocaleString('de-DE')}
            </text>
          </g>
        ))}
        {[0, 5, 10, 15, 20, 25, 30].map((t) => (
          <g key={t}>
            <line x1={x(t)} x2={x(t)} y1={PAD.t} y2={H - PAD.b} className="grid" />
            <text x={x(t)} y={H - PAD.b + 18} textAnchor="middle" className="tick">
              {t}
            </text>
          </g>
        ))}
        <text x={(PAD.l + W - PAD.r) / 2} y={H - PAD.b + 38} textAnchor="middle" className="axis-label">
          Zeit bis zum Wirkmaximum [min]
        </text>
        <text className="axis-label" transform={`translate(16 ${PAD.t + (H - PAD.t - PAD.b) / 2}) rotate(-90)`} textAnchor="middle">
          Potenz (Morphin i.v. = 1), logarithmisch
        </text>

        {/* Morphin als Bezug */}
        <line x1={PAD.l} x2={W - PAD.r} y1={y(1)} y2={y(1)} className="fig-dash" />

        {POINTS.map((p) => (
          <g key={p.name}>
            <circle cx={x(p.peak)} cy={y(p.potency)} r="6" fill={p.potency >= 25 ? 'var(--fig-art)' : 'var(--fig-ven)'} />
            <text x={x(p.peak) + (p.dx ?? 8)} y={y(p.potency) + (p.dy ?? 4)} textAnchor={p.anchor} className="fig-label">
              {p.name}
            </text>
          </g>
        ))}

        <text x={W - PAD.r} y={18} textAnchor="end" className="fig-note">
          rot: hochpotente μ-Agonisten der Anästhesie · blau: Substanzen der postoperativen Analgesie
        </text>
        <text x={PAD.l} y={H - 8} className="fig-note">
          Potenz und Geschwindigkeit sind unabhängig: Alfentanil ist weniger potent als Fentanyl, wirkt aber schneller an.
        </text>
      </svg>
    </Figure>
  )
}
