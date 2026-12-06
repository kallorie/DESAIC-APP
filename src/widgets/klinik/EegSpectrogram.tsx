import { useMemo, useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import {
  AGENT_STATES,
  BANDS,
  type BandAmplitudes,
  type EegState,
  EEG_STATES,
  dbToUnit,
  jetColor,
  jetRgb,
  rng,
  courseWeight,
  spectralDensity,
  spindleGate,
} from './models/eeg'

/**
 * Synthetisches Spektrogramm (density spectral array) eines Narkoseverlaufs:
 * zwei Minuten wach, Einleitung, Erhaltung mit dem gewählten Anästhetikum,
 * Ausleitung. Farbskala und Auflösung sind den Monitoren nachempfunden.
 */

const W = 620
const H = 330
const P = { l: 54, r: 150, t: 20, b: 60 }
/** Auflösung des Dichtespektrums; wird als Bild in das Feld gezeichnet. */
const COLS = 288
const ROWS = 180
const MIN_MAX = 12
const F_MAX = 30
const DB_LOW = 12
const DB_HIGH = 35

const WACH = EEG_STATES[0]

function blend(agent: EegState, w: number, min: number): EegState {
  const bands = {} as BandAmplitudes
  for (const b of BANDS) {
    let a = WACH.bands[b.id] * (1 - w) + agent.bands[b.id] * w
    if (agent.spindles && b.id === 'alpha') {
      a = WACH.bands[b.id] * (1 - w) + agent.bands[b.id] * w * (0.2 + 0.8 * spindleGate(min * 60, 48, 13))
    }
    bands[b.id] = a
  }
  return { ...agent, bands }
}

export default function EegSpectrogram(props: FigureProps) {
  const [id, setId] = useState(AGENT_STATES[0].id)
  const agent = AGENT_STATES.find((a) => a.id === id) ?? AGENT_STATES[0]

  // Das Dichtespektrum wird als Bild gezeichnet: so lassen sich feine
  // Zeit- und Frequenzschritte darstellen, und der Browser glättet die
  // Übergänge beim Skalieren, wie es der Monitor auch tut.
  const image = useMemo(() => {
    if (typeof document === 'undefined') return ''
    const canvas = document.createElement('canvas')
    canvas.width = COLS
    canvas.height = ROWS
    const ctx = canvas.getContext('2d')
    if (!ctx) return ''
    const data = ctx.createImageData(COLS, ROWS)
    const rand = rng(1234)
    const jitter = Array.from({ length: COLS * ROWS }, () => (rand() - 0.5) * 2.2)
    for (let c = 0; c < COLS; c++) {
      const min = ((c + 0.5) / COLS) * MIN_MAX
      const state = blend(agent, courseWeight(min), min)
      for (let r = 0; r < ROWS; r++) {
        // Zeile 0 ist oben, also die höchste Frequenz
        const f = ((ROWS - r - 0.5) / ROWS) * F_MAX
        const db = spectralDensity(state, f) + jitter[r * COLS + c]
        const [red, green, blue] = jetRgb(dbToUnit(db, DB_LOW, DB_HIGH))
        const i = (r * COLS + c) * 4
        data.data[i] = red
        data.data[i + 1] = green
        data.data[i + 2] = blue
        data.data[i + 3] = 255
      }
    }
    ctx.putImageData(data, 0, 0)
    return canvas.toDataURL('image/png')
  }, [agent])

  const plotW = W - P.l - P.r
  const plotH = H - P.t - P.b
  const x = (min: number) => P.l + (min / MIN_MAX) * plotW
  const y = (f: number) => H - P.b - (f / F_MAX) * plotH

  return (
    <Figure title="Spektrogramm eines Narkoseverlaufs" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Spektrogramm unter ${agent.label}`}>
        <defs>
          <linearGradient id="dsa-scale" x1="0" y1="1" x2="0" y2="0">
            {Array.from({ length: 11 }, (_, i) => (
              <stop key={i} offset={`${i * 10}%`} stopColor={jetColor(i / 10)} />
            ))}
          </linearGradient>
        </defs>

        <image href={image} x={P.l} y={P.t} width={plotW} height={plotH} preserveAspectRatio="none" />
        <rect x={P.l} y={P.t} width={plotW} height={plotH} fill="none" stroke="var(--fig-line)" strokeWidth={1} />

        {[0, 5, 10, 15, 20, 25, 30].map((f) => (
          <text key={f} x={P.l - 8} y={y(f) + 4} textAnchor="end" className="tick">
            {f}
          </text>
        ))}
        <text className="axis-label" transform={`translate(14 ${P.t + plotH / 2}) rotate(-90)`} textAnchor="middle">
          Frequenz [Hz]
        </text>
        {[0, 2, 4, 6, 8, 10, 12].map((m) => (
          <text key={m} x={x(m)} y={H - P.b + 18} textAnchor="middle" className="tick">
            {m}
          </text>
        ))}
        <text x={P.l + plotW / 2} y={H - P.b + 38} textAnchor="middle" className="axis-label">
          Zeit [min]
        </text>

        {/* Phasen des Verlaufs */}
        {[
          { at: 1, label: 'wach' },
          { at: 6.2, label: 'Erhaltung' },
          { at: 11.3, label: 'Ausleitung' },
        ].map((ph) => (
          <text key={ph.label} x={x(ph.at)} y={P.t - 6} textAnchor="middle" className="fig-note">
            {ph.label}
          </text>
        ))}
        <line x1={x(2.5)} x2={x(2.5)} y1={P.t} y2={H - P.b} stroke="#ffffff" strokeWidth={1} strokeDasharray="4 4" opacity={0.8} />
        <line x1={x(10.2)} x2={x(10.2)} y1={P.t} y2={H - P.b} stroke="#ffffff" strokeWidth={1} strokeDasharray="4 4" opacity={0.8} />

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

        {/* Farbskala */}
        <rect x={W - 30} y={P.t} width={16} height={plotH} fill="url(#dsa-scale)" stroke="var(--fig-line)" strokeWidth={0.8} />
        <text x={W - 22} y={P.t - 6} textAnchor="middle" className="fig-note">
          viel
        </text>
        <text x={W - 22} y={H - P.b + 14} textAnchor="middle" className="fig-note">
          wenig
        </text>
        <text className="fig-note" transform={`translate(${W - 36} ${P.t + plotH / 2}) rotate(-90)`} textAnchor="middle">
          Leistung [dB]
        </text>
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
          Schematisch aus den typischen Bandamplituden berechnet, nicht aus einer Patientenaufnahme. Die Farbskala entspricht der
          an den Monitoren üblichen Darstellung: blau wenig Leistung, über Cyan, Grün und Gelb bis rot für viel Leistung.
        </p>
      </div>
    </Figure>
  )
}
