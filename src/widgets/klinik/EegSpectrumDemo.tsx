import { useMemo, useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { edgeFrequency, rawEeg, spectrum, toDb, type Amplitudes } from './eeg'

/**
 * Vom Roh-EEG zum Spektrum: Ein Signal aus langsamer, Alpha- und Beta-Schwingung
 * wird in seine Frequenzanteile zerlegt; Medianfrequenz und SEF95 folgen aus der
 * kumulierten Leistung.
 */

const W = 640
const H = 380
const L = 56
const R = 16
const RAW_T = 26
const RAW_H = 110
const SP_T = 190
const SP_H = 140
const FMAX = 30

const de = (v: number, d = 0) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

export default function EegSpectrumDemo(props: FigureProps) {
  const [slow, setSlow] = useState(45)
  const [alpha, setAlpha] = useState(20)
  const [beta, setBeta] = useState(4)

  const a: Amplitudes = useMemo(
    () => ({
      slow: (slow / 4.8) ** 2,
      delta: ((slow * 0.5) / 4.8) ** 2,
      theta: 0,
      alpha: (alpha / 4.8) ** 2,
      spindle: 0,
      beta: (beta / 4.8) ** 2,
      gamma: 0,
    }),
    [slow, alpha, beta],
  )
  const raw = useMemo(() => rawEeg(a, 3, 120, 5), [a])
  const spec = spectrum(a)
  const mf = edgeFrequency(spec, 0.5)
  const sef = edgeFrequency(spec, 0.95)

  const plotW = W - L - R
  const rawMax = 100
  const rawPath = raw
    .map((v, i) => {
      const x = L + (i / raw.length) * plotW
      const y = RAW_T + RAW_H / 2 - (Math.max(-rawMax, Math.min(rawMax, v)) / rawMax) * (RAW_H / 2)
      return `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`
    })
    .join(' ')

  const dbMin = -10
  const dbMax = 25
  const sx = (f: number) => L + (f / FMAX) * plotW
  const sy = (db: number) => SP_T + SP_H - ((Math.max(dbMin, Math.min(dbMax, db)) - dbMin) / (dbMax - dbMin)) * SP_H
  const specPath = spec.map((s, i) => `${i ? 'L' : 'M'}${sx(s.f).toFixed(1)} ${sy(toDb(s.p)).toFixed(1)}`).join(' ')

  return (
    <Figure title="Vom Roh-EEG zum Leistungsspektrum" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Roh-EEG und daraus berechnetes Leistungsspektrum">
        <text x={L} y={RAW_T - 10} className="fig-label">
          Zeitbereich: Roh-EEG, 3 s
        </text>
        <line x1={L} x2={L + plotW} y1={RAW_T + RAW_H / 2} y2={RAW_T + RAW_H / 2} className="grid" />
        <path d={rawPath} className="fig-art" style={{ strokeWidth: 1.2 }} />
        <line x1={L - 10} x2={L - 10} y1={RAW_T + RAW_H / 2 - (50 / rawMax) * (RAW_H / 2)} y2={RAW_T + RAW_H / 2} className="fig-line" />
        <text x={L - 14} y={RAW_T + RAW_H / 2 - 8} textAnchor="end" className="fig-note">
          50 µV
        </text>
        {[0, 1, 2, 3].map((s) => (
          <text key={s} x={L + (s / 3) * plotW} y={RAW_T + RAW_H + 14} textAnchor="middle" className="tick">
            {s} s
          </text>
        ))}

        <text x={L} y={SP_T - 10} className="fig-label">
          Frequenzbereich: Leistungsspektrum
        </text>
        {[-10, 0, 10, 20].map((v) => (
          <g key={v}>
            <line x1={L} x2={L + plotW} y1={sy(v)} y2={sy(v)} className="grid" />
            <text x={L - 6} y={sy(v) + 4} textAnchor="end" className="tick">
              {v}
            </text>
          </g>
        ))}
        <text className="axis-label" transform={`translate(14 ${SP_T + SP_H / 2}) rotate(-90)`} textAnchor="middle">
          Leistung [dB]
        </text>
        {[0, 5, 10, 15, 20, 25, 30].map((f) => (
          <text key={f} x={sx(f)} y={SP_T + SP_H + 14} textAnchor="middle" className="tick">
            {f}
          </text>
        ))}
        <text x={L + plotW / 2} y={SP_T + SP_H + 30} textAnchor="middle" className="axis-label">
          Frequenz [Hz]
        </text>
        <path d={specPath} className="fig-ven" />
        <line x1={sx(mf)} x2={sx(mf)} y1={SP_T} y2={SP_T + SP_H} className="fig-dash" />
        <text x={sx(mf) + 4} y={SP_T + 12} className="fig-note">
          MF {de(mf, 1)} Hz
        </text>
        <line x1={sx(sef)} x2={sx(sef)} y1={SP_T} y2={SP_T + SP_H} stroke="var(--fig-art)" strokeDasharray="4 3" />
        <text x={sx(sef) + 4} y={SP_T + 26} className="fig-value">
          SEF95 {de(sef, 1)} Hz
        </text>
      </svg>
      <div className="controls">
        <Slider label="Langsame Schwingung (< 1 Hz) und Delta" value={slow} min={0} max={70} step={1} unit="µV" onChange={setSlow} />
        <Slider label="Alpha (10 Hz)" value={alpha} min={0} max={40} step={1} unit="µV" onChange={setAlpha} />
        <Slider label="Beta (18 Hz)" value={beta} min={0} max={30} step={1} unit="µV" onChange={setBeta} />
        <p className="muted small">
          Mehr Beta-Leistung verschiebt SEF95 und Medianfrequenz nach oben, mehr langsame Leistung nach unten. Die Lage der Kennwerte
          sagt deshalb nur im Zusammenhang mit der Substanz etwas über die Narkosetiefe aus.
        </p>
      </div>
    </Figure>
  )
}
