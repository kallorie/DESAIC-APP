import { useMemo, useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { BANDS, EEG_STATES, powerSpectrum, synthEeg } from './models/eeg'

/**
 * Rohsignal und Spektrum desselben EEG-Abschnitts. Das Spektrum wird aus der
 * gezeigten Kurve berechnet, damit der Zusammenhang zwischen Zeit- und
 * Frequenzbild nachvollziehbar bleibt.
 */

const W = 620
const T_TOP = 16
const T_H = 130
const S_TOP = T_TOP + T_H + 70
const S_H = 150
const H = S_TOP + S_H + 56
const PAD = { l: 54, r: 14 }
const SECONDS = 10
const FS = 100
const F_MAX = 40
const UV_MAX = 100
const DB_MIN = -20
const DB_MAX = 30

const de = (v: number, d = 0) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

export default function EegTraceSpectrum(props: FigureProps) {
  const [id, setId] = useState(EEG_STATES[2].id)
  const state = EEG_STATES.find((s) => s.id === id) ?? EEG_STATES[0]

  const { trace, spectrum, peak } = useMemo(() => {
    const trace = synthEeg(state, SECONDS, FS, 17)
    const spectrum = powerSpectrum(trace, FS, F_MAX)
    const peak = spectrum.reduce((m, p) => (p.db > m.db ? p : m))
    return { trace, spectrum, peak }
  }, [state])

  const xT = (t: number) => PAD.l + (t / SECONDS) * (W - PAD.l - PAD.r)
  const yT = (v: number) => T_TOP + T_H / 2 - (Math.max(-UV_MAX, Math.min(UV_MAX, v)) / UV_MAX) * (T_H / 2)
  const xS = (f: number) => PAD.l + (f / F_MAX) * (W - PAD.l - PAD.r)
  const yS = (db: number) => S_TOP + S_H - ((Math.max(DB_MIN, Math.min(DB_MAX, db)) - DB_MIN) / (DB_MAX - DB_MIN)) * S_H

  const pathT = trace.map((v, i) => `${i ? 'L' : 'M'}${xT(i / FS).toFixed(1)},${yT(v).toFixed(1)}`).join('')
  const pathS = spectrum.map((p, i) => `${i ? 'L' : 'M'}${xS(p.f).toFixed(1)},${yS(p.db).toFixed(1)}`).join('')
  const ptp = Math.round(Math.max(...trace) - Math.min(...trace))

  return (
    <Figure title="Vom Rohsignal zum Spektrum" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`${state.label}: Spitze zu Spitze ${de(ptp)} Mikrovolt, Maximum bei ${de(peak.f)} Hertz`}>
        {/* Zeitbild */}
        {[-75, -50, -25, 0, 25, 50, 75].map((v) => (
          <g key={v}>
            <line x1={PAD.l} x2={W - PAD.r} y1={yT(v)} y2={yT(v)} className={v === 0 ? 'grid' : 'fig-dash'} />
            <text x={PAD.l - 8} y={yT(v) + 4} textAnchor="end" className="tick">
              {v}
            </text>
          </g>
        ))}
        <text className="axis-label" transform={`translate(14 ${T_TOP + T_H / 2}) rotate(-90)`} textAnchor="middle">
          Spannung [µV]
        </text>
        <path d={pathT} className="fig-art" strokeWidth={1.3} />
        {[0, 2, 4, 6, 8, 10].map((t) => (
          <text key={t} x={xT(t)} y={T_TOP + T_H + 18} textAnchor="middle" className="tick">
            {t}
          </text>
        ))}
        <text x={(W + PAD.l) / 2} y={T_TOP + T_H + 36} textAnchor="middle" className="axis-label">
          Zeit [s]
        </text>

        {/* Frequenzbild */}
        {[-20, -10, 0, 10, 20, 30].map((db) => (
          <g key={db}>
            <line x1={PAD.l} x2={W - PAD.r} y1={yS(db)} y2={yS(db)} className="grid" />
            <text x={PAD.l - 8} y={yS(db) + 4} textAnchor="end" className="tick">
              {db}
            </text>
          </g>
        ))}
        <text className="axis-label" transform={`translate(14 ${S_TOP + S_H / 2}) rotate(-90)`} textAnchor="middle">
          Leistung [dB]
        </text>
        {BANDS.filter((b) => b.from < F_MAX).map((b) => (
          <g key={b.id}>
            <line x1={xS(b.to)} x2={xS(b.to)} y1={S_TOP} y2={S_TOP + S_H} className="fig-dash" />
            {b.id !== 'slow' && (
              <text x={xS((b.from + Math.min(b.to, F_MAX)) / 2)} y={S_TOP - 8} textAnchor="middle" className="fig-note">
                {b.id === 'delta' ? 'Slow-Delta' : b.name}
              </text>
            )}
          </g>
        ))}
        <path d={pathS} className="fig-ven" strokeWidth={1.8} />
        <circle cx={xS(peak.f)} cy={yS(peak.db)} r={4.5} fill="var(--fig-art)" />
        <text x={xS(peak.f) + 8} y={yS(peak.db) - 6} className="fig-value">
          Maximum {de(peak.f)} Hz
        </text>
        {[0, 5, 10, 15, 20, 25, 30, 35, 40].map((f) => (
          <text key={f} x={xS(f)} y={S_TOP + S_H + 18} textAnchor="middle" className="tick">
            {f}
          </text>
        ))}
        <text x={(W + PAD.l) / 2} y={S_TOP + S_H + 38} textAnchor="middle" className="axis-label">
          Frequenz [Hz]
        </text>
      </svg>
      <div className="controls">
        <div className="segmented">
          {EEG_STATES.map((s) => (
            <button key={s.id} className={s.id === id ? 'is-active' : ''} onClick={() => setId(s.id)}>
              {s.label}
            </button>
          ))}
        </div>
        <div className="readout">
          <div>
            <span className="muted small">Spitze zu Spitze</span>
            <strong>{de(ptp)} µV</strong>
          </div>
          <div>
            <span className="muted small">stärkste Frequenz</span>
            <strong>{de(peak.f)} Hz</strong>
          </div>
        </div>
        <p className="muted small">{state.note}</p>
      </div>
    </Figure>
  )
}
