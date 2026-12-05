import Figure, { type FigureProps } from '../../components/Figure'
import { useState } from 'react'
import Slider from '../Slider'
import { alveolarPO2, MMHG_PER_KPA } from './models/physiology'

const de = (v: number, d = 1) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

const ALTITUDES = [
  { label: 'Meereshöhe', pb: 101.3 },
  { label: 'München (520 m)', pb: 95.3 },
  { label: 'Zugspitze (2962 m)', pb: 70.5 },
  { label: 'Mount Everest', pb: 33.7 },
]

/** Alveolar gas equation, A-a gradient and Horovitz index. */
export default function AlveolarGas(props: FigureProps) {
  const [fio2, setFio2] = useState(0.21)
  const [pb, setPb] = useState(101.3)
  const [paco2, setPaco2] = useState(5.3)
  const [rq, setRq] = useState(0.8)
  const [pao2, setPao2] = useState(12)

  const PAO2 = alveolarPO2({ fio2, pb, paco2, rq })
  const aa = PAO2 - pao2
  const horovitz = (pao2 * MMHG_PER_KPA) / fio2

  return (
    <Figure title="Alveoläre Gasgleichung" interactive {...props}>
      <div className="controls">
        <Slider label="FiO₂" value={fio2} min={0.1} max={1} step={0.01} format={(v) => de(v, 2)} onChange={setFio2} />
        <Slider label="Luftdruck PB" value={pb} min={30} max={105} step={0.1} unit="kPa" format={(v) => de(v)} onChange={setPb} />
        <div className="row chips">
          {ALTITUDES.map((a) => (
            <button key={a.label} className={`chip ${Math.abs(pb - a.pb) < 0.05 ? 'on' : ''}`} onClick={() => setPb(a.pb)}>
              {a.label}
            </button>
          ))}
        </div>
        <Slider label="PaCO₂" value={paco2} min={2.5} max={12} step={0.1} unit="kPa" format={(v) => `${de(v)} (${de(v * MMHG_PER_KPA, 0)} mmHg)`} onChange={setPaco2} />
        <Slider label="Respiratorischer Quotient" value={rq} min={0.7} max={1} step={0.01} format={(v) => de(v, 2)} onChange={setRq} />
        <Slider label="Gemessener PaO₂" value={pao2} min={3} max={80} step={0.1} unit="kPa" format={(v) => `${de(v)} (${de(v * MMHG_PER_KPA, 0)} mmHg)`} onChange={setPao2} />
      </div>
      <div className="readout">
        <div>
          <span className="muted small">PAO₂ (alveolär)</span>
          <strong>{de(PAO2)} kPa</strong>
          <span className="muted small">{de(PAO2 * MMHG_PER_KPA, 0)} mmHg</span>
        </div>
        <div>
          <span className="muted small">A-a-Gradient</span>
          <strong className={aa > 4 && fio2 <= 0.3 ? 'left' : ''}>{de(aa)} kPa</strong>
          <span className="muted small">{aa < 0 ? 'PaO₂ > PAO₂: Eingaben prüfen' : `${de(aa * MMHG_PER_KPA, 0)} mmHg`}</span>
        </div>
        <div>
          <span className="muted small">Horovitz PaO₂/FiO₂</span>
          <strong>{de(horovitz, 0)} mmHg</strong>
          <span className="muted small">{de(pao2 / fio2)} kPa</span>
        </div>
      </div>
      <p className="muted small">PAO₂ = FiO₂ · (PB − PH₂O) − PaCO₂ / RQ, mit PH₂O = 6,3 kPa bei 37 °C.</p>
    </Figure>
  )
}
