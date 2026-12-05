import Figure, { type FigureProps } from '../../components/Figure'
import { amplitudes, rawEeg, type Amplitudes } from './eeg'

/**
 * Schematische Roh-EEG-Abschnitte von wach bis isoelektrisch unter zunehmender
 * Propofol-Dosis, je 4 s, gleicher Amplitudenmaßstab.
 */

const W = 680
const ROW = 50
const L = 168
const R = 12
const T = 14
const SECONDS = 4

const ROWS: { label: string; sub: string; a: Amplitudes; bsr?: number; flat?: boolean }[] = [
  { label: 'Wach', sub: 'niedrige Amplitude, Beta/Gamma', a: amplitudes('propofol', 0, 40) },
  { label: 'Paradoxe Erregung', sub: 'Beta-Zunahme bei Sedierung', a: amplitudes('propofol', 0.2, 40) },
  { label: 'Sedierung', sub: 'Übergang, erste langsame Wellen', a: amplitudes('propofol', 0.32, 40) },
  { label: 'Slow-Delta + Alpha', sub: 'chirurgische Narkosetiefe', a: amplitudes('propofol', 0.5, 40) },
  { label: 'Slow-Delta', sub: 'tiefe Narkose, Alpha schwindet', a: { slow: 60, delta: 40, theta: 3, alpha: 1.5, spindle: 0, beta: 0.3, gamma: 0.1 } },
  { label: 'Burst Suppression', sub: 'Bursts im Wechsel mit < 5 µV', a: amplitudes('propofol', 0.8, 40), bsr: 0.6 },
  { label: 'Isoelektrisch', sub: 'Nulllinie', a: amplitudes('propofol', 0.8, 40), flat: true },
]

export default function EegRawStates(props: FigureProps) {
  const H = T + ROWS.length * ROW + 30
  const plotW = W - L - R
  const max = 70
  return (
    <Figure title="Roh-EEG-Muster mit zunehmender Narkosetiefe" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Sieben schematische Roh-EEG-Abschnitte von wach bis isoelektrisch">
        {ROWS.map((row, r) => {
          const mid = T + r * ROW + ROW / 2
          const sig = row.flat ? rawEeg(row.a, SECONDS, 100, 9).map((v) => v * 0.03) : rawEeg(row.a, SECONDS, 100, 20 + r, row.bsr ?? 0)
          const d = sig
            .map((v, i) => {
              const x = L + (i / sig.length) * plotW
              const y = mid - (Math.max(-max, Math.min(max, v)) / max) * (ROW / 2 - 2)
              return `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`
            })
            .join(' ')
          return (
            <g key={row.label}>
              {r > 0 && <line x1={8} x2={W - R} y1={mid - ROW / 2} y2={mid - ROW / 2} className="grid" />}
              <text x={8} y={mid - 2} className="fig-label">
                {row.label}
              </text>
              <text x={8} y={mid + 12} className="fig-note">
                {row.sub}
              </text>
              <path d={d} className={r >= 5 ? 'fig-ven' : 'fig-art'} style={{ strokeWidth: 1 }} />
            </g>
          )
        })}
        <line x1={L} x2={L + plotW / SECONDS} y1={H - 16} y2={H - 16} className="fig-line" />
        <text x={L + plotW / SECONDS / 2} y={H - 4} textAnchor="middle" className="fig-note">
          1 s
        </text>
        <line x1={W - R - 4} x2={W - R - 4} y1={H - 16} y2={H - 16 - (50 / max) * (ROW / 2 - 2)} className="fig-line" />
        <text x={W - R - 8} y={H - 18} textAnchor="end" className="fig-note">
          50 µV
        </text>
        <text x={L} y={H - 4} className="fig-note" dx={plotW / SECONDS + 14}>
          Propofol-Dosis von oben nach unten zunehmend
        </text>
      </svg>
    </Figure>
  )
}
