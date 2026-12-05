import Figure, { type FigureProps } from '../../components/Figure'
import { BANDS } from './eeg'

/**
 * Frontale Ableitung der Narkose-EEG-Monitore (Kopf von oben) und die
 * Frequenzbänder mit je einer Beispielschwingung über 1 s.
 */

const W = 680
const H = 300

const EXAMPLE_HZ: Record<string, number> = { Slow: 0.8, Delta: 2.5, Theta: 6, Alpha: 10, Beta: 18, Gamma: 35 }

export default function EegBands(props: FigureProps) {
  const cx = 120
  const cy = 150
  const r = 100
  const electrodes = [
    { name: 'Fp1', a: -108 },
    { name: 'Fp2', a: -72 },
    { name: 'F7', a: -145 },
    { name: 'F8', a: -35 },
  ]
  const x0 = 270
  const wavW = 260
  const row = 40
  return (
    <Figure title="Frontale Ableitung und Frequenzbänder" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Kopfschema mit frontalen Elektroden und sechs Frequenzbändern">
        {/* Kopf von oben */}
        <ellipse cx={cx} cy={cy} rx={r * 0.86} ry={r} fill="var(--fig-tissue)" stroke="var(--fig-line)" strokeWidth="1.5" />
        <path d={`M${cx - 12} ${cy - r + 2} L${cx} ${cy - r - 14} L${cx + 12} ${cy - r + 2}`} fill="var(--fig-tissue)" stroke="var(--fig-line)" strokeWidth="1.5" />
        <line x1={cx} y1={cy - r} x2={cx} y2={cy + r} className="fig-dash" />
        <text x={cx} y={cy + r + 18} textAnchor="middle" className="fig-note">
          okzipital
        </text>
        <text x={cx + 18} y={cy - r - 6} className="fig-note">
          Nase
        </text>
        {electrodes.map((e) => {
          const rad = (e.a * Math.PI) / 180
          const ex = cx + Math.cos(rad) * r * 0.74
          const ey = cy + Math.sin(rad) * r * 0.84
          return (
            <g key={e.name}>
              <circle cx={ex} cy={ey} r="7" fill="var(--fig-cond)" stroke="var(--fig-line)" />
              <text x={ex} y={ey + 22} textAnchor="middle" className="fig-label">
                {e.name}
              </text>
            </g>
          )
        })}
        <circle cx={cx} cy={cy - r * 0.62} r="5" fill="var(--surface)" stroke="var(--fig-line)" />
        <text x={cx} y={cy - r * 0.62 + 18} textAnchor="middle" className="fig-note">
          Referenz
        </text>
        <text x={cx} y={cy + 40} textAnchor="middle" className="fig-note">
          Alpha wach: okzipital
        </text>
        <text x={cx} y={cy + 54} textAnchor="middle" className="fig-note">
          unter Propofol: frontal
        </text>

        {/* Bänder */}
        {BANDS.map((b, i) => {
          const y = 34 + i * row
          const hz = EXAMPLE_HZ[b.name]
          const pts = Array.from({ length: 261 }, (_, k) => {
            const t = k / 260
            const amp = 14 * (b.name === 'Gamma' ? 0.35 : b.name === 'Beta' ? 0.5 : b.name === 'Slow' ? 1 : 0.8)
            return `${k ? 'L' : 'M'}${(x0 + 120 + t * wavW).toFixed(1)} ${(y - Math.sin(2 * Math.PI * hz * t) * amp).toFixed(1)}`
          }).join(' ')
          return (
            <g key={b.name}>
              <text x={x0} y={y - 2} className="fig-label">
                {b.name}
              </text>
              <text x={x0} y={y + 12} className="fig-note">
                {b.name === 'Gamma' ? '> 25 Hz' : `${String(b.lo).replace('.', ',')}–${b.hi} Hz`}
              </text>
              <path d={pts} className={i < 3 ? 'fig-ven' : 'fig-art'} style={{ strokeWidth: 1.5 }} />
            </g>
          )
        })}
        <line x1={x0 + 120} x2={x0 + 120 + wavW} y1={H - 14} y2={H - 14} className="fig-line" />
        <text x={x0 + 120 + wavW / 2} y={H - 2} textAnchor="middle" className="fig-note">
          1 s
        </text>
      </svg>
    </Figure>
  )
}
