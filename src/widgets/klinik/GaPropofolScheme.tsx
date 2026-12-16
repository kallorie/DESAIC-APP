import { useMemo, useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { de } from '../physio/lib/scale'
import { ROBERTS, stepwiseInfusion } from './models/narkosefuehrung'

/**
 * Manuelle TIVA: Stufenschema nach Roberts gegen eine konstante Laufrate,
 * berechnet mit dem Drei-Kompartiment-Modell nach Marsh (70 kg).
 */

const W = 640
const H = 280
const L = 52
const R = 16
const T = 16
const B = 40
const DUR = 60
const YMAX = 6
const sx = (t: number) => L + (t / DUR) * (W - L - R)
const sy = (c: number) => T + ((YMAX - Math.min(c, YMAX)) / YMAX) * (H - T - B)

export default function GaPropofolScheme(props: FigureProps) {
  const [rate, setRate] = useState(10)
  const roberts = useMemo(() => stepwiseInfusion(1, ROBERTS, DUR), [])
  const constant = useMemo(() => stepwiseInfusion(1, [{ from: 0, mgKgH: rate }], DUR), [rate])
  const toPath = (pts: { t: number; cp: number }[]) =>
    pts
      .filter((_, i) => i % 5 === 0)
      .map((p, i) => `${i ? 'L' : 'M'}${sx(p.t).toFixed(1)},${sy(p.cp).toFixed(1)}`)
      .join('')
  const end = (pts: { cp: number }[]) => pts[pts.length - 1].cp
  return (
    <Figure title="Propofol manuell: Stufenschema gegen konstante Laufrate" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Simulierte Plasmakonzentration von Propofol">
        <rect x={L} y={sy(4)} width={W - L - R} height={sy(2.5) - sy(4)} fill="color-mix(in srgb, var(--fig-ven) 10%, transparent)" />
        <text x={W - R - 4} y={sy(4) + 12} textAnchor="end" className="fig-note">
          üblicher Zielbereich mit Opioid
        </text>
        <line x1={L} x2={W - R} y1={H - B} y2={H - B} className="fig-line" />
        <line x1={L} x2={L} y1={T} y2={H - B} className="fig-line" />
        {[0, 10, 20, 30, 40, 50, 60].map((t) => (
          <text key={t} x={sx(t)} y={H - B + 16} textAnchor="middle" className="tick">
            {t}
          </text>
        ))}
        {[0, 2, 4, 6].map((c) => (
          <text key={c} x={L - 6} y={sy(c) + 4} textAnchor="end" className="tick">
            {c}
          </text>
        ))}
        {[10, 20].map((t) => (
          <line key={t} x1={sx(t)} x2={sx(t)} y1={T} y2={H - B} className="fig-dash" />
        ))}
        <text x={(L + W - R) / 2} y={H - 4} textAnchor="middle" className="axis-label">
          Zeit [min]
        </text>
        <text x={14} y={(T + H - B) / 2} transform={`rotate(-90 14 ${(T + H - B) / 2})`} textAnchor="middle" className="axis-label">
          Plasmakonzentration [µg/ml]
        </text>
        <path d={toPath(roberts)} className="fig-art" />
        <path d={toPath(constant)} className="fig-ven" />
        <text x={sx(12)} y={sy(roberts[120].cp) - 10} className="fig-note">
          10 → 8 → 6 mg/kg/h
        </text>
        <text x={sx(58)} y={sy(end(constant)) - 8} textAnchor="end" className="fig-note">
          konstant {rate} mg/kg/h
        </text>
      </svg>
      <div className="readout">
        <div>
          <span>Stufenschema nach 60 min</span>
          <strong>{de(end(roberts), 1)} µg/ml</strong>
        </div>
        <div>
          <span>Konstante Rate nach 60 min</span>
          <strong>{de(end(constant), 1)} µg/ml</strong>
        </div>
      </div>
      <div className="controls">
        <label className="slider">
          <span className="slider-label">
            Konstante Laufrate<output>{rate} mg/kg/h</output>
          </span>
          <input type="range" min={4} max={12} step={1} value={rate} onChange={(e) => setRate(Number(e.target.value))} />
        </label>
        <p className="muted small">
          Beide Kurven beginnen mit 1 mg/kg als Bolus. Weil sich die peripheren Kompartimente füllen, lässt eine konstante Rate die
          Konzentration über Stunden weiter steigen; das Stufenschema gleicht das aus. Eine Zielsteuerung (TCI) rechnet dieselbe Korrektur
          laufend. Modell nach Marsh für 70 kg, ohne Opioid und ohne Effektkompartiment.
        </p>
      </div>
    </Figure>
  )
}
