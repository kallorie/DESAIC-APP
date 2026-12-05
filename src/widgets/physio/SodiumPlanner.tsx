import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { freeWaterDeficit, sodiumChangePerLitre, TBW_FRACTION, totalBodyWater } from './models/renal'

/**
 * Planung der Natriumkorrektur: erwartete Änderung je Liter Infusionslösung,
 * zulässige Korrekturgeschwindigkeit und freies Wasserdefizit.
 */

const INFUSATES = [
  { label: 'Glukose 5 %', na: 0 },
  { label: 'NaCl 0,45 %', na: 77 },
  { label: 'Ringer-Acetat', na: 140 },
  { label: 'NaCl 0,9 %', na: 154 },
  { label: 'NaCl 3 %', na: 513 },
]

const de = (v: number, d = 1) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

export default function SodiumPlanner(props: FigureProps) {
  const [na, setNa] = useState(122)
  const [weight, setWeight] = useState(70)
  const [female, setFemale] = useState(false)
  const [infusate, setInfusate] = useState(INFUSATES[3])

  const fraction = female ? TBW_FRACTION.frau : TBW_FRACTION.mann
  const tbw = totalBodyWater(weight, fraction)
  const perLitre = sodiumChangePerLitre(infusate.na, na, weight, fraction)
  const deficit = freeWaterDeficit(weight, fraction, na)
  // Grenze: 8 mmol/l in 24 h, bei chronischer Hyponatriämie nicht überschreiten
  const maxLitresPerDay = perLitre > 0 ? 8 / perLitre : Infinity
  const direction = na < 135 ? 'Hyponatriämie' : na > 145 ? 'Hypernatriämie' : 'normal'

  return (
    <Figure title="Natriumkorrektur planen" interactive {...props}>
      <div className="readout">
        <div>
          <span className="muted small">Befund</span>
          <strong>{direction}</strong>
        </div>
        <div>
          <span className="muted small">Gesamtkörperwasser</span>
          <strong>{de(tbw)} l</strong>
        </div>
        <div>
          <span className="muted small">Änderung je Liter {infusate.label}</span>
          <strong>
            {perLitre >= 0 ? '+' : ''}
            {de(perLitre)} mmol/l
          </strong>
        </div>
        <div>
          <span className="muted small">
            {perLitre > 0 ? 'Höchstmenge für 8 mmol/l in 24 h' : 'freies Wasserdefizit auf 140 mmol/l'}
          </span>
          <strong>
            {perLitre > 0 ? `${de(Math.max(0, maxLitresPerDay))} l` : `${de(Math.max(0, deficit))} l`}
          </strong>
        </div>
      </div>

      <div className="controls">
        <Slider label="Serumnatrium" value={na} min={105} max={175} step={1} unit="mmol/l" onChange={setNa} format={(v) => de(v, 0)} />
        <Slider label="Körpergewicht" value={weight} min={40} max={140} step={1} unit="kg" onChange={setWeight} format={(v) => de(v, 0)} />
        <div className="row">
          {INFUSATES.map((i) => (
            <button key={i.label} className={`btn ${infusate.label === i.label ? '' : 'secondary'}`} onClick={() => setInfusate(i)}>
              {i.label}
            </button>
          ))}
        </div>
        <div className="row">
          <button className={`btn ${female ? 'secondary' : ''}`} onClick={() => setFemale(false)}>
            Mann, 60 % Körperwasser
          </button>
          <button className={`btn ${female ? '' : 'secondary'}`} onClick={() => setFemale(true)}>
            Frau, 50 % Körperwasser
          </button>
        </div>
        <p className="muted small">
          Nach Adrogué und Madias; die Formel schätzt die Änderung je Liter ohne laufende Verluste und ersetzt die Kontrolle des
          Serumnatriums nicht. Die Grenze von 8 mmol/l in 24 Stunden gilt der Vermeidung eines osmotischen Demyelinisierungssyndroms;
          bei akuter, symptomatischer Hyponatriämie ist ein rascher Anstieg um 4 bis 6 mmol/l mit hypertoner Lösung davon unberührt.
        </p>
      </div>
    </Figure>
  )
}
