import Figure, { type FigureProps } from '../../components/Figure'
import { infusionSid, SOLUTIONS } from './fl'

/**
 * Zusammensetzung kristalloider Lösungen im Vergleich mit Plasma: Natrium,
 * Chlorid, metabolisierbare Anionen und die daraus folgende effektive SID.
 */

const W = 640
const H = 330
const PAD = { l: 50, r: 16, t: 40, b: 74 }
const MAX = 160

export default function FlCrystalloids(props: FigureProps) {
  const plotW = W - PAD.l - PAD.r
  const plotH = H - PAD.t - PAD.b
  const base = PAD.t + plotH
  const y = (v: number) => base - (v / MAX) * plotH
  const groupW = plotW / SOLUTIONS.length
  const barW = 26
  const series = [
    { key: 'na', label: 'Na⁺', color: 'var(--fig-art)' },
    { key: 'cl', label: 'Cl⁻', color: 'var(--fig-ven)' },
    { key: 'anions', label: 'Laktat/Acetat/Malat', color: 'var(--fig-cond)' },
  ] as const

  return (
    <Figure title="Zusammensetzung kristalloider Lösungen" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Natrium, Chlorid und Anionen in Plasma, Kochsalzlösung, Ringer-Laktat und balancierter Lösung">
        {[0, 40, 80, 120, 160].map((v) => (
          <g key={v}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} className="grid" />
            <text x={PAD.l - 8} y={y(v) + 4} textAnchor="end" className="tick">
              {v}
            </text>
          </g>
        ))}
        <text className="axis-label" transform={`translate(14 ${PAD.t + plotH / 2}) rotate(-90)`} textAnchor="middle">
          Konzentration [mmol/l]
        </text>
        {/* Plasmachlorid als Referenzlinie */}
        <line x1={PAD.l} x2={W - PAD.r} y1={y(103)} y2={y(103)} className="fig-dash" />
        <text x={W - PAD.r} y={y(103) - 4} textAnchor="end" className="fig-note">
          Cl⁻ im Plasma 103
        </text>

        {SOLUTIONS.map((s, i) => {
          const gx = PAD.l + i * groupW + (groupW - 3 * barW - 8) / 2
          const sid = infusionSid(s)
          return (
            <g key={s.name}>
              {series.map((ser, j) => {
                const v = s[ser.key]
                return (
                  <g key={ser.key}>
                    <rect x={gx + j * (barW + 4)} y={y(v)} width={barW} height={base - y(v)} fill={ser.color} opacity={0.85} />
                    {v > 0 && (
                      <text x={gx + j * (barW + 4) + barW / 2} y={y(v) - 4} textAnchor="middle" className="fig-note">
                        {v}
                      </text>
                    )}
                  </g>
                )
              })}
              <text x={PAD.l + i * groupW + groupW / 2} y={base + 18} textAnchor="middle" className="fig-label">
                {s.name}
              </text>
              <text x={PAD.l + i * groupW + groupW / 2} y={base + 34} textAnchor="middle" className="fig-note">
                SID {i === 0 ? 'ca. 40' : sid} · {s.osm} mosmol/l
              </text>
            </g>
          )
        })}

        {series.map((ser, j) => (
          <g key={ser.key} transform={`translate(${PAD.l + j * 150} ${H - 14})`}>
            <rect x={0} y={-9} width={12} height={10} fill={ser.color} opacity={0.85} />
            <text x={18} y={0} className="fig-note">
              {ser.label}
            </text>
          </g>
        ))}
        <text x={PAD.l} y={18} className="fig-note">
          SID der Lösung = Na⁺ + K⁺ − Cl⁻ nach Verstoffwechselung der organischen Anionen
        </text>
      </svg>
    </Figure>
  )
}
