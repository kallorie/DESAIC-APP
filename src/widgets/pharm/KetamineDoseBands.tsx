import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { KETAMINE_BANDS, esketamineDose, ketamineBandFor } from './models/ivanaesthetika'

/**
 * Ketamin ist keine Substanz mit einer Wirkung, sondern mit drei
 * Dosisbereichen. Esketamin braucht jeweils die halbe Dosis.
 */

const W = 690
const H = 300
const P = { l: 56, r: 40 }
const BAR_Y = 92
const BAR_H = 30
const MIN = 0
const MAX = 2.4

export default function KetamineDoseBands(props: FigureProps) {
  const [dose, setDose] = useState(1.5)
  const band = ketamineBandFor(dose)
  const x = (v: number) => P.l + ((v - MIN) / (MAX - MIN)) * (W - P.l - P.r)
  const fmt = (v: number) => v.toLocaleString('de-DE', { minimumFractionDigits: 1, maximumFractionDigits: 2 })

  return (
    <Figure title="Dosisbereiche von Ketamin" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Ketamin ${fmt(dose)} mg/kg: ${band?.label ?? 'unter dem analgetischen Bereich'}`}>
        <rect x={x(MIN)} y={BAR_Y} width={x(MAX) - x(MIN)} height={BAR_H} fill="var(--fig-fill)" stroke="var(--fig-line)" strokeWidth={0.8} />
        {KETAMINE_BANDS.map((b, i) => (
          <g key={b.label}>
            <rect
              x={x(b.from)}
              y={BAR_Y}
              width={x(b.to) - x(b.from)}
              height={BAR_H}
              fill={band?.label === b.label ? 'var(--brand-soft)' : 'var(--fig-fill)'}
              stroke="var(--fig-line)"
              strokeWidth={0.8}
            />
            <text x={(x(b.from) + x(b.to)) / 2} y={BAR_Y - 12} textAnchor="middle" className="fig-label">
              {b.label}
            </text>
            <text x={(x(b.from) + x(b.to)) / 2} y={BAR_Y + BAR_H + 20} textAnchor="middle" className="fig-note">
              {fmt(b.from)} bis {fmt(b.to)}
            </text>
            <text x={(x(b.from) + x(b.to)) / 2} y={BAR_Y + BAR_H + (i % 2 === 0 ? 38 : 56)} textAnchor="middle" className="fig-note">
              Esketamin {fmt(esketamineDose(b.from))} bis {fmt(esketamineDose(b.to))}
            </text>
            {i === 0 && (
              <text x={x(b.from)} y={BAR_Y + BAR_H + 82} className="fig-note">
                Angaben in mg/kg intravenös
              </text>
            )}
          </g>
        ))}

        <polygon points={`${x(dose)},${BAR_Y} ${x(dose) - 6},${BAR_Y - 10} ${x(dose) + 6},${BAR_Y - 10}`} fill="var(--fig-art)" />
        <line x1={x(dose)} x2={x(dose)} y1={BAR_Y} y2={BAR_Y + BAR_H + 4} stroke="var(--fig-art)" strokeWidth={1.6} />
        <text x={x(dose)} y={BAR_Y - 34} textAnchor="middle" className="fig-value">
          {fmt(dose)} mg/kg
        </text>

        <text x={P.l} y={H - 34} className="fig-label">
          {band ? band.label : 'unterhalb des analgetischen Bereichs'}
        </text>
        <text x={P.l} y={H - 14} className="fig-note">
          {band ? band.detail : 'Keine verlässliche Wirkung; bei Schmerz höher dosieren.'}
        </text>
      </svg>

      <div className="controls">
        <Slider label="Ketamin (Racemat)" value={dose} min={0.05} max={2.4} step={0.05} unit="mg/kg" format={fmt} onChange={setDose} />
        <div className="readout">
          <div>
            <span className="fig-value">{fmt(esketamineDose(dose))} mg/kg</span>
            <span>entsprechende Dosis Esketamin</span>
          </div>
          <div>
            <span className="fig-value">{Math.round(dose * 70)} mg</span>
            <span>für 70 kg Körpergewicht</span>
          </div>
        </div>
      </div>
    </Figure>
  )
}
