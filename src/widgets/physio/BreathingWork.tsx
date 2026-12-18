import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { breathingWork, optimalRate, type WorkInput } from './models/physiology'

/**
 * Die Atemarbeit setzt sich aus einem elastischen und einem resistiven Anteil
 * zusammen. Bei konstanter alveolärer Ventilation fällt der elastische Anteil
 * mit steigender Frequenz, der resistive steigt. Das Minimum erklärt, warum
 * der steife Lungenkranke schnell und flach, der obstruktive langsam und tief
 * atmet.
 */

const W = 700
const H = 350
const PAD = { l: 58, r: 24, t: 26, b: 92 }
const MIN_F = 5
const MAX_F = 35
const de = (v: number, d = 0) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

export default function BreathingWork(props: FigureProps) {
  const [compliance, setCompliance] = useState(100)
  const [resistance, setResistance] = useState(2)

  const input: WorkInput = {
    alveolarVentilation: 5,
    compliance: compliance / 1000,
    resistance: resistance / 10,
    deadSpace: 0.15,
  }

  const best = optimalRate(input, MIN_F, MAX_F)
  const rates: number[] = []
  for (let f = MIN_F; f <= MAX_F; f++) rates.push(f)
  const maxWork = Math.max(...rates.map((f) => breathingWork(f, input).total)) * 1.05

  const x = (f: number) => PAD.l + ((f - MIN_F) / (MAX_F - MIN_F)) * (W - PAD.l - PAD.r)
  const y = (w: number) => PAD.t + (1 - w / maxWork) * (H - PAD.t - PAD.b)

  const path = (pick: (f: number) => number) =>
    rates.map((f, i) => `${i === 0 ? 'M' : 'L'}${x(f).toFixed(1)} ${y(pick(f)).toFixed(1)}`).join(' ')

  const atBest = breathingWork(best, input)

  return (
    <Figure title="Atemarbeit und die gewählte Atemfrequenz" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Elastische und resistive Atemarbeit über der Atemfrequenz">
        <line x1={PAD.l} x2={PAD.l} y1={PAD.t} y2={H - PAD.b} stroke="var(--fig-line)" />
        {[10, 15, 20, 25, 30, 35].map((f) => (
          <text key={f} x={x(f)} y={H - PAD.b + 18} textAnchor="middle" className="tick">
            {f}
          </text>
        ))}
        <text x={(PAD.l + W - PAD.r) / 2} y={H - PAD.b + 38} textAnchor="middle" className="axis-label">
          Atemfrequenz [1/min] bei gleichbleibender alveolärer Ventilation
        </text>
        <text className="axis-label" transform={`translate(14 ${(PAD.t + H - PAD.b) / 2}) rotate(-90)`} textAnchor="middle">
          Atemarbeit je Minute
        </text>

        <path d={path((f) => breathingWork(f, input).elastic)} className="fig-ven" />
        <path d={path((f) => breathingWork(f, input).resistive)} className="fig-art" />
        <path d={path((f) => breathingWork(f, input).total)} fill="none" stroke="var(--brand)" strokeWidth={2.4} />

        <text x={x(MIN_F) + 8} y={y(breathingWork(MIN_F, input).elastic) - 8} className="fig-note" style={{ fill: 'var(--fig-ven)' }}>
          elastisch
        </text>
        <text x={x(MAX_F) - 8} y={y(breathingWork(MAX_F, input).resistive) - 8} textAnchor="end" className="fig-note" style={{ fill: 'var(--fig-art)' }}>
          resistiv
        </text>
        <text x={x(MAX_F) - 8} y={y(breathingWork(MAX_F, input).total) - 8} textAnchor="end" className="fig-note" style={{ fill: 'var(--brand)' }}>
          gesamt
        </text>

        <line x1={x(best)} x2={x(best)} y1={PAD.t} y2={H - PAD.b} stroke="var(--fig-line)" strokeDasharray="3 4" />
        <circle cx={x(best)} cy={y(atBest.total)} r={5} fill="var(--brand)" />
        <text x={x(best)} y={PAD.t - 6} textAnchor="middle" className="fig-note">
          geringste Arbeit
        </text>

        <text x={PAD.l} y={H - 26} className="fig-note">
          Minimum bei {best}/min, Atemzugvolumen {de(atBest.tidalVolume * 1000)} ml, Atemminutenvolumen {de(atBest.minuteVolume, 1)} l
        </text>
        <text x={PAD.l} y={H - 8} className="fig-note">
          Steife Lunge: schnell und flach. Obstruktion: langsam und tief. Beides ist die Lösung desselben Minimumproblems.
        </text>
      </svg>

      <div className="controls">
        <Slider label="Compliance" value={compliance} min={20} max={140} step={10} unit="ml/mbar" onChange={setCompliance} />
        <Slider label="Resistance" value={resistance} min={1} max={15} step={1} unit="mbar · s/l" onChange={setResistance} />
        <p className="muted small">
          Die alveoläre Ventilation bleibt bei 5 l/min, der Totraum bei 150 ml. Die Kurven sind qualitativ: Entscheidend ist, dass
          die elastische Arbeit mit der Frequenz fällt und die resistive steigt. Wer eine steife Lunge hat, verschiebt das Minimum
          nach rechts; wer eine Obstruktion hat, nach links.
        </p>
      </div>
    </Figure>
  )
}
