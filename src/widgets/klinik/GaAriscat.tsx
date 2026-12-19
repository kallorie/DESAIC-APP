import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { ARISCAT_ITEMS, ariscat } from './models/narkosefuehrung'

/** ARISCAT-Score: Risiko postoperativer pulmonaler Komplikationen. */

const GROUPS: { id: 'niedrig' | 'mittel' | 'hoch'; label: string; range: string; risk: string }[] = [
  { id: 'niedrig', label: 'niedriges Risiko', range: 'unter 26 Punkte', risk: '1,6 %' },
  { id: 'mittel', label: 'mittleres Risiko', range: '26 bis 44 Punkte', risk: '13,3 %' },
  { id: 'hoch', label: 'hohes Risiko', range: '45 Punkte und mehr', risk: '42,1 %' },
]

/** Einander ausschließende Antwortpaare. */
const EXCLUSIVE = [
  ['alter51', 'alter80'],
  ['spo2_91', 'spo2_90'],
  ['dauer2', 'dauer3'],
]

export default function GaAriscat(props: FigureProps) {
  const [selected, setSelected] = useState<string[]>(['alter51', 'dauer2'])
  const r = ariscat(selected)

  function toggle(id: string) {
    setSelected((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id)
      const pair = EXCLUSIVE.find((p) => p.includes(id))
      const cleaned = pair ? prev.filter((x) => !pair.includes(x)) : prev
      return [...cleaned, id]
    })
  }

  return (
    <Figure title="Risiko postoperativer pulmonaler Komplikationen (ARISCAT)" interactive {...props}>
      <div className="controls">
        <div className="chips row">
          {ARISCAT_ITEMS.map((i) => (
            <button key={i.id} type="button" className={`chip ${selected.includes(i.id) ? 'on' : ''}`} onClick={() => toggle(i.id)}>
              {i.label} ({i.points})
            </button>
          ))}
        </div>
      </div>
      <div className="readout">
        <div>
          <span>Punktsumme</span>
          <strong>{r.score}</strong>
        </div>
        <div>
          <span>Risikoklasse</span>
          <strong>{r.group}</strong>
        </div>
        <div>
          <span>pulmonale Komplikationen</span>
          <strong>{r.risk.toString().replace('.', ',')} %</strong>
        </div>
      </div>
      <ul className="muted small">
        {GROUPS.map((g) => (
          <li key={g.id}>
            <strong>{g.label}</strong> ({g.range}): {g.risk}
          </li>
        ))}
      </ul>
      <p className="muted small">
        Gezählt werden pulmonale Komplikationen bis zum siebten postoperativen Tag: Atemwegsinfekt, respiratorische Insuffizienz,
        Pleuraerguss, Atelektase, Pneumothorax, Bronchospasmus und Aspirationspneumonitis. Alter, Sauerstoffsättigung und Eingriffsdauer
        gehen jeweils nur in einer Stufe ein.
      </p>
    </Figure>
  )
}
