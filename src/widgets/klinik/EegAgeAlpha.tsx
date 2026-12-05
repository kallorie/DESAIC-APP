import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { alphaAgeFactor, amplitudes, powerAt, spectrum, toDb } from './eeg'

/**
 * Altersabhängigkeit der frontalen Alpha-Leistung unter Propofol: Spektrum der
 * gewählten Altersstufe gegen eine 25-jährige Referenz bei gleicher Dosis.
 */

const W = 660
const H = 300
const L = 52
const T = 20
const PW = 380
const PH = 220
const IX = 480
const IW = 160
const IH = 120

const de = (v: number, d = 0) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

export default function EegAgeAlpha(props: FigureProps) {
  const [age, setAge] = useState(75)
  const ref = spectrum(amplitudes('propofol', 0.5, 25))
  const cur = spectrum(amplitudes('propofol', 0.5, age))
  const sx = (f: number) => L + (f / 30) * PW
  const sy = (db: number) => T + PH - ((Math.max(-6, Math.min(22, db)) + 6) / 28) * PH
  const path = (s: { f: number; p: number }[]) => s.map((x, i) => `${i ? 'L' : 'M'}${sx(x.f).toFixed(1)} ${sy(toDb(x.p)).toFixed(1)}`).join(' ')
  const peakRef = toDb(powerAt(amplitudes('propofol', 0.5, 25), 10))
  const peakCur = toDb(powerAt(amplitudes('propofol', 0.5, age), 10))

  const ix = (a: number) => IX + (a / 90) * IW
  const iy = (v: number) => T + 30 + IH - v * IH
  const curve = Array.from({ length: 91 }, (_, a) => `${a ? 'L' : 'M'}${ix(a).toFixed(1)} ${iy(alphaAgeFactor(a)).toFixed(1)}`).join(' ')

  return (
    <Figure title="Alpha-Leistung und Lebensalter unter Propofol" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Propofol-Spektrum mit ${age} Jahren gegen 25-jährige Referenz`}>
        {[-5, 0, 5, 10, 15, 20].map((v) => (
          <g key={v}>
            <line x1={L} x2={L + PW} y1={sy(v)} y2={sy(v)} className="grid" />
            <text x={L - 6} y={sy(v) + 4} textAnchor="end" className="tick">
              {v}
            </text>
          </g>
        ))}
        {[0, 10, 20, 30].map((f) => (
          <text key={f} x={sx(f)} y={T + PH + 14} textAnchor="middle" className="tick">
            {f}
          </text>
        ))}
        <text x={L + PW / 2} y={T + PH + 32} textAnchor="middle" className="axis-label">
          Frequenz [Hz]
        </text>
        <text className="axis-label" transform={`translate(14 ${T + PH / 2}) rotate(-90)`} textAnchor="middle">
          Leistung [dB]
        </text>
        <rect x={sx(9)} y={T} width={sx(12) - sx(9)} height={PH} fill="var(--fig-fill)" opacity="0.8" />
        <path d={path(ref)} className="fig-dash" style={{ strokeWidth: 1.6 }} />
        <path d={path(cur)} className="fig-art" />
        <text x={sx(12) + 4} y={sy(peakRef) + 4} className="fig-note">
          25 Jahre
        </text>
        <text x={sx(12) + 4} y={sy(peakCur) + 14} className="fig-value">
          {age} Jahre
        </text>

        {/* Einschub: relative Alpha-Leistung über das Alter */}
        <text x={IX} y={T + 14} className="fig-label">
          relative frontale Alpha-Leistung
        </text>
        <rect x={IX} y={T + 30} width={IW} height={IH} fill="none" stroke="var(--border)" />
        <path d={curve} className="fig-ven" style={{ strokeWidth: 2 }} />
        <circle cx={ix(age)} cy={iy(alphaAgeFactor(age))} r="4.5" fill="var(--fig-art)" />
        {[0, 30, 60, 90].map((a) => (
          <text key={a} x={ix(a)} y={T + 30 + IH + 14} textAnchor="middle" className="tick">
            {a}
          </text>
        ))}
        <text x={IX + IW / 2} y={T + 30 + IH + 30} textAnchor="middle" className="axis-label">
          Alter [Jahre]
        </text>
      </svg>
      <div className="controls">
        <Slider label="Alter" value={age} min={18} max={90} step={1} unit="Jahre" onChange={setAge} />
        <p className="muted small">
          Gleiche Propofol-Wirkortkonzentration: Die Alpha-Leistung liegt mit {age} Jahren {de(peakRef - peakCur, 1)} dB unter der der
          25-jährigen Referenz. Ein schwaches Alpha bedeutet im Alter deshalb nicht automatisch eine flache Narkose.
        </p>
      </div>
    </Figure>
  )
}
