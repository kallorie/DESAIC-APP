import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { feNa, feUrea } from './models/renal'

/**
 * Prärenal oder intrarenal? Die fraktionellen Exkretionen von Natrium und
 * Harnstoff aus Urin- und Serumwerten.
 */

const de = (v: number, d = 1) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

export default function AkiDifferential(props: FigureProps) {
  const [urineNa, setUrineNa] = useState(15)
  const [serumNa, setSerumNa] = useState(140)
  const [urineCreat, setUrineCreat] = useState(6000)
  const [serumCreat, setSerumCreat] = useState(180)
  const [urineUrea, setUrineUrea] = useState(180)
  const [serumUrea, setSerumUrea] = useState(15)

  const na = feNa(urineNa, serumNa, urineCreat, serumCreat)
  const urea = feUrea(urineUrea, serumUrea, urineCreat, serumCreat)

  const deutung =
    na < 1
      ? 'prärenal: die Niere hält Natrium zurück, der Tubulus arbeitet'
      : na > 2
        ? 'intrarenal: der geschädigte Tubulus kann Natrium nicht mehr zurückhalten'
        : 'Graubereich: Verlauf und weitere Befunde heranziehen'
  const ureaDeutung = urea < 35 ? 'prärenal' : urea > 50 ? 'intrarenal' : 'Graubereich'

  const bar = (value: number, max: number, color: string) => (
    <div className="meter">
      <div className="meter-fill" style={{ width: `${Math.min(100, (value / max) * 100)}%`, background: color }} />
    </div>
  )

  return (
    <Figure title="Prärenal oder intrarenal" interactive {...props}>
      <div className="readout">
        <div>
          <span className="muted small">FENa</span>
          <strong className={na > 2 ? 'right' : ''}>{de(na, 2)} %</strong>
          {bar(na, 4, 'var(--fig-art)')}
          <span className="muted small">prärenal unter 1 % · intrarenal über 2 %</span>
        </div>
        <div>
          <span className="muted small">FEHarnstoff</span>
          <strong className={urea > 50 ? 'right' : ''}>{de(urea, 0)} %</strong>
          {bar(urea, 80, 'var(--fig-ven)')}
          <span className="muted small">prärenal unter 35 % · intrarenal über 50 %</span>
        </div>
      </div>
      <p className="muted small">
        FENa: {deutung}. FEHarnstoff: {ureaDeutung}. Unter Schleifendiuretika steigt die FENa unabhängig von der Ursache; dann ist die
        FEHarnstoff das verlässlichere Maß, weil Harnstoff überwiegend proximal rückresorbiert wird.
      </p>

      <div className="controls">
        <Slider label="Natrium im Urin" value={urineNa} min={1} max={120} step={1} unit="mmol/l" onChange={setUrineNa} format={(v) => de(v, 0)} />
        <Slider label="Natrium im Serum" value={serumNa} min={120} max={160} step={1} unit="mmol/l" onChange={setSerumNa} format={(v) => de(v, 0)} />
        <Slider label="Kreatinin im Urin" value={urineCreat} min={500} max={15000} step={100} unit="µmol/l" onChange={setUrineCreat} format={(v) => de(v, 0)} />
        <Slider label="Kreatinin im Serum" value={serumCreat} min={60} max={600} step={5} unit="µmol/l" onChange={setSerumCreat} format={(v) => de(v, 0)} />
        <Slider label="Harnstoff im Urin" value={urineUrea} min={50} max={600} step={10} unit="mmol/l" onChange={setUrineUrea} format={(v) => de(v, 0)} />
        <Slider label="Harnstoff im Serum" value={serumUrea} min={3} max={40} step={0.5} unit="mmol/l" onChange={setSerumUrea} />
      </div>
    </Figure>
  )
}
