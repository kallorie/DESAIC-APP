import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { LUNG_CONDITIONS, idealBodyWeight, ventPressures } from './models/narkosefuehrung'

/** Drücke der intraoperativen Beatmung in Abhängigkeit von Tidalvolumen, PEEP und Lungenzustand. */

const W = 720
const H = 400
const PAD = { l: 62, r: 18, t: 24, b: 92 }

export default function GaIntraopVentilation(props: FigureProps) {
  const [height, setHeight] = useState(175)
  const [mlPerKg, setMlPerKg] = useState(7)
  const [peep, setPeep] = useState(5)
  const [rate, setRate] = useState(12)
  const [condId, setCondId] = useState('normal')

  const cond = LUNG_CONDITIONS.find((c) => c.id === condId) ?? LUNG_CONDITIONS[0]
  const ibw = idealBodyWeight(height, false)
  const r = ventPressures(ibw, mlPerKg, peep, rate, cond)

  const plotW = W - PAD.l - PAD.r
  const plotH = H - PAD.t - PAD.b
  const maxP = 45
  const y = (p: number) => PAD.t + plotH - (Math.min(p, maxP) / maxP) * plotH
  const ticks = [0, 10, 20, 30, 40]

  const bars = [
    { label: 'PEEP', from: 0, to: peep, tone: 'var(--fig-ven)' },
    { label: 'Driving Pressure', from: peep, to: r.plateau, tone: 'var(--fig-art)' },
    { label: 'resistiver Anteil', from: r.plateau, to: r.peak, tone: 'var(--fig-tissue)' },
  ]
  const barX = PAD.l + plotW * 0.18
  const barW = plotW * 0.22

  return (
    <Figure title="Beatmungsdrücke während der Allgemeinanästhesie" interactive {...props}>
      <svg className="chart" viewBox={`0 0 ${W} ${H}`} role="img">
        {ticks.map((t) => (
          <g key={t}>
            <line className="grid" x1={PAD.l} x2={W - PAD.r} y1={y(t)} y2={y(t)} />
            <text className="tick" x={PAD.l - 8} y={y(t) + 4} textAnchor="end">
              {t}
            </text>
          </g>
        ))}
        <text className="axis-label" x={16} y={PAD.t + plotH / 2} transform={`rotate(-90 16 ${PAD.t + plotH / 2})`} textAnchor="middle">
          Druck (cmH₂O)
        </text>

        {bars.map((b) => (
          <rect key={b.label} x={barX} width={barW} y={y(b.to)} height={Math.max(0, y(b.from) - y(b.to))} fill={b.tone} opacity={0.75} />
        ))}
        <line className="fig-dash" x1={barX - 10} x2={barX + barW + 10} y1={y(r.plateau)} y2={y(r.plateau)} />
        <text className="fig-label" x={barX + barW + 16} y={y(r.plateau) + 4}>
          Plateaudruck {r.plateau.toFixed(0)} cmH₂O
        </text>
        <text className="fig-label" x={barX + barW + 16} y={y(r.peak) - 6}>
          Spitzendruck {r.peak.toFixed(0)} cmH₂O
        </text>
        <text className="fig-label" x={barX + barW + 16} y={y(peep) + 16}>
          PEEP {peep} cmH₂O
        </text>

        <line className="fig-dash" x1={PAD.l} x2={W - PAD.r} y1={y(15)} y2={y(15)} />
        <text className="fig-note" x={W - PAD.r} y={y(15) - 6} textAnchor="end">
          Grenze des Driving Pressure: 15 cmH₂O
        </text>

        <text className="fig-value" x={barX + barW / 2} y={PAD.t + plotH + 22} textAnchor="middle">
          ΔP = {r.driving.toFixed(1).replace('.', ',')} cmH₂O
        </text>
        <text className="fig-note" x={barX + barW / 2} y={PAD.t + plotH + 40} textAnchor="middle">
          Idealgewicht {ibw.toFixed(0)} kg · VT {r.vt.toFixed(0)} ml · Compliance {cond.compliance} ml/cmH₂O
        </text>
        <text className="fig-note" x={barX + barW / 2} y={PAD.t + plotH + 58} textAnchor="middle">
          Mechanical Power {r.power.toFixed(1).replace('.', ',')} J/min
        </text>
      </svg>

      <div className="controls">
        <div className="chips row">
          {LUNG_CONDITIONS.map((c) => (
            <button key={c.id} type="button" className={`chip ${c.id === condId ? 'on' : ''}`} onClick={() => setCondId(c.id)}>
              {c.label}
            </button>
          ))}
        </div>
        <Slider label="Körpergröße" value={height} min={150} max={200} step={1} unit=" cm" onChange={setHeight} />
        <Slider label="Tidalvolumen je kg Idealgewicht" value={mlPerKg} min={4} max={12} step={0.5} unit=" ml/kg" onChange={setMlPerKg} />
        <Slider label="PEEP" value={peep} min={0} max={15} step={1} unit=" cmH₂O" onChange={setPeep} />
        <Slider label="Atemfrequenz" value={rate} min={8} max={24} step={1} unit=" /min" onChange={setRate} />
      </div>
      <p className="muted small">{cond.note}.</p>
    </Figure>
  )
}
