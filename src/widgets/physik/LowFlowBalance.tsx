import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { de } from '../physio/lib/scale'
import {
  liquidConsumptionMlPerHour,
  oxygenUptake,
  rebreathedFraction,
  requiredFreshGasO2,
  systemTimeConstant,
} from './models/narkosegeraet'

/**
 * Gasbilanz des Kreissystems: Nur die Sauerstoffaufnahme wird dem System
 * wirklich entzogen. Je näher der Frischgasfluss an sie heranreicht, desto
 * mehr Gas wird rückgeatmet, desto träger folgt die Konzentration im System
 * einer Änderung — und desto weniger Anästhetikum wird verbraucht.
 */

const X0 = 50
const W = 290
const H = 260

export default function LowFlowBalance(props: FigureProps) {
  const [fgf, setFgf] = useState(1)
  const [weight, setWeight] = useState(75)
  const uptakeMl = oxygenUptake(weight)
  const uptakeL = uptakeMl / 1000
  const mv = 6
  const rebreathed = rebreathedFraction(fgf, mv)
  const tau = systemTimeConstant(7, fgf, uptakeL)
  const needO2 = requiredFreshGasO2(fgf, uptakeL, 0.4)
  const consumption = liquidConsumptionMlPerHour('sevo', 2, fgf)
  const bars = [
    { label: 'Frischgasfluss', value: fgf, tone: 'var(--fig-art)' },
    { label: 'Sauerstoffaufnahme', value: uptakeL, tone: 'var(--fig-ven)' },
    { label: 'Rückatmung je Minute', value: rebreathed * mv, tone: 'var(--fig-cond)' },
  ]
  const max = Math.max(...bars.map((b) => b.value), 1)
  return (
    <Figure title="Gasbilanz bei niedrigem Frischgasfluss" interactive {...props}>
      <svg viewBox={`0 0 720 ${H}`} className="chart" role="img" aria-label={`Frischgasfluss ${de(fgf, 1)} l/min, Rückatmung ${Math.round(rebreathed * 100)} Prozent`}>
        {bars.map((b, i) => {
          const y = 34 + i * 54
          return (
            <g key={b.label}>
              <text x={X0} y={y - 6} className="fig-label">
                {b.label}
              </text>
              <rect x={X0} y={y} width={Math.max(3, (b.value / max) * W)} height={22} rx={4} fill={b.tone} opacity={0.85} />
              <text x={X0 + Math.max(3, (b.value / max) * W) + 10} y={y + 16} className="fig-value" style={{ fontSize: 14 }}>
                {de(b.value, b.value < 1 ? 2 : 1)} l/min
              </text>
            </g>
          )
        })}
        <text x={X0} y={H - 36} className="fig-note">
          Atemminutenvolumen 6 l/min · Systemvolumen 7 l · Sevofluran 2 % · Körpergewicht {weight} kg
        </text>
        <text x={X0} y={H - 14} className="fig-note" style={{ fill: fgf <= uptakeL * 1.3 ? 'var(--bad)' : 'var(--muted)' }}>
          {fgf <= uptakeL * 1.3
            ? 'Fluss nahe der Aufnahme: Hypoxiegefahr, inspiratorische Gasmessung zwingend'
            : `Rückatmung ${Math.round(rebreathed * 100)} % des eingeatmeten Volumens`}
        </text>
        <g transform="translate(446 34)">
          <text x={0} y={0} className="fig-note">
            Zeitkonstante des Systems
          </text>
          <text x={0} y={24} className="fig-value" style={{ fontSize: 18 }}>
            {Number.isFinite(tau) ? `${de(tau, 1)} min` : 'unendlich'}
          </text>
          <text x={0} y={58} className="fig-note">
            Sauerstoff im Frischgas für FiO₂ 0,40
          </text>
          <text x={0} y={82} className="fig-value" style={{ fontSize: 18, fill: needO2 > 0.9 ? 'var(--bad)' : 'var(--fig-ven)' }}>
            {Math.round(needO2 * 100)} %
          </text>
          <text x={0} y={116} className="fig-note">
            Sevofluranverbrauch bei 2 %
          </text>
          <text x={0} y={140} className="fig-value" style={{ fontSize: 18 }}>
            {de(consumption, 1)} ml/h flüssig
          </text>
        </g>
      </svg>
      <div className="controls">
        <Slider label="Frischgasfluss" min={0.3} max={6} step={0.1} value={fgf} onChange={setFgf} format={(v) => `${de(v, 1)} l/min`} />
        <Slider label="Körpergewicht" min={40} max={120} step={5} value={weight} onChange={setWeight} format={(v) => `${v} kg`} />
        <p className="muted small">
          Die Sauerstoffaufnahme folgt der Brody-Formel 10 · kg<sup>0,75</sup> und beträgt beim Erwachsenen rund 250 ml/min. Fällt der
          Frischgasfluss in ihre Nähe, steigt der Sauerstoffanteil, der im Frischgas eingestellt werden muss, steil an, und die
          Zeitkonstante des Systems wächst: Eine Änderung am Verdampfer erreicht den Patienten dann erst nach vielen Minuten. Deshalb
          wird zu Beginn und bei jeder gewollten Änderung kurz mit hohem Fluss gearbeitet.
        </p>
      </div>
    </Figure>
  )
}
