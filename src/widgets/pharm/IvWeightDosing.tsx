import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { DOSING_RULES, dosePerBasis, weightScalars, type WeightBasis } from './models/ivanaesthetika'

/** Welcher Gewichtsbezug gilt für welche Substanz bei Adipositas? */

const LABELS: Record<WeightBasis, string> = {
  total: 'tatsächliches Gewicht',
  ideal: 'Idealgewicht',
  lean: 'Magermasse',
  adjusted: 'angepasstes Gewicht',
}

const PER_KG: Record<string, { value: number; unit: string }> = {
  propofol: { value: 2, unit: 'mg/kg' },
  thiopental: { value: 4, unit: 'mg/kg' },
  succinylcholin: { value: 1, unit: 'mg/kg' },
  rocuronium: { value: 0.6, unit: 'mg/kg' },
  remifentanil: { value: 1, unit: 'µg/kg' },
}

export default function IvWeightDosing(props: FigureProps) {
  const [height, setHeight] = useState(170)
  const [weight, setWeight] = useState(120)
  const [female, setFemale] = useState(false)

  const w = weightScalars(height, weight, female)
  const bases: WeightBasis[] = ['total', 'adjusted', 'lean', 'ideal']

  return (
    <Figure title="Gewichtsbezug der Einleitungsdosis bei Adipositas" interactive {...props}>
      <div className="readout">
        {bases.map((b) => (
          <div key={b}>
            <span>{LABELS[b]}</span>
            <strong>{w[b].toFixed(0)} kg</strong>
          </div>
        ))}
        <div>
          <span>BMI</span>
          <strong>{w.bmi.toFixed(1).replace('.', ',')}</strong>
        </div>
      </div>
      <table>
        <thead>
          <tr>
            <th>Substanz</th>
            <th>Bezug der Einleitung</th>
            <th>Dosis für diesen Patienten</th>
          </tr>
        </thead>
        <tbody>
          {DOSING_RULES.map((d) => {
            const perKg = PER_KG[d.id]
            const dose = dosePerBasis(perKg.value, d.induction, w)
            const naive = dosePerBasis(perKg.value, 'total', w)
            return (
              <tr key={d.id}>
                <td>{d.label}</td>
                <td>{LABELS[d.induction]}</td>
                <td>
                  {dose.toFixed(0)} {perKg.unit.replace('/kg', '')}
                  {d.induction !== 'total' && (
                    <span className="muted small"> statt {naive.toFixed(0)} nach tatsächlichem Gewicht</span>
                  )}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
      <div className="controls">
        <Slider label="Körpergröße" value={height} min={150} max={200} step={1} unit=" cm" onChange={setHeight} />
        <Slider label="Körpergewicht" value={weight} min={50} max={200} step={1} unit=" kg" onChange={setWeight} />
        <div className="chips row">
          <button type="button" className={`chip ${female ? '' : 'on'}`} onClick={() => setFemale(false)}>
            männlich
          </button>
          <button type="button" className={`chip ${female ? 'on' : ''}`} onClick={() => setFemale(true)}>
            weiblich
          </button>
        </div>
      </div>
      <ul className="muted small">
        {DOSING_RULES.map((d) => (
          <li key={d.id}>
            <strong>{d.label}</strong>: {d.note}.
          </li>
        ))}
      </ul>
    </Figure>
  )
}
