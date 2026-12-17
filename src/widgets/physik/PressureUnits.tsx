import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { convertPressure, type PressureUnit } from './models/gasfluss'

/** Umrechnung eines Drucks in die gebräuchlichen Einheiten, mit klinischen Ankerwerten. */

const UNITS: { id: PressureUnit; label: string; digits: number }[] = [
  { id: 'kPa', label: 'kPa', digits: 2 },
  { id: 'mmHg', label: 'mmHg', digits: 1 },
  { id: 'cmH2O', label: 'cmH₂O', digits: 1 },
  { id: 'bar', label: 'bar', digits: 4 },
  { id: 'atm', label: 'atm', digits: 4 },
  { id: 'psi', label: 'psi', digits: 3 },
]

const ANCHORS: { label: string; kPa: number }[] = [
  { label: 'PEEP 10 cmH₂O', kPa: 0.98 },
  { label: 'paCO₂ 40 mmHg', kPa: 5.33 },
  { label: 'paO₂ 100 mmHg', kPa: 13.3 },
  { label: 'MAD 70 mmHg', kPa: 9.33 },
  { label: 'Luftdruck Meereshöhe', kPa: 101.3 },
]

const fmt = (v: number, d: number) => v.toLocaleString('de-DE', { maximumSignificantDigits: 4, maximumFractionDigits: d })

export default function PressureUnits(props: FigureProps) {
  const [unit, setUnit] = useState<PressureUnit>('mmHg')
  const [value, setValue] = useState(40)
  const max = unit === 'bar' || unit === 'atm' ? 2 : unit === 'kPa' ? 200 : unit === 'psi' ? 30 : unit === 'cmH2O' ? 200 : 800
  const step = unit === 'bar' || unit === 'atm' ? 0.01 : unit === 'psi' ? 0.1 : 1
  const kPa = convertPressure(value, unit, 'kPa')
  return (
    <Figure title="Druckeinheiten umrechnen" interactive {...props}>
      <div className="chips row">
        {UNITS.map((u) => (
          <button
            key={u.id}
            type="button"
            className={`chip ${u.id === unit ? 'on' : ''}`}
            onClick={() => {
              const v = convertPressure(value, unit, u.id)
              setUnit(u.id)
              setValue(Number(v.toPrecision(3)))
            }}
          >
            {u.label}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 720 200" className="chart" role="img" aria-label={`${fmt(kPa, 2)} kPa`}>
        {UNITS.map((u, i) => (
          <g key={u.id}>
            <rect x={40 + (i % 3) * 220} y={10 + Math.floor(i / 3) * 62} width={200} height={50} rx={6} fill={u.id === unit ? 'var(--fig-ven)' : 'var(--fig-line)'} opacity={u.id === unit ? 0.9 : 0.18} />
            <text x={140 + (i % 3) * 220} y={42 + Math.floor(i / 3) * 62} textAnchor="middle" className="fig-value" style={{ fontSize: 17, fill: u.id === unit ? '#fff' : undefined }}>
              {fmt(convertPressure(kPa, 'kPa', u.id), u.digits)} {u.label}
            </text>
          </g>
        ))}
        <text x={40} y={160} className="fig-label">
          Ankerwerte:
        </text>
        <text x={40} y={182} className="fig-note">
          {ANCHORS.map((a) => `${a.label} = ${fmt(a.kPa, 2)} kPa`).join(' · ')}
        </text>
      </svg>
      <div className="controls">
        <Slider label={`Druck in ${UNITS.find((u) => u.id === unit)!.label}`} min={0} max={max} step={step} value={Math.min(value, max)} onChange={setValue} />
        <p className="muted small">
          1 kPa ≈ 7,5 mmHg ≈ 10,2 cmH₂O; 1 bar = 100 kPa ≈ 1 atm. Manometer an Druckgasflaschen und Beatmungsgeräten zeigen den Überdruck gegenüber
          der Atmosphäre, Gasgesetze verlangen den Absolutdruck (Überdruck plus etwa 101 kPa).
        </p>
      </div>
    </Figure>
  )
}
