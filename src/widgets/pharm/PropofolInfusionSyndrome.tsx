import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { PRIS_FEATURES, prisRisk } from './models/ivanaesthetika'

/**
 * Das Propofol-Infusionssyndrom entsteht aus der Kombination von hoher Rate
 * und langer Dauer. Die Abbildung zeigt beides als Fläche.
 */

const W = 680
const H = 360
const P = { l: 64, r: 210, t: 24, b: 56 }
const RATE_MAX = 8
const HOUR_MAX = 96

export default function PropofolInfusionSyndrome(props: FigureProps) {
  const [rate, setRate] = useState(3)
  const [hours, setHours] = useState(24)
  const risk = prisRisk(rate, hours)
  const x = (h: number) => P.l + (h / HOUR_MAX) * (W - P.l - P.r)
  const y = (r: number) => H - P.b - (r / RATE_MAX) * (H - P.t - P.b)
  const colors = { gering: 'var(--fig-ven)', erhöht: 'var(--fig-cond)', hoch: 'var(--fig-art)' }

  return (
    <Figure title="Propofol-Infusionssyndrom: Rate und Dauer" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Rate ${rate} mg/kg/h über ${hours} Stunden: Risiko ${risk}`}>
        {/* Felder: ab 4 mg/kg/h und ab 48 Stunden steigt das Risiko */}
        <rect x={x(0)} y={y(RATE_MAX)} width={x(HOUR_MAX) - x(0)} height={y(0) - y(RATE_MAX)} fill="var(--fig-fill)" />
        <rect x={x(48)} y={y(RATE_MAX)} width={x(HOUR_MAX) - x(48)} height={y(RATE_MAX) - y(4)} fill="var(--fig-art)" opacity={0.22} />
        <rect x={x(0)} y={y(RATE_MAX)} width={x(48) - x(0)} height={y(RATE_MAX) - y(4)} fill="var(--fig-cond)" opacity={0.18} />
        <rect x={x(48)} y={y(4)} width={x(HOUR_MAX) - x(48)} height={y(0) - y(4)} fill="var(--fig-cond)" opacity={0.18} />

        <line x1={x(0)} x2={x(HOUR_MAX)} y1={y(4)} y2={y(4)} stroke="var(--fig-line)" strokeWidth={1.4} strokeDasharray="5 4" />
        <line x1={x(48)} x2={x(48)} y1={y(0)} y2={y(RATE_MAX)} stroke="var(--fig-line)" strokeWidth={1.4} strokeDasharray="5 4" />

        {[0, 2, 4, 6, 8].map((r) => (
          <text key={r} x={P.l - 10} y={y(r) + 4} textAnchor="end" className="tick">
            {r}
          </text>
        ))}
        {[0, 24, 48, 72, 96].map((h) => (
          <text key={h} x={x(h)} y={H - P.b + 20} textAnchor="middle" className="tick">
            {h}
          </text>
        ))}
        <text x={(P.l + W - P.r) / 2} y={H - 14} textAnchor="middle" className="axis-label">
          Dauer der Infusion [h]
        </text>
        <text x={18} y={(P.t + H - P.b) / 2} textAnchor="middle" transform={`rotate(-90 18 ${(P.t + H - P.b) / 2})`} className="axis-label">
          Rate [mg/kg/h]
        </text>

        <circle cx={x(hours)} cy={y(rate)} r={7} fill={colors[risk]} stroke="var(--surface)" strokeWidth={2} />

        <g transform={`translate(${W - P.r + 14} ${P.t + 16})`}>
          <text className="fig-label">Risiko: {risk}</text>
          <text y={24} className="fig-note">
            Schwellen der Fallberichte:
          </text>
          <text y={42} className="fig-note">
            ab etwa 4 mg/kg/h
          </text>
          <text y={60} className="fig-note">
            ab etwa 48 Stunden
          </text>
          <text y={92} className="fig-note">
            Häufigkeit etwa 1 %,
          </text>
          <text y={110} className="fig-note">
            Sterblichkeit 18 bis 32 %
          </text>
        </g>
      </svg>

      <div className="controls">
        <Slider label="Infusionsrate" value={rate} min={0.5} max={8} step={0.5} unit="mg/kg/h" format={(v) => v.toLocaleString('de-DE', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} onChange={setRate} />
        <Slider label="Dauer" value={hours} min={2} max={96} step={2} unit="h" onChange={setHours} />
        <ul className="fig-note">
          {PRIS_FEATURES.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      </div>
    </Figure>
  )
}
