import { useMemo, useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { amplitudes, burstSuppressionRatio, burstThreshold, rawEeg } from './eeg'

/**
 * Burst Suppression: Wechsel aus Bursts und Suppressionsphasen (< 5 µV über
 * mindestens 0,5 s). Die Burst-Suppression-Ratio (BSR) ist der Zeitanteil in
 * Suppression; sie wird hier aus der Kurve selbst ausgezählt.
 */

const W = 680
const H = 230
const L = 52
const R = 14
const T = 28
const PH = 140
const SECONDS = 20
const RATE = 100

const de = (v: number, d = 0) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

/** Suppressionsabschnitte: |u| < 5 µV über mindestens 0,5 s. */
function suppressionRuns(sig: number[], rate: number) {
  const runs: [number, number][] = []
  let start = -1
  for (let i = 0; i <= sig.length; i++) {
    const quiet = i < sig.length && Math.abs(sig[i]) < 5
    if (quiet && start < 0) start = i
    if (!quiet && start >= 0) {
      if (i - start >= 0.5 * rate) runs.push([start, i])
      start = -1
    }
  }
  return runs
}

export default function EegBurstSuppression(props: FigureProps) {
  const [depth, setDepth] = useState(0.9)
  const [age, setAge] = useState(75)

  const bsrModel = burstSuppressionRatio('propofol', depth, age)
  const sig = useMemo(() => rawEeg(amplitudes('propofol', Math.min(depth, 0.85), age), SECONDS, RATE, 13, bsrModel), [depth, age, bsrModel])
  const runs = suppressionRuns(sig, RATE)
  const measured = runs.reduce((s, [a, b]) => s + (b - a), 0) / sig.length
  const thr = burstThreshold('propofol', age)

  const plotW = W - L - R
  const max = 80
  const xs = (i: number) => L + (i / sig.length) * plotW
  const mid = T + PH / 2
  const path = sig.map((v, i) => `${i ? 'L' : 'M'}${xs(i).toFixed(1)} ${(mid - (Math.max(-max, Math.min(max, v)) / max) * (PH / 2)).toFixed(1)}`).join(' ')

  return (
    <Figure title="Burst Suppression und Burst-Suppression-Ratio" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Roh-EEG über 20 s, Burst-Suppression-Ratio ${de(measured * 100)} Prozent`}>
        {runs.map(([a, b]) => (
          <rect key={a} x={xs(a)} y={T} width={xs(b) - xs(a)} height={PH} fill="var(--fig-fill)" stroke="var(--border)" strokeWidth="0.5" />
        ))}
        <line x1={L} x2={L + plotW} y1={mid - (5 / max) * (PH / 2)} y2={mid - (5 / max) * (PH / 2)} className="fig-dash" />
        <line x1={L} x2={L + plotW} y1={mid + (5 / max) * (PH / 2)} y2={mid + (5 / max) * (PH / 2)} className="fig-dash" />
        <text x={W - R} y={mid - (5 / max) * (PH / 2) - 4} textAnchor="end" className="fig-note">
          ± 5 µV
        </text>
        <path d={path} className="fig-art" style={{ strokeWidth: 1 }} />
        {[0, 5, 10, 15, 20].map((s) => (
          <text key={s} x={L + (s / SECONDS) * plotW} y={T + PH + 16} textAnchor="middle" className="tick">
            {s} s
          </text>
        ))}
        <line x1={L - 10} x2={L - 10} y1={mid - (50 / max) * (PH / 2)} y2={mid} className="fig-line" />
        <text x={L - 14} y={mid - 14} textAnchor="end" className="fig-note">
          50 µV
        </text>
        <text x={L} y={T - 10} className="fig-label">
          BSR {de(measured * 100)} % · grau hinterlegt: Suppression (&lt; 5 µV, ≥ 0,5 s)
        </text>
        <text x={L} y={H - 8} className="fig-note">
          Modell: Burst Suppression beginnt mit {age} Jahren ab einer relativen Tiefe von etwa {de(thr * 100)} %.
        </text>
      </svg>
      <div className="controls">
        <Slider label="Relative Propofol-Tiefe" value={depth * 100} min={60} max={100} step={1} unit="%" onChange={(v) => setDepth(v / 100)} />
        <Slider label="Alter" value={age} min={18} max={90} step={1} unit="Jahre" onChange={setAge} />
        <p className="muted small">
          Ältere Patientinnen und Patienten erreichen Burst Suppression schon bei niedrigeren Dosen. Unbeabsichtigte Burst Suppression ist
          mit postoperativem Delir assoziiert; ein kausaler Nutzen ihrer Vermeidung ist für die Letalität nicht belegt.
        </p>
      </div>
    </Figure>
  )
}
