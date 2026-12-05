import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Spirogramm mit den statischen Lungenvolumina eines Erwachsenen von 70 kg.
 * Das Residualvolumen ist spirometrisch nicht messbar und deshalb schraffiert.
 */

const W = 620
const H = 380
const PAD = { l: 52, r: 170, t: 18, b: 40 }
const MAX = 6.5

export default function Spirogram(props: FigureProps) {
  const plotW = W - PAD.l - PAD.r
  const y = (l: number) => PAD.t + (H - PAD.t - PAD.b) * (1 - l / MAX)
  const x = (t: number) => PAD.l + (t / 10) * plotW

  const RV = 1.2
  const ERV = 1.1
  const VT = 0.5
  const IRV = 3.0
  const FRC = RV + ERV
  const TLC = RV + ERV + VT + IRV

  // Atemzüge, dann maximale Inspiration und maximale Exspiration
  const base = FRC
  let d = `M${x(0)},${y(base)}`
  for (let i = 0; i < 3; i++) {
    const t0 = i * 1.2
    d += `C${x(t0 + 0.25)},${y(base + VT)} ${x(t0 + 0.35)},${y(base + VT)} ${x(t0 + 0.6)},${y(base + VT)}`
    d += `C${x(t0 + 0.85)},${y(base)} ${x(t0 + 0.95)},${y(base)} ${x(t0 + 1.2)},${y(base)}`
  }
  d += `C${x(4.1)},${y(TLC)} ${x(4.3)},${y(TLC)} ${x(4.8)},${y(TLC)}`
  d += `C${x(5.3)},${y(RV)} ${x(5.6)},${y(RV)} ${x(6.1)},${y(RV)}`
  d += `C${x(6.6)},${y(base + VT)} ${x(6.9)},${y(base + VT)} ${x(7.3)},${y(base + VT)}`
  d += `C${x(7.7)},${y(base)} ${x(7.9)},${y(base)} ${x(8.4)},${y(base)}`
  d += `C${x(8.8)},${y(base + VT)} ${x(9.0)},${y(base + VT)} ${x(9.4)},${y(base + VT)}`
  d += `L${x(10)},${y(base)}`


  const marks = [
    { from: 0, to: RV, label: 'RV', value: '1,2 l', col: 0 },
    { from: RV, to: RV + ERV, label: 'ERV', value: '1,1 l', col: 0 },
    { from: FRC, to: FRC + VT, label: 'VT', value: '0,5 l', col: 0 },
    { from: FRC + VT, to: TLC, label: 'IRV', value: '3,0 l', col: 0 },
    { from: 0, to: FRC, label: 'FRC', value: '2,3 l', col: 1 },
    { from: RV, to: TLC, label: 'VC', value: '4,6 l', col: 2 },
    { from: 0, to: TLC, label: 'TLC', value: '5,8 l', col: 3 },
  ]
  const colX = (c: number) => W - PAD.r + 14 + c * 38

  return (
    <Figure title="Statische Lungenvolumina" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Spirogramm mit Atemzugvolumen, Reservevolumina, funktioneller Residualkapazität und Vitalkapazität">
        <defs>
          <pattern id="rv-hatch" width="6" height="6" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
            <line x1="0" y1="0" x2="0" y2="6" stroke="var(--fig-line)" strokeWidth="1" opacity="0.35" />
          </pattern>
        </defs>

        <rect x={PAD.l} y={y(RV)} width={plotW} height={y(0) - y(RV)} fill="url(#rv-hatch)" />

        {[0, 1, 2, 3, 4, 5, 6].map((l) => (
          <g key={l}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(l)} y2={y(l)} className="grid" />
            <text x={PAD.l - 8} y={y(l) + 4} textAnchor="end" className="tick">
              {l}
            </text>
          </g>
        ))}
        <text className="axis-label" transform={`translate(12 ${(PAD.t + H - PAD.b) / 2}) rotate(-90)`} textAnchor="middle">
          Volumen [l]
        </text>
        <text x={(PAD.l + W - PAD.r) / 2} y={H - 10} textAnchor="middle" className="axis-label">
          Zeit
        </text>

        {/* Hilfslinien der Niveaus */}
        {[
          { v: FRC, label: 'Atemruhelage (FRC)' },
          { v: TLC, label: 'maximale Inspiration' },
          { v: RV, label: 'maximale Exspiration' },
        ].map((l) => (
          <g key={l.label}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(l.v)} y2={y(l.v)} className="fig-dash" />
            <text x={W - PAD.r - 6} y={y(l.v) - 6} textAnchor="end" className="fig-note">
              {l.label}
            </text>
          </g>
        ))}

        <path d={d} fill="none" stroke="var(--fig-art)" strokeWidth="2.4" strokeLinejoin="round" />

        {/* Volumenklammern rechts */}
        {marks.map((m) => {
          const cx = colX(m.col)
          return (
            <g key={m.label}>
              <path
                d={`M${cx - 5},${y(m.from)} L${cx},${y(m.from)} L${cx},${y(m.to)} L${cx - 5},${y(m.to)}`}
                fill="none"
                stroke="var(--fig-line)"
                strokeWidth="1.2"
              />
              <text x={cx + 5} y={(y(m.from) + y(m.to)) / 2} className="fig-label">
                {m.label}
              </text>
              <text x={cx + 5} y={(y(m.from) + y(m.to)) / 2 + 13} className="fig-note">
                {m.value}
              </text>
            </g>
          )
        })}

        <line x1={PAD.l} x2={PAD.l} y1={PAD.t} y2={y(0)} stroke="var(--fig-line)" strokeWidth="1.2" />
        <line x1={PAD.l} x2={W - PAD.r} y1={y(0)} y2={y(0)} stroke="var(--fig-line)" strokeWidth="1.2" />
      </svg>
    </Figure>
  )
}
