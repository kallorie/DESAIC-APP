import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { de } from './lib/pkScale'
import { protamineDose } from './models/gerinnung'

/**
 * Protamin antagonisiert unfraktioniertes Heparin im festen Verhältnis: etwa
 * 1 mg Protamin je 100 IE des noch wirksamen Heparins. Der Schieber berechnet
 * die Dosis; eine Einzelgabe von 50 mg wird selten überschritten, da Protamin im
 * Überschuss selbst gerinnungshemmend wirkt und Hypotonie sowie anaphylaktoide
 * Reaktionen auslösen kann.
 */

const W = 720
const H = 240

export default function ProtamineCalculator(props: FigureProps) {
  const [heparin, setHeparin] = useState(3000)
  const dose = protamineDose(heparin)
  const capped = heparin / 100 > 50

  return (
    <Figure title="Protamindosis zur Heparinantagonisierung" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Protamindosis ${de(dose, 0)} mg für ${de(heparin, 0)} IE Heparin`}>
        <rect x={40} y={70} width={240} height={90} rx={12} fill="var(--surface)" stroke="var(--fig-cond)" strokeWidth={1.4} />
        <text x={160} y={100} textAnchor="middle" className="fig-note" style={{ fontSize: 11 }}>
          wirksames Heparin
        </text>
        <text x={160} y={132} textAnchor="middle" className="fig-value" style={{ fill: 'var(--text)', fontSize: 20 }}>
          {de(heparin, 0)} IE
        </text>

        <text x={320} y={120} textAnchor="middle" className="fig-value" style={{ fill: 'var(--muted)', fontSize: 24 }}>
          →
        </text>
        <text x={320} y={146} textAnchor="middle" className="fig-note" style={{ fontSize: 9.5 }}>
          1 mg / 100 IE
        </text>

        <rect x={360} y={70} width={240} height={90} rx={12} fill="var(--brand-soft)" stroke="var(--brand)" strokeWidth={1.6} />
        <text x={480} y={100} textAnchor="middle" className="fig-note" style={{ fontSize: 11 }}>
          Protamin
        </text>
        <text x={480} y={134} textAnchor="middle" className="fig-value" style={{ fill: 'var(--brand)', fontSize: 24 }}>
          {de(dose, 0)} mg
        </text>

        <text x={40} y={196} className="fig-note" style={{ fontSize: 10.5, fontStyle: 'italic' }}>
          {capped ? 'Einzeldosis auf 50 mg begrenzt — Überschuss wirkt selbst gerinnungshemmend.' : 'Langsam injizieren: rasche Gabe löst Hypotonie und Bradykardie aus.'}
        </text>
      </svg>

      <div className="controls">
        <Slider label="wirksames Heparin" value={heparin} min={0} max={8000} step={250} unit="IE" format={(v) => de(v, 0)} onChange={setHeparin} />
        <p className="fig-note">
          Maßgeblich ist das noch wirksame Heparin, nicht die insgesamt gegebene Menge: Da Heparin eine
          Halbwertszeit von etwa 60 bis 90 Minuten hat, sinkt der Protaminbedarf mit dem zeitlichen Abstand zur
          letzten Gabe. Protamin neutralisiert NMH nur partiell und Fondaparinux gar nicht.
        </p>
      </div>
    </Figure>
  )
}
