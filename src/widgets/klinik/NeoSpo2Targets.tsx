import Figure, { type FigureProps } from '../../components/Figure'
import { nlsSpo2Target } from './models/neugeborene'

/** Präduktale Zielsättigung in den ersten zehn Lebensminuten nach ERC 2025. */

const W = 640
const H = 260
const L = 50
const R = 16
const T = 16
const B = 40
const sx = (m: number) => L + ((m - 2) / 9) * (W - L - R)
const sy = (s: number) => T + ((100 - s) / 50) * (H - T - B)

export default function NeoSpo2Targets(props: FigureProps) {
  const mins = Array.from({ length: 71 }, (_, i) => 3 + i * 0.1)
  const lo = mins.map((m) => [m, nlsSpo2Target(m)[0]] as const)
  const hi = mins.map((m) => [m, nlsSpo2Target(m)[1]] as const)
  const band = [...hi, ...[...lo].reverse()].map(([m, s], i) => `${i ? 'L' : 'M'}${sx(m).toFixed(1)},${sy(s).toFixed(1)}`).join('') + 'Z'
  const points: [number, string][] = [
    [3, '70–75 %'],
    [5, '80–85 %'],
    [10, '85–95 %'],
  ]
  return (
    <Figure title="Zielsättigung nach der Geburt" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Zielbereich der präduktalen Sauerstoffsättigung">
        <path d={band} fill="color-mix(in srgb, var(--fig-art) 22%, var(--surface))" stroke="var(--fig-art)" />
        <line x1={L} x2={W - R} y1={H - B} y2={H - B} className="fig-line" />
        <line x1={L} x2={L} y1={T} y2={H - B} className="fig-line" />
        {[2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((m) => (
          <text key={m} x={sx(m)} y={H - B + 16} textAnchor="middle" className="tick">
            {m}
          </text>
        ))}
        {[50, 60, 70, 80, 90, 100].map((s) => (
          <text key={s} x={L - 6} y={sy(s) + 4} textAnchor="end" className="tick">
            {s}
          </text>
        ))}
        <line x1={L} x2={W - R} y1={sy(80)} y2={sy(80)} className="fig-dash" />
        <text x={sx(5.2)} y={sy(80) + 28} className="fig-note">
          unter 80 % nach 5 min vermeiden
        </text>
        {points.map(([m, t]) => (
          <g key={m}>
            <circle cx={sx(m)} cy={sy(nlsSpo2Target(m)[1])} r={3.5} fill="var(--fig-art)" />
            <text x={sx(m)} y={sy(nlsSpo2Target(m)[1]) - 8} textAnchor="middle" className="fig-label">
              {t}
            </text>
          </g>
        ))}
        <text x={(L + W - R) / 2} y={H - 4} textAnchor="middle" className="axis-label">
          Minuten nach der Geburt
        </text>
        <text x={14} y={(T + H - B) / 2} transform={`rotate(-90 14 ${(T + H - B) / 2})`} textAnchor="middle" className="axis-label">
          präduktale SpO₂ [%]
        </text>
      </svg>
    </Figure>
  )
}
