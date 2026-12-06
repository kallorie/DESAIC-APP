import Figure, { type FigureProps } from '../../components/Figure'
import { de } from './lib/pkScale'
import { RESIDUAL_BLOCK, RESIDUAL_CONSEQUENCES } from './models/relaxanzien'

/**
 * Die Restblockade ist kein seltenes Ereignis, sondern der Regelfall, wenn
 * weder gemessen noch gezielt antagonisiert wird.
 */

const W = 690
const H = 310
const P = { l: 230, r: 72, t: 56 }
const ROW = 44
const MAX = 0.32

export default function ResidualBlockRisk(props: FigureProps) {
  const scale = (rate: number) => (rate / MAX) * (W - P.l - P.r)
  return (
    <Figure title="Restblockade im Aufwachraum" interactive={false} {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Häufigkeit einer TOF-Ratio unter 0,9 bei Ankunft im Aufwachraum">
        <text x={P.l - 220} y={26} className="fig-label">
          Anteil mit einer TOF-Ratio unter 0,9 bei Ankunft im Aufwachraum
        </text>
        {RESIDUAL_BLOCK.map((g, i) => {
          const y = P.t + i * ROW
          const color = g.id === 'gesamt' ? 'var(--fig-tissue)' : g.rate > 0.2 ? 'var(--bad)' : g.rate > 0.1 ? 'var(--warn)' : 'var(--fig-ven)'
          return (
            <g key={g.id}>
              <text x={P.l - 12} y={y + 16} textAnchor="end" className="fig-note">
                {g.label}
              </text>
              <rect x={P.l} y={y} width={Math.max(scale(g.rate), 2)} height={22} rx={3} fill={color} />
              <text x={P.l + scale(g.rate) + 10} y={y + 16} className="fig-value">
                {de(g.rate * 100, 1)} %
              </text>
              <text x={P.l + scale(g.rate) + 68} y={y + 16} className="fig-note">
                n = {g.n}
              </text>
            </g>
          )
        })}
        <line x1={P.l} x2={P.l} y1={P.t - 12} y2={P.t + RESIDUAL_BLOCK.length * ROW - 8} stroke="var(--fig-line)" strokeWidth={1.2} />
        <text x={P.l} y={H - 22} className="fig-note">
          Prospektive Kohorte von 216 Patienten; alle erhielten einen Antagonisten.
        </text>
      </svg>
      <ul className="fig-note">
        {RESIDUAL_CONSEQUENCES.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
    </Figure>
  )
}
