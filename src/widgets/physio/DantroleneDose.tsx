import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { dantroleneDose, type DantroleneForm } from './models/thermoreg'

/** Dantrolenbedarf bei maligner Hyperthermie nach Gewicht und Zubereitung. */

const fmt = (v: number, d = 0) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

export default function DantroleneDose(props: FigureProps) {
  const [weight, setWeight] = useState(80)
  const [mgPerKg, setMgPerKg] = useState(2.5)
  const [form, setForm] = useState<DantroleneForm>('klassisch')
  const d = dantroleneDose(weight, mgPerKg, form)
  const max = dantroleneDose(weight, 10, form)
  return (
    <Figure title="Dantrolen: Dosis, Flaschen und Lösungsvolumen" interactive {...props}>
      <div className="chips row">
        <button type="button" className={`chip ${form === 'klassisch' ? 'on' : ''}`} onClick={() => setForm('klassisch')}>
          klassisch, 20 mg in 60 ml
        </button>
        <button type="button" className={`chip ${form === 'nanokristallin' ? 'on' : ''}`} onClick={() => setForm('nanokristallin')}>
          nanokristallin, 250 mg in 5 ml
        </button>
      </div>
      <svg viewBox="0 0 720 190" className="chart" role="img" aria-label={`${fmt(d.mg)} mg Dantrolen aus ${d.vials} Flaschen`}>
        <text x={20} y={30} className="fig-label">
          Einzeldosis {fmt(mgPerKg, 1)} mg/kg bei {weight} kg
        </text>
        <text x={20} y={62} className="fig-value" style={{ fontSize: 20 }}>
          {fmt(d.mg)} mg · {d.vials} Flaschen · {fmt(d.solventMl)} ml Aqua
        </text>
        <text x={20} y={96} className="fig-label">
          Kumulativ bis 10 mg/kg
        </text>
        <text x={20} y={126} className="fig-value" style={{ fontSize: 17, fill: 'var(--bad)' }}>
          {fmt(max.mg)} mg · {max.vials} Flaschen · {fmt(max.solventMl)} ml Aqua
        </text>
        <text x={20} y={160} className="fig-note">
          {form === 'klassisch'
            ? 'Jede Flasche wird einzeln mit 60 ml Aqua aufgelöst; das dauert und bindet Personal.'
            : 'Die nanokristalline Zubereitung löst sich in 5 ml Aqua und spart Zeit und Volumen.'}
        </text>
        <text x={20} y={182} className="fig-note">
          Kein Aqua mit Elektrolyten verwenden; die Lösung ist stark alkalisch und gewebstoxisch bei Paravasat.
        </text>
      </svg>
      <div className="controls">
        <Slider label="Körpergewicht" min={10} max={140} step={5} value={weight} onChange={setWeight} format={(v) => `${v} kg`} />
        <Slider label="Einzeldosis" min={1} max={5} step={0.5} value={mgPerKg} onChange={setMgPerKg} format={(v) => `${fmt(v, 1)} mg/kg`} />
        <p className="muted small">
          Die Initialdosis beträgt 2,5 mg/kg und wird alle fünf bis zehn Minuten wiederholt, bis der Hypermetabolismus sistiert; üblich sind
          bis 10 mg/kg, in Einzelfällen mehr. Bei einem Erwachsenen von 80 kg sind damit schnell mehr als dreißig Flaschen der klassischen
          Zubereitung nötig, die alle einzeln aufgelöst werden müssen. Das Auflösen bindet deshalb mehrere Helfer.
        </p>
      </div>
    </Figure>
  )
}
