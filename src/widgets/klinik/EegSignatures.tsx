import Figure, { type FigureProps } from '../../components/Figure'
import { SUBSTANCE_LABEL, amplitudes, spectrum, toDb, type Substance } from './eeg'

/**
 * Leistungsspektren der wichtigsten Substanzen bei klinisch üblicher Dosierung
 * im Vergleich mit dem Wachzustand (gestrichelt). Modellhafte Darstellung nach
 * den Signaturen bei Purdon et al. 2015.
 */

const W = 690
const PW = 210
const PH = 118
const GX = 20
const GY = 54
const L = 34
const T = 22

const PANELS: { s: Substance; depth: number; note: string }[] = [
  { s: 'propofol', depth: 0.5, note: 'Slow-Delta + kohärentes Alpha' },
  { s: 'sevofluran', depth: 0.55, note: 'wie Propofol, zusätzlich Theta' },
  { s: 'dexmedetomidin', depth: 0.4, note: 'Slow-Delta + Spindeln 9–15 Hz' },
  { s: 'ketamin', depth: 0.5, note: 'Beta-Gamma 25–32 Hz' },
  { s: 'lachgas', depth: 0.5, note: 'Beta-Gamma, wenig Slow' },
  { s: 'remifentanil', depth: 0.5, note: 'Delta ohne Alpha' },
]

const BAND_FILL = [
  { lo: 9, hi: 12, label: 'α' },
  { lo: 5, hi: 8, label: 'θ' },
  { lo: 25, hi: 30, label: 'γ' },
]

export default function EegSignatures(props: FigureProps) {
  const H = T + 2 * PH + GY + 40
  const awake = spectrum(amplitudes('propofol', 0, 40))
  const sx = (f: number, x0: number) => x0 + (f / 30) * PW
  const sy = (db: number, y0: number) => y0 + PH - ((Math.max(-6, Math.min(20, db)) + 6) / 26) * PH
  return (
    <Figure title="EEG-Signaturen der Anästhetika im Spektrum" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Sechs Leistungsspektren im Vergleich">
        {PANELS.map((p, i) => {
          const x0 = L + (i % 3) * (PW + GX)
          const y0 = T + Math.floor(i / 3) * (PH + GY)
          const spec = spectrum(amplitudes(p.s, p.depth, 40))
          const path = spec.map((s, j) => `${j ? 'L' : 'M'}${sx(s.f, x0).toFixed(1)} ${sy(toDb(s.p), y0).toFixed(1)}`).join(' ')
          const ref = awake.map((s, j) => `${j ? 'L' : 'M'}${sx(s.f, x0).toFixed(1)} ${sy(toDb(s.p), y0).toFixed(1)}`).join(' ')
          return (
            <g key={p.s}>
              {BAND_FILL.map((b) => (
                <rect key={b.label} x={sx(b.lo, x0)} y={y0} width={sx(b.hi, x0) - sx(b.lo, x0)} height={PH} fill="var(--fig-fill)" />
              ))}
              {BAND_FILL.map((b) => (
                <text key={b.label} x={(sx(b.lo, x0) + sx(b.hi, x0)) / 2} y={y0 + 11} textAnchor="middle" className="fig-note">
                  {b.label}
                </text>
              ))}
              <rect x={x0} y={y0} width={PW} height={PH} fill="none" stroke="var(--border)" />
              <path d={ref} className="fig-dash" />
              <path d={path} className="fig-art" style={{ strokeWidth: 2 }} />
              <text x={x0} y={y0 - 7} className="fig-label">
                {SUBSTANCE_LABEL[p.s]}
              </text>
              <text x={x0} y={y0 + PH + 28} className="fig-note">
                {p.note}
              </text>
              {[0, 10, 20, 30].map((f) => (
                <text key={f} x={sx(f, x0)} y={y0 + PH + 12} textAnchor="middle" className="tick" style={{ fontSize: 10 }}>
                  {f}
                </text>
              ))}
              {i % 3 === 0 &&
                [0, 10, 20].map((v) => (
                  <text key={v} x={x0 - 4} y={sy(v, y0) + 3} textAnchor="end" className="tick" style={{ fontSize: 10 }}>
                    {v}
                  </text>
                ))}
            </g>
          )
        })}
        <text x={L} y={H - 4} className="fig-note">
          x-Achse Frequenz [Hz], y-Achse Leistung [dB]; gestrichelt: Wachzustand derselben Person.
        </text>
      </svg>
    </Figure>
  )
}
