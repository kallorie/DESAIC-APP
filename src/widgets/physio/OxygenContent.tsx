import Figure, { type FigureProps } from '../../components/Figure'
import { useState } from 'react'
import Slider from '../Slider'
import { oxygenContent, oxygenDelivery } from './models/physiology'

const de = (v: number, d = 1) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

/** O2 content and delivery: shows how little the dissolved fraction contributes. */
export default function OxygenContent(props: FigureProps) {
  const [hb, setHb] = useState(15)
  const [sao2, setSao2] = useState(0.98)
  const [pao2, setPao2] = useState(13.3)
  const [co, setCo] = useState(5)

  const c = oxygenContent({ hb, sao2, pao2 })
  const do2 = oxygenDelivery(co, c.total)
  const boundPct = (c.bound / c.total) * 100

  return (
    <Figure title="Sauerstoffgehalt und Sauerstoffangebot" interactive {...props}>
      <div className="controls">
        <Slider label="Hämoglobin" value={hb} min={4} max={20} step={0.1} unit="g/dl" format={(v) => de(v)} onChange={setHb} />
        <Slider label="SaO₂" value={sao2} min={0.5} max={1} step={0.01} unit="%" format={(v) => de(v * 100, 0)} onChange={setSao2} />
        <Slider label="PaO₂" value={pao2} min={4} max={80} step={0.1} unit="kPa" format={(v) => de(v)} onChange={setPao2} />
        <Slider label="Herzzeitvolumen" value={co} min={2} max={12} step={0.1} unit="l/min" format={(v) => de(v)} onChange={setCo} />
      </div>
      <div className="stackbar" aria-hidden>
        <div className="sb-bound" style={{ width: `${boundPct}%` }}>an Hb gebunden</div>
        <div className="sb-diss" style={{ width: `${100 - boundPct}%` }} />
      </div>
      <div className="readout">
        <div>
          <span className="muted small">CaO₂</span>
          <strong>{de(c.total)} ml/dl</strong>
          <span className="muted small">gebunden {de(c.bound)} · gelöst {de(c.dissolved, 2)}</span>
        </div>
        <div>
          <span className="muted small">DO₂</span>
          <strong>{de(do2, 0)} ml/min</strong>
          <span className="muted small">normal ca. 1000 ml/min</span>
        </div>
      </div>
      <p className="muted small">CaO₂ = 1,34 · Hb · SaO₂ + 0,0225 · PaO₂ (kPa); DO₂ = HZV · CaO₂ · 10.</p>
    </Figure>
  )
}
