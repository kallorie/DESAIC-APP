import Figure, { type FigureProps } from '../../components/Figure'
import { useState } from 'react'
import Slider from '../Slider'
import { closingCapacity, frc, type FrcInput } from './models/physiology'

const de = (v: number, d = 1) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

const MAX_L = 4

/** Schematic FRC vs. closing capacity: shows when airway closure enters tidal breathing. */
export default function FrcClosing(props: FigureProps) {
  const [age, setAge] = useState(30)
  const [bmi, setBmi] = useState(24)
  const [supine, setSupine] = useState(false)
  const [anaesthesia, setAnaesthesia] = useState(false)

  const input: FrcInput = { age, bmi, supine, anaesthesia }
  const f = frc(input)
  const cc = closingCapacity(age, bmi)
  const closure = cc >= f
  const pct = (l: number) => `${Math.min(100, (l / MAX_L) * 100)}%`

  return (
    <Figure title="FRC und Closing Capacity" interactive {...props}>

      <div className="volbars" aria-label="Vergleich FRC und Closing Capacity">
        <div className="volbar">
          <span className="volbar-label">FRC</span>
          <div className="volbar-track">
            <div className="volbar-fill frc" style={{ width: pct(f) }} />
            <div className="volbar-mark" style={{ left: pct(cc) }} title="Closing Capacity" />
          </div>
          <span className="volbar-val">{de(f)} l</span>
        </div>
        <div className="volbar">
          <span className="volbar-label">CC</span>
          <div className="volbar-track">
            <div className="volbar-fill cc" style={{ width: pct(cc) }} />
          </div>
          <span className="volbar-val">{de(cc)} l</span>
        </div>
      </div>

      <p className={`verdict ${closure ? 'bad' : 'good'}`} role="status">
        {closure
          ? 'Closing Capacity ≥ FRC: Kleine Atemwege in abhängigen Lungenpartien verschließen schon während normaler Ausatmung. Folge: Shunt, Atelektasen, sinkender PaO₂.'
          : 'FRC liegt über der Closing Capacity: Die kleinen Atemwege bleiben während normaler Atmung offen.'}
      </p>

      <div className="controls">
        <Slider label="Alter" value={age} min={20} max={90} step={1} unit="Jahre" onChange={setAge} />
        <Slider label="BMI" value={bmi} min={18} max={50} step={1} unit="kg/m²" onChange={setBmi} />
        <div className="row">
          <label className="check">
            <input type="checkbox" checked={supine} onChange={(e) => setSupine(e.target.checked)} /> Rückenlage
          </label>
          <label className="check">
            <input type="checkbox" checked={anaesthesia} onChange={(e) => setAnaesthesia(e.target.checked)} /> Allgemeinanästhesie
          </label>
        </div>
      </div>
      <p className="muted small">
        Schematisches Modell für einen 175 cm großen Erwachsenen, nur zur Veranschaulichung der Richtung und Größenordnung. Die Closing
        Capacity steigt mit dem Alter und hängt nicht von der Lagerung ab; die FRC fällt in Rückenlage, in Narkose und mit steigendem BMI.
      </p>
    </Figure>
  )
}
