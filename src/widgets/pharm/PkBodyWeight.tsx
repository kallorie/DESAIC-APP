import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { adjustedBodyWeight, bodyMassIndex, bodySurfaceArea, idealBodyWeight, leanBodyWeight, type Sex } from './models/pkpd'
import { de } from './lib/pkScale'

/**
 * Gewichtsmaße für die Dosierung: tatsächliches, angepasstes, fettfreies und
 * Idealgewicht, dazu die Zuordnung der Substanzen zum jeweiligen Maß.
 */

const W = 640
const H = 320
const BAR_X = 188
const BAR_W = 300
const ROW_Y = 64
const ROW_H = 54
const MAX_KG = 200

interface Drug {
  name: string
  scalar: 'tbw' | 'abw' | 'lbw' | 'ibw'
  dose: number
  unit: string
  hint: string
}

const DRUGS: Drug[] = [
  { name: 'Propofol, Einleitung', scalar: 'lbw', dose: 2, unit: 'mg/kg', hint: 'das initiale Verteilungsvolumen wächst kaum mit dem Fett' },
  { name: 'Propofol, Erhaltung', scalar: 'tbw', dose: 6, unit: 'mg/kg/h', hint: 'Clearance steigt mit der Körpermasse' },
  { name: 'Succinylcholin', scalar: 'tbw', dose: 1, unit: 'mg/kg', hint: 'Pseudocholinesterase und EZR steigen mit' },
  { name: 'Rocuronium', scalar: 'ibw', dose: 0.6, unit: 'mg/kg', hint: 'hydrophil, Verteilung kaum vergrößert' },
  { name: 'Remifentanil', scalar: 'lbw', dose: 0.25, unit: 'µg/kg/min', hint: 'im deutschen Sprachraum oft Idealgewicht' },
  { name: 'Fentanyl', scalar: 'lbw', dose: 2, unit: 'µg/kg', hint: 'lipophil, aber Wirkort bleibt fettfrei' },
  { name: 'Paracetamol', scalar: 'ibw', dose: 15, unit: 'mg/kg', hint: 'Tageshöchstdosis bleibt 4 g' },
  { name: 'Atemzugvolumen', scalar: 'ibw', dose: 7, unit: 'ml/kg', hint: 'die Lunge wächst nicht mit' },
]

const ROWS = [
  { key: 'tbw' as const, label: 'Tatsächliches Gewicht', short: 'TBW', color: 'var(--fig-art)' },
  { key: 'abw' as const, label: 'Angepasstes Gewicht', short: 'ABW', color: 'var(--fig-cond)' },
  { key: 'lbw' as const, label: 'Fettfreie Masse', short: 'LBW', color: 'var(--fig-ven)' },
  { key: 'ibw' as const, label: 'Idealgewicht', short: 'IBW', color: 'var(--fig-line)' },
]

export default function PkBodyWeight(props: FigureProps) {
  const [height, setHeight] = useState(172)
  const [weight, setWeight] = useState(140)
  const [sex, setSex] = useState<Sex>('m')
  const [drugIndex, setDrugIndex] = useState(0)

  const values = {
    tbw: weight,
    abw: adjustedBodyWeight(weight, height, sex),
    lbw: leanBodyWeight(weight, height, sex),
    ibw: idealBodyWeight(height, sex),
  }
  const bmi = bodyMassIndex(weight, height)
  const bsa = bodySurfaceArea(weight, height)
  const drug = DRUGS[drugIndex]
  const chosen = values[drug.scalar]
  const byTbw = drug.dose * weight
  const byChosen = drug.dose * chosen
  const digits = drug.dose < 1 ? 2 : 0

  return (
    <Figure title="Welches Gewicht wird dosiert" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Bei ${de(height)} cm und ${de(weight)} kg: Idealgewicht ${de(values.ibw)} kg, fettfreie Masse ${de(values.lbw)} kg, angepasstes Gewicht ${de(values.abw)} kg`}>
        <text x={24} y={30} className="fig-label">
          BMI {de(bmi, 1)} kg/m², Körperoberfläche {de(bsa, 2)} m²
        </text>
        {ROWS.map((r, i) => {
          const v = values[r.key]
          const y = ROW_Y + i * ROW_H
          const w = (v / MAX_KG) * BAR_W
          const active = r.key === drug.scalar
          return (
            <g key={r.key}>
              <text x={24} y={y + 14} className={active ? 'fig-label' : 'fig-note'}>
                {r.label}
              </text>
              <text x={24} y={y + 30} className="fig-note">
                {r.short}
              </text>
              <rect x={BAR_X} y={y} width={BAR_W} height={22} fill="var(--fig-fill)" opacity="0.35" />
              <rect x={BAR_X} y={y} width={w} height={22} fill={r.color} opacity={active ? 1 : 0.6} />
              <text x={BAR_X + w + 10} y={y + 16} className="fig-value" style={{ fill: r.color }}>
                {de(v)} kg
              </text>
              {active ? <rect x={BAR_X - 4} y={y - 5} width={BAR_W + 8} height={32} fill="none" stroke={r.color} strokeWidth="1.2" rx="3" /> : null}
            </g>
          )
        })}
        <line x1={BAR_X} x2={BAR_X} y1={ROW_Y - 8} y2={ROW_Y + 3 * ROW_H + 30} stroke="var(--fig-line)" strokeWidth="1.2" />
        <text x={24} y={H - 32} className="fig-label">
          {drug.name}: {ROWS.find((r) => r.key === drug.scalar)?.label}, {drug.hint}
        </text>
        <text x={24} y={H - 12} className="fig-note">
          Devine für das Idealgewicht, Janmahasatian für die fettfreie Masse, Mosteller für die Körperoberfläche.
        </text>
      </svg>
      <div className="controls">
        <div className="segmented">
          <button type="button" className={sex === 'm' ? 'is-active' : ''} onClick={() => setSex('m')}>
            männlich
          </button>
          <button type="button" className={sex === 'w' ? 'is-active' : ''} onClick={() => setSex('w')}>
            weiblich
          </button>
        </div>
        <Slider label="Körperhöhe" value={height} min={150} max={200} step={1} unit="cm" onChange={setHeight} />
        <Slider label="Körpergewicht" value={weight} min={50} max={200} step={1} unit="kg" onChange={setWeight} />
        <Slider
          label={`Substanz: ${drug.name}`}
          value={drugIndex}
          min={0}
          max={DRUGS.length - 1}
          step={1}
          unit=""
          format={() => drug.name}
          onChange={setDrugIndex}
        />
        <div className="readout">
          <span className="muted small">
            {drug.name}, {de(drug.dose, digits)} {drug.unit}
          </span>
          <strong>
            {de(byChosen, digits)} {drug.unit.replace('/kg', '')} nach {ROWS.find((r) => r.key === drug.scalar)?.short}
          </strong>
          <span className="muted small">statt {de(byTbw, digits)} {drug.unit.replace('/kg', '')} nach tatsächlichem Gewicht</span>
        </div>
        <p className="muted small">
          Die Zuordnung ist eine verbreitete Konvention, keine Leitlinie; die Studienlage ist für mehrere Substanzen
          widersprüchlich.
        </p>
      </div>
    </Figure>
  )
}
