import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { NOCICEPTION_MONITORS, NOCICEPTION_TARGET, nociceptionIndex } from './models/eeg'

/**
 * Nozizeptionsmonitore messen nicht den Schmerz, sondern das Verhältnis von
 * chirurgischem Reiz und Opioidwirkung. Der Index steigt mit dem Reiz und
 * fällt mit der Analgesie; dazwischen liegt der angestrebte Korridor.
 */

const W = 720
const H = 400
const PAD = { l: 58, r: 28, t: 28, b: 96 }
const de = (v: number, d = 0) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

export default function NociceptionBalance(props: FigureProps) {
  const [stimulus, setStimulus] = useState(60)
  const [opioid, setOpioid] = useState(50)

  const plotBottom = 232
  const x = (o: number) => PAD.l + (o / 100) * (W - PAD.l - PAD.r)
  const y = (v: number) => PAD.t + (1 - v / 100) * (plotBottom - PAD.t)

  const curve = (s: number) => {
    const pts: string[] = []
    for (let o = 0; o <= 100; o += 2) pts.push(`${o === 0 ? 'M' : 'L'}${x(o).toFixed(1)} ${y(nociceptionIndex(s / 100, o / 100)).toFixed(1)}`)
    return pts.join(' ')
  }

  const index = nociceptionIndex(stimulus / 100, opioid / 100)
  const state = index > NOCICEPTION_TARGET.high ? 'zu wenig Analgesie' : index < NOCICEPTION_TARGET.low ? 'wahrscheinlich zu viel Opioid' : 'ausgeglichen'

  return (
    <Figure title="Nozizeption messen: Reiz gegen Analgesie" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Nozizeptionsindex in Abhängigkeit von Reizstärke und Opioidwirkung">
        <rect x={PAD.l} y={y(NOCICEPTION_TARGET.high)} width={W - PAD.l - PAD.r} height={y(NOCICEPTION_TARGET.low) - y(NOCICEPTION_TARGET.high)} fill="var(--brand)" opacity={0.12} />
        <text x={W - PAD.r - 6} y={y(NOCICEPTION_TARGET.high) + 14} textAnchor="end" className="fig-note" style={{ fill: 'var(--brand)' }}>
          angestrebter Korridor
        </text>

        {[0, 25, 50, 75, 100].map((v) => (
          <g key={v}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} className="grid" />
            <text x={PAD.l - 8} y={y(v) + 4} textAnchor="end" className="tick">
              {v}
            </text>
          </g>
        ))}
        {[0, 25, 50, 75, 100].map((o) => (
          <text key={o} x={x(o)} y={plotBottom + 18} textAnchor="middle" className="tick">
            {o}
          </text>
        ))}
        <text x={(PAD.l + W - PAD.r) / 2} y={plotBottom + 38} textAnchor="middle" className="axis-label">
          Opioidwirkung [%]
        </text>
        <text className="axis-label" transform={`translate(14 ${(PAD.t + plotBottom) / 2}) rotate(-90)`} textAnchor="middle">
          Index
        </text>

        <path d={curve(30)} className="fig-dash" />
        <path d={curve(stimulus)} className="fig-art" />
        <path d={curve(90)} className="fig-dash" />
        <text x={x(14)} y={y(nociceptionIndex(0.3, 0.14)) - 10} className="fig-note">
          schwacher Reiz
        </text>
        <text x={x(72)} y={y(nociceptionIndex(0.9, 0.72)) - 10} className="fig-note">
          starker Reiz
        </text>

        <circle cx={x(opioid)} cy={y(index)} r={5} fill={state === 'ausgeglichen' ? 'var(--brand)' : 'var(--bad)'} />
        <text x={PAD.l} y={plotBottom + 60} className="fig-note" style={{ fill: state === 'ausgeglichen' ? 'var(--text)' : 'var(--bad)' }}>
          Index {de(index)} bei Reizstärke {de(stimulus)} % und Opioidwirkung {de(opioid)} %: {state}
        </text>

        {NOCICEPTION_MONITORS.map((m, i) => {
          const row = 318 + i * 20
          return (
            <g key={m.id}>
              <text x={PAD.l} y={row} className="fig-note" style={{ fill: 'var(--brand)' }}>
                {m.label}
              </text>
              <text x={PAD.l + 200} y={row} className="fig-note">
                {m.signal}
              </text>
            </g>
          )
        })}
      </svg>

      <div className="controls">
        <Slider label="Chirurgischer Reiz" value={stimulus} min={0} max={100} step={10} unit="%" onChange={setStimulus} />
        <Slider label="Opioidwirkung" value={opioid} min={0} max={100} step={10} unit="%" onChange={setOpioid} />
        <p className="muted small">
          Die Kurven sind ein Modell, keine Gerätekennlinie. Entscheidend ist die Aussage: Ein Nozizeptionsindex misst weder Schmerz
          noch Opioidkonzentration, sondern das Verhältnis beider. Ein niedriger Wert kann deshalb ebenso eine ruhige Operationsphase
          wie eine Überdosierung anzeigen, und jeder dieser Monitore hat eigene Störgrößen.
        </p>
      </div>
    </Figure>
  )
}
