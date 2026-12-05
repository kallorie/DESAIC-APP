import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Abhängigkeit des Sauerstoffverbrauchs vom Sauerstoffangebot: Oberhalb des
 * kritischen Angebots ist der Verbrauch angebotsunabhängig, darunter fällt er
 * linear ab, und der Laktatspiegel steigt.
 */

const W = 560
const H = 290
const PAD = { l: 56, r: 56, t: 20, b: 46 }
const DO2_MAX = 800
const VO2 = 130
const ER_MAX = 0.4
const DO2_CRIT = VO2 / ER_MAX

export default function SupplyDependency(props: FigureProps) {
  const x = (d: number) => PAD.l + (d / DO2_MAX) * (W - PAD.l - PAD.r)
  const y = (v: number) => PAD.t + (1 - v / 200) * (H - PAD.t - PAD.b)
  const yL = (l: number) => PAD.t + (1 - l / 10) * (H - PAD.t - PAD.b)
  const pts = Array.from({ length: 81 }, (_, i) => (i / 80) * DO2_MAX)
  const vo2 = pts.map((d, i) => `${i ? 'L' : 'M'}${x(d).toFixed(1)},${y(Math.min(VO2, d * ER_MAX)).toFixed(1)}`).join('')
  const lact = pts
    .map((d, i) => {
      const l = d >= DO2_CRIT ? 1 : 1 + ((DO2_CRIT - d) / DO2_CRIT) * 9
      return `${i ? 'L' : 'M'}${x(d).toFixed(1)},${yL(Math.min(10, l)).toFixed(1)}`
    })
    .join('')
  return (
    <Figure title="Kritisches Sauerstoffangebot" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Sauerstoffverbrauch gegen Sauerstoffangebot">
        {[0, 50, 100, 150, 200].map((v) => (
          <g key={v}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} className="grid" />
            <text x={PAD.l - 8} y={y(v) + 4} textAnchor="end" className="tick">
              {v}
            </text>
          </g>
        ))}
        {[0, 2, 4, 6, 8, 10].map((v) => (
          <text key={v} x={W - PAD.r + 8} y={yL(v) + 4} className="tick">
            {v}
          </text>
        ))}
        {[0, 200, 400, 600, 800].map((v) => (
          <text key={v} x={x(v)} y={H - PAD.b + 18} textAnchor="middle" className="tick">
            {v}
          </text>
        ))}
        <text x={(PAD.l + W - PAD.r) / 2} y={H - 8} textAnchor="middle" className="axis-label">
          O₂-Angebot DO₂I [ml/min/m²]
        </text>
        <text className="axis-label" transform={`translate(14 ${(PAD.t + H - PAD.b) / 2}) rotate(-90)`} textAnchor="middle">
          O₂-Verbrauch VO₂I [ml/min/m²]
        </text>
        <text className="axis-label" transform={`translate(${W - 10} ${(PAD.t + H - PAD.b) / 2}) rotate(90)`} textAnchor="middle">
          Laktat [mmol/l]
        </text>
        <rect x={PAD.l} y={PAD.t} width={x(DO2_CRIT) - PAD.l} height={H - PAD.t - PAD.b} className="fig-area-art" />
        <line x1={x(DO2_CRIT)} x2={x(DO2_CRIT)} y1={PAD.t} y2={H - PAD.b} className="fig-dash" />
        <text x={x(DO2_CRIT) + 6} y={PAD.t + 14} className="fig-label">
          DO₂ kritisch
        </text>
        <text x={PAD.l + 8} y={PAD.t + 14} className="fig-note">
          angebotsabhängig, anaerob
        </text>
        <text x={x(560)} y={y(VO2) - 10} textAnchor="middle" className="fig-note">
          angebotsunabhängig: Extraktion steigt
        </text>
        <path d={vo2} className="fig-art" />
        <path d={lact} className="fig-ven" strokeDasharray="6 4" />
        <text x={x(150)} y={yL(5.6)} className="fig-label" style={{ fill: 'var(--fig-ven)' }}>
          Laktat
        </text>
        <text x={x(700)} y={y(VO2) + 18} textAnchor="middle" className="fig-label" style={{ fill: 'var(--fig-art)' }}>
          VO₂
        </text>
        <line x1={x(550)} x2={x(550)} y1={H - PAD.b} y2={H - PAD.b - 8} className="fig-line" />
        <text x={x(550)} y={H - PAD.b - 12} textAnchor="middle" className="fig-note">
          Norm
        </text>
      </svg>
    </Figure>
  )
}
