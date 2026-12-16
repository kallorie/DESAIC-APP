import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { de } from '../physio/lib/scale'
import { nlsDoses, plsDoses, weightFromAge } from './models/neugeborene'

/** Gewichtsbezogene Notfalldosen bei Neugeborenen und Kindern nach ERC 2025. */

export default function NeoDoses(props: FigureProps) {
  const [mode, setMode] = useState<'neo' | 'kind'>('kind')
  const [kg, setKg] = useState(3.5)
  const [age, setAge] = useState(4)
  const weight = mode === 'neo' ? kg : weightFromAge(age)
  const n = nlsDoses(kg)
  const p = plsDoses(weight)
  return (
    <Figure title="Notfalldosen nach Körpergewicht" interactive {...props}>
      <div className="chips row">
        <button type="button" className={`chip ${mode === 'neo' ? 'on' : ''}`} onClick={() => setMode('neo')}>
          Neugeborenes
        </button>
        <button type="button" className={`chip ${mode === 'kind' ? 'on' : ''}`} onClick={() => setMode('kind')}>
          Kind
        </button>
      </div>
      {mode === 'neo' ? (
        <div className="readout">
          <div>
            <span>Adrenalin i. v./i. o. (20 µg/kg)</span>
            <strong>{de(n.adrenalinIv)} µg</strong>
            <span>= {de(n.adrenalinIv / 100, 1)} ml 1:10 000</span>
          </div>
          <div>
            <span>Adrenalin endotracheal (100 µg/kg)</span>
            <strong>{de(n.adrenalinEt)} µg</strong>
          </div>
          <div>
            <span>Volumen (10 ml/kg)</span>
            <strong>{de(n.volumen)} ml</strong>
          </div>
          <div>
            <span>Glukose 10 % (2 ml/kg)</span>
            <strong>{de(n.glukose10, 1)} ml</strong>
          </div>
        </div>
      ) : (
        <div className="readout">
          <div>
            <span>Geschätztes Gewicht</span>
            <strong>{de(weight, 0)} kg</strong>
          </div>
          <div>
            <span>Adrenalin (10 µg/kg, max. 1 mg)</span>
            <strong>{de(p.adrenalin)} µg</strong>
          </div>
          <div>
            <span>Amiodaron (5 mg/kg, max. 300 mg)</span>
            <strong>{de(p.amiodaron)} mg</strong>
          </div>
          <div>
            <span>Defibrillation (4 J/kg)</span>
            <strong>{de(p.schock)} J</strong>
          </div>
          <div>
            <span>Flüssigkeitsbolus (10 ml/kg)</span>
            <strong>{de(p.bolus)} ml</strong>
          </div>
        </div>
      )}
      <div className="controls">
        {mode === 'neo' ? (
          <Slider label="Geburtsgewicht" min={0.5} max={5} step={0.1} value={kg} onChange={setKg} format={(v) => `${de(v, 1)} kg`} />
        ) : (
          <Slider label="Alter" min={1} max={10} step={1} value={age} onChange={setAge} format={(v) => `${v} Jahre`} />
        )}
        <p className="muted small">
          Gewicht beim Kind grob nach (Alter + 4) × 2 kg; in der Praxis besser mit längenbasiertem Maßband oder bekanntem Gewicht. Die
          Höchstdosen entsprechen der Erwachsenendosis. Lehrmodell, keine Dosierhilfe.
        </p>
      </div>
    </Figure>
  )
}
