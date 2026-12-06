import { useMemo, useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { AGENT_STATES, BANDS, type BandAmplitudes, type EegState, EEG_STATES, spectralDensity, spindleGate } from './models/eeg'

/**
 * Synthetisches Spektrogramm (density spectral array) eines Narkoseverlaufs:
 * zwei Minuten wach, Einleitung, Erhaltung mit dem gewählten Anästhetikum,
 * Ausleitung. Die Schwärzung entspricht der Leistung in Dezibel.
 */

const W = 620
const H = 318
const P = { l: 54, r: 136, t: 18, b: 52 }
const COLS = 44
const ROWS = 40
const MIN_MAX = 12
const F_MAX = 30
const DB_LOW = 14
const DB_HIGH = 34

const WACH = EEG_STATES[0]

/** Gewicht des Anästhetikums im Verlauf: wach, Einleitung, Erhaltung, Ausleitung. */
function weight(min: number): number {
  if (min < 2) return 0
  if (min < 3) return min - 2
  if (min < 9.5) return 1
  if (min < 11) return (11 - min) / 1.5
  return 0
}

function blend(agent: EegState, w: number, min: number): EegState {
  const bands = {} as BandAmplitudes
  for (const b of BANDS) {
    let a = WACH.bands[b.id] * (1 - w) + agent.bands[b.id] * w
    if (agent.spindles && (b.id === 'alpha' || b.id === 'beta')) {
      a = WACH.bands[b.id] * (1 - w) + agent.bands[b.id] * w * (0.25 + 0.75 * spindleGate(min * 60, 50, 14))
    }
    bands[b.id] = a
  }
  return { ...agent, bands }
}

export default function EegSpectrogram(props: FigureProps) {
  const [id, setId] = useState(AGENT_STATES[0].id)
  const agent = AGENT_STATES.find((a) => a.id === id) ?? AGENT_STATES[0]

  const cells = useMemo(() => {
    const out: { x: number; y: number; o: number }[] = []
    for (let c = 0; c < COLS; c++) {
      const min = ((c + 0.5) / COLS) * MIN_MAX
      const state = blend(agent, weight(min), min)
      for (let r = 0; r < ROWS; r++) {
        const f = ((r + 0.5) / ROWS) * F_MAX
        const db = spectralDensity(state, f)
        const o = Math.max(0, Math.min(1, (db - DB_LOW) / (DB_HIGH - DB_LOW)))
        out.push({ x: c, y: r, o })
      }
    }
    return out
  }, [agent])

  const cw = (W - P.l - P.r) / COLS
  const ch = (H - P.t - P.b) / ROWS
  const x = (min: number) => P.l + (min / MIN_MAX) * (W - P.l - P.r)
  const y = (f: number) => H - P.b - (f / F_MAX) * (H - P.t - P.b)

  return (
    <Figure title="Spektrogramm eines Narkoseverlaufs" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Spektrogramm unter ${agent.label}`}>
        <rect x={P.l} y={P.t} width={W - P.l - P.r} height={H - P.t - P.b} fill="var(--fig-fill)" />
        {cells.map((c) => (
          <rect
            key={`${c.x}-${c.y}`}
            x={P.l + c.x * cw}
            y={P.t + (ROWS - 1 - c.y) * ch}
            width={cw}
            height={ch}
            fill="var(--fig-art)"
            opacity={c.o}
            shapeRendering="crispEdges"
          />
        ))}
        <rect x={P.l} y={P.t} width={W - P.l - P.r} height={H - P.t - P.b} fill="none" stroke="var(--fig-line)" strokeWidth={1} />

        {[0, 5, 10, 15, 20, 25, 30].map((f) => (
          <text key={f} x={P.l - 8} y={y(f) + 4} textAnchor="end" className="tick">
            {f}
          </text>
        ))}
        <text className="axis-label" transform={`translate(14 ${(H - P.b + P.t) / 2}) rotate(-90)`} textAnchor="middle">
          Frequenz [Hz]
        </text>
        {[0, 2, 4, 6, 8, 10, 12].map((m) => (
          <text key={m} x={x(m)} y={H - P.b + 18} textAnchor="middle" className="tick">
            {m}
          </text>
        ))}
        <text x={(P.l + (W - P.r)) / 2} y={H - 10} textAnchor="middle" className="axis-label">
          Zeit [min]
        </text>

        {/* Phasen des Verlaufs */}
        {[
          { at: 1, label: 'wach' },
          { at: 6.2, label: 'Erhaltung' },
          { at: 11.3, label: 'Ausleitung' },
        ].map((ph) => (
          <text key={ph.label} x={x(ph.at)} y={P.t - 5} textAnchor="middle" className="fig-note">
            {ph.label}
          </text>
        ))}
        <line x1={x(2.5)} x2={x(2.5)} y1={P.t} y2={H - P.b} className="fig-dash" />
        <line x1={x(10.2)} x2={x(10.2)} y1={P.t} y2={H - P.b} className="fig-dash" />

        {/* Bandleiste rechts */}
        {[
          { at: 2, label: 'Slow-Delta < 4 Hz' },
          { at: 6, label: 'Theta 4–8 Hz' },
          { at: 10, label: 'Alpha 8–12 Hz' },
          { at: 19, label: 'Beta 13–25 Hz' },
          { at: 27.5, label: 'Gamma > 25 Hz' },
        ].map((b) => (
          <g key={b.label}>
            <line x1={W - P.r + 4} x2={W - P.r + 10} y1={y(b.at)} y2={y(b.at)} className="fig-line" />
            <text x={W - P.r + 14} y={y(b.at) + 4} className="fig-note">
              {b.label}
            </text>
          </g>
        ))}
      </svg>
      <div className="controls">
        <div className="segmented">
          {AGENT_STATES.map((a) => (
            <button key={a.id} className={a.id === id ? 'is-active' : ''} onClick={() => setId(a.id)}>
              {a.label}
            </button>
          ))}
        </div>
        <p className="muted small">{agent.note}</p>
        <p className="muted small">
          Schematisch aus den typischen Bandamplituden berechnet, nicht aus einer Patientenaufnahme. Je kräftiger die Farbe, desto mehr
          Leistung; am Monitor übernimmt diese Rolle eine Farbskala von blau nach rot.
        </p>
      </div>
    </Figure>
  )
}
