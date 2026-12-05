import { useMemo, useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import {
  SUBSTANCE_LABEL,
  amplitudes,
  burstSuppressionRatio,
  depthProfile,
  heat,
  edgeFrequency,
  powerAt,
  rawEeg,
  rng,
  spectrum,
  toDb,
  type Substance,
} from './eeg'

/**
 * Simuliertes Dichtespektralarray (DSA) einer 60-minütigen Modellnarkose mit
 * Einleitung, Erhaltung und Ausleitung, darunter ein Ausschnitt des Roh-EEG
 * während der Erhaltung. Didaktisches Modell, keine Messdaten.
 */

const W = 680
const H = 400
const L = 52
const R = 16
const T = 18
const DSA_H = 200
const RAW_T = T + DSA_H + 58
const RAW_H = 80
const MINUTES = 60
const FMAX = 30

const de = (v: number, d = 0) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

const DB_MIN = -4
const DB_MAX = 19

const SUBSTANCES: Substance[] = ['propofol', 'sevofluran', 'ketamin', 'dexmedetomidin', 'lachgas', 'remifentanil']

export default function EegDsaSimulator(props: FigureProps) {
  const [substance, setSubstance] = useState<Substance>('propofol')
  const [depth, setDepth] = useState(0.5)
  const [age, setAge] = useState(40)

  const plotW = W - L - R
  const cw = plotW / MINUTES
  const ch = DSA_H / FMAX

  const cells = useMemo(() => {
    const out: { x: number; y: number; fill: string }[] = []
    const r = rng(11)
    for (let m = 0; m < MINUTES; m++) {
      const d = depthProfile(m + 0.5, depth, substance)
      const a = amplitudes(substance, d, age)
      const bsr = burstSuppressionRatio(substance, d, age)
      const suppressed = bsr > 0 && r() < bsr
      for (let fi = 0; fi < FMAX; fi++) {
        const db = suppressed ? DB_MIN - 2 : toDb(powerAt(a, fi + 0.5))
        out.push({ x: L + m * cw, y: T + DSA_H - (fi + 1) * ch, fill: heat((db - DB_MIN) / (DB_MAX - DB_MIN)) })
      }
    }
    return out
  }, [substance, depth, age, cw, ch])

  const maint = amplitudes(substance, depth, age)
  const bsr = burstSuppressionRatio(substance, depth, age)
  const spec = spectrum(maint)
  const sef = edgeFrequency(spec, 0.95)
  const mf = edgeFrequency(spec, 0.5)

  const raw = useMemo(
    () => rawEeg(amplitudes(substance, depth, age), 5, 100, 3, burstSuppressionRatio(substance, depth, age)),
    [substance, depth, age],
  )
  const rawMax = 60
  const rawPath = raw
    .map((v, i) => {
      const x = L + (i / raw.length) * plotW
      const y = RAW_T + RAW_H / 2 - (Math.max(-rawMax, Math.min(rawMax, v)) / rawMax) * (RAW_H / 2)
      return `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`
    })
    .join(' ')

  const phases = [
    { from: 0, to: 5, label: 'wach' },
    { from: 5, to: 12, label: 'Einleitung' },
    { from: 12, to: 48, label: 'Erhaltung' },
    { from: 48, to: 60, label: 'Ausleitung' },
  ]

  const depthLabel = depth < 0.3 ? 'Sedierung' : depth < 0.65 ? 'chirurgische Narkosetiefe' : depth < 0.85 ? 'tiefe Narkose' : 'sehr tiefe Narkose'

  return (
    <Figure title="Dichtespektralarray einer Modellnarkose" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Simuliertes Spektrogramm unter ${SUBSTANCE_LABEL[substance]}`}>
        {cells.map((c, i) => (
          <rect key={i} x={c.x} y={c.y} width={cw + 0.4} height={ch + 0.4} style={{ fill: c.fill }} />
        ))}
        <rect x={L} y={T} width={plotW} height={DSA_H} fill="none" stroke="var(--fig-line)" strokeWidth="1" />
        {[0, 10, 20, 30].map((f) => (
          <text key={f} x={L - 6} y={T + DSA_H - (f / FMAX) * DSA_H + 4} textAnchor="end" className="tick">
            {f}
          </text>
        ))}
        <text className="axis-label" transform={`translate(14 ${T + DSA_H / 2}) rotate(-90)`} textAnchor="middle">
          Frequenz [Hz]
        </text>
        {[0, 10, 20, 30, 40, 50, 60].map((m) => (
          <text key={m} x={L + m * cw} y={T + DSA_H + 14} textAnchor="middle" className="tick">
            {m}
          </text>
        ))}
        <text x={L + plotW / 2} y={T + DSA_H + 30} textAnchor="middle" className="axis-label">
          Zeit [min]
        </text>
        {phases.map((p) => (
          <g key={p.label}>
            <line x1={L + p.from * cw} x2={L + p.from * cw} y1={T} y2={T + DSA_H} className="fig-dash" />
            <text x={L + ((p.from + p.to) / 2) * cw} y={T + 12} textAnchor="middle" className="fig-label">
              {p.label}
            </text>
          </g>
        ))}
        {/* Bandgrenzen */}
        {[
          [4, 'δ'],
          [8, 'θ'],
          [12, 'α'],
          [25, 'β'],
        ].map(([f, n]) => (
          <text key={n} x={W - R + 2} y={T + DSA_H - ((f as number) / FMAX) * DSA_H + 10} className="fig-note">
            {n}
          </text>
        ))}

        {/* Roh-EEG */}
        <text x={L} y={RAW_T - 8} className="fig-label">
          Roh-EEG in der Erhaltungsphase, 5 s{bsr > 0 ? ` · Burst-Suppression-Ratio ${de(bsr * 100)} %` : ''}
        </text>
        <line x1={L} x2={L + plotW} y1={RAW_T + RAW_H / 2} y2={RAW_T + RAW_H / 2} className="grid" />
        <path d={rawPath} className="fig-art" style={{ strokeWidth: 1.1 }} />
        <line x1={L - 10} x2={L - 10} y1={RAW_T + RAW_H / 2 - (50 / rawMax) * (RAW_H / 2)} y2={RAW_T + RAW_H / 2} className="fig-line" />
        <text x={L - 14} y={RAW_T + RAW_H / 2 - 10} textAnchor="end" className="fig-note">
          50 µV
        </text>
        <line x1={L} x2={L + plotW / 5} y1={RAW_T + RAW_H + 8} y2={RAW_T + RAW_H + 8} className="fig-line" />
        <text x={L + plotW / 10} y={RAW_T + RAW_H + 20} textAnchor="middle" className="fig-note">
          1 s
        </text>
      </svg>

      <div className="controls">
        <div className="row">
          {SUBSTANCES.map((s) => (
            <button key={s} className={`btn small ${substance === s ? '' : 'secondary'}`} onClick={() => setSubstance(s)}>
              {SUBSTANCE_LABEL[s]}
            </button>
          ))}
        </div>
        <Slider label="Narkosetiefe in der Erhaltung" value={depth * 100} min={10} max={100} step={1} unit="%" onChange={(v) => setDepth(v / 100)} />
        <Slider label="Alter" value={age} min={18} max={90} step={1} unit="Jahre" onChange={setAge} />
        <p className="muted small">
          {SUBSTANCE_LABEL[substance]}, {depthLabel}: SEF95 {de(sef, 1)} Hz, Medianfrequenz {de(mf, 1)} Hz
          {bsr > 0 ? `, Burst Suppression mit etwa ${de(bsr * 100)} % Suppressionsanteil` : ''}. Modellhafte Darstellung; Leistung
          von hell (niedrig) über blau nach rot (hoch).
        </p>
      </div>
    </Figure>
  )
}
