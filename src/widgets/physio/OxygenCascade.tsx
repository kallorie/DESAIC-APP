import Figure, { type FigureProps } from '../../components/Figure'
import { MMHG_PER_KPA } from './models/physiology'

/**
 * Sauerstoffkaskade als Stufendiagramm: Partialdruckgefälle von der
 * Umgebungsluft bis zum Mitochondrium, mit der Ursache jeder Stufe.
 */

const W = 640
const H = 380
const PAD = { l: 58, r: 14, t: 18, b: 92 }

interface Station {
  label: string
  /** Partialdruck in mmHg. */
  po2: number
  /** Ursache des Abfalls zur vorherigen Station. */
  reason?: string
}

const STATIONS: Station[] = [
  { label: 'Inspirationsluft', po2: 159 },
  { label: 'Trachea', po2: 149, reason: 'Anfeuchtung' },
  { label: 'Alveole', po2: 104, reason: 'CO₂-Zumischung' },
  { label: 'arteriell', po2: 95, reason: 'Shunt, V̇/Q̇' },
  { label: 'gemischtvenös', po2: 40, reason: 'O₂-Abgabe' },
  { label: 'Mitochondrium', po2: 5, reason: 'Verbrauch' },
]

const MAX = 170

export default function OxygenCascade(props: FigureProps) {
  const innerW = W - PAD.l - PAD.r
  const innerH = H - PAD.t - PAD.b
  const step = innerW / STATIONS.length
  const y = (mmHg: number) => PAD.t + innerH - (mmHg / MAX) * innerH

  // Treppenzug über alle Stationen
  let stair = ''
  STATIONS.forEach((s, i) => {
    const x0 = PAD.l + i * step
    const x1 = x0 + step
    stair += `${i === 0 ? 'M' : 'L'}${x0.toFixed(1)},${y(s.po2).toFixed(1)}L${x1.toFixed(1)},${y(s.po2).toFixed(1)}`
  })
  const area = `${stair}L${(PAD.l + innerW).toFixed(1)},${PAD.t + innerH}L${PAD.l},${PAD.t + innerH}Z`

  const ticks = [0, 40, 80, 120, 160]

  return (
    <Figure title="Sauerstoffkaskade" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Sauerstoffkaskade von der Inspirationsluft bis zum Mitochondrium">
        {ticks.map((t) => (
          <g key={t}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(t)} y2={y(t)} className="grid" />
            <text x={PAD.l - 8} y={y(t) + 4} textAnchor="end" className="tick">
              {t}
            </text>
          </g>
        ))}
        <text className="axis-label" transform={`translate(14 ${PAD.t + innerH / 2}) rotate(-90)`} textAnchor="middle">
          PO₂ [mmHg]
        </text>

        <path d={area} fill="var(--fig-art)" opacity="0.14" />
        <path d={stair} fill="none" stroke="var(--fig-art)" strokeWidth="2.5" strokeLinejoin="round" />

        {STATIONS.map((s, i) => {
          const x0 = PAD.l + i * step
          const cx = x0 + step / 2
          return (
            <g key={s.label}>
              {i > 0 && <line x1={x0} x2={x0} y1={y(STATIONS[i - 1].po2)} y2={y(s.po2)} stroke="var(--fig-art)" strokeWidth="2.5" />}
              <circle cx={cx} cy={y(s.po2)} r="3.5" fill="var(--fig-art)" />
              <text x={cx} y={y(s.po2) - 10} textAnchor="middle" className="fig-value">
                {s.po2} mmHg
              </text>
              <text x={cx} y={y(s.po2) - 22} textAnchor="middle" className="fig-note">
                {(s.po2 / MMHG_PER_KPA).toLocaleString('de-DE', { maximumFractionDigits: 1 })} kPa
              </text>
              <line x1={cx} x2={cx} y1={PAD.t + innerH} y2={PAD.t + innerH + 6} stroke="var(--fig-line)" strokeWidth="1" />
              <text x={cx} y={PAD.t + innerH + 22} textAnchor="middle" className="fig-label">
                {s.label}
              </text>
              {s.reason && (
                <g>
                  <line x1={x0} x2={x0} y1={y(STATIONS[i - 1].po2)} y2={y(s.po2)} className="fig-dash" />
                  <text x={x0} y={PAD.t + innerH + 42} textAnchor="middle" className="fig-note">
                    ↓ {s.reason}
                  </text>
                </g>
              )}
            </g>
          )
        })}

        <line x1={PAD.l} x2={W - PAD.r} y1={PAD.t + innerH} y2={PAD.t + innerH} stroke="var(--fig-line)" strokeWidth="1.2" />
        <line x1={PAD.l} x2={PAD.l} y1={PAD.t} y2={PAD.t + innerH} stroke="var(--fig-line)" strokeWidth="1.2" />
      </svg>
    </Figure>
  )
}
