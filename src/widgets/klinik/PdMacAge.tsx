import Figure, { type FigureProps } from '../../components/Figure'

/**
 * MAC von Sevofluran und Isofluran in Abhängigkeit vom Alter. Höchster
 * Anästhetikabedarf im Säuglingsalter, Abfall zum Erwachsenen hin; Werte
 * gerundet nach Lerman et al. und Lehrbuchtabellen.
 */

const GROUPS = ['FG < 32 SSW', 'Neugeb.', '1–6 Mo', '6–12 Mo', '1–5 J', '5–12 J', '40 J', '80 J']
const SEVO: (number | null)[] = [null, 3.3, 3.2, 2.5, 2.5, 2.5, 2.1, 1.6]
const ISO: (number | null)[] = [1.28, 1.6, 1.87, 1.8, 1.6, 1.4, 1.15, 0.9]

const W = 640
const H = 300
const PAD = { l: 52, r: 20, t: 24, b: 54 }

export default function PdMacAge(props: FigureProps) {
  const step = (W - PAD.l - PAD.r) / (GROUPS.length - 1)
  const x = (i: number) => PAD.l + i * step
  const y = (v: number) => H - PAD.b - (v / 3.6) * (H - PAD.t - PAD.b)
  const line = (data: (number | null)[]) =>
    data
      .map((v, i) => (v == null ? null : `${x(i)},${y(v)}`))
      .filter(Boolean)
      .join(' ')
  return (
    <Figure title="MAC in Abhängigkeit vom Alter" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="MAC von Sevofluran und Isofluran nach Altersgruppe">
        {[0, 1, 2, 3].map((v) => (
          <g key={v}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} className="grid" />
            <text x={PAD.l - 8} y={y(v) + 4} textAnchor="end" className="tick">
              {v}
            </text>
          </g>
        ))}
        {GROUPS.map((g, i) => (
          <text key={g} x={x(i)} y={H - PAD.b + 18} textAnchor="middle" className="tick">
            {g}
          </text>
        ))}
        <text className="axis-label" transform={`translate(14 ${(PAD.t + H - PAD.b) / 2}) rotate(-90)`} textAnchor="middle">
          MAC [Vol.-%]
        </text>
        <text x={(PAD.l + W - PAD.r) / 2} y={H - 8} textAnchor="middle" className="axis-label">
          Altersgruppe
        </text>
        <polyline className="fig-art" points={line(SEVO)} />
        <polyline className="fig-ven" points={line(ISO)} />
        {SEVO.map((v, i) => v != null && <circle key={`s${i}`} cx={x(i)} cy={y(v)} r="3.5" fill="var(--fig-art)" />)}
        {ISO.map((v, i) => v != null && <circle key={`i${i}`} cx={x(i)} cy={y(v)} r="3.5" fill="var(--fig-ven)" />)}
        <text x={x(2) + 6} y={y(3.2) - 10} className="fig-label">
          Sevofluran
        </text>
        <text x={x(2) + 6} y={y(1.87) - 10} className="fig-label">
          Isofluran
        </text>
        <text x={x(2)} y={y(0.4)} textAnchor="middle" className="fig-note">
          Maximum im Säuglingsalter
        </text>
      </svg>
    </Figure>
  )
}
