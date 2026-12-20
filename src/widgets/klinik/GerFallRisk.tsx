import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { FALL_FACTORS, fallRisk } from './models/ger'

/** Sturzrisiko im Krankenhaus: Welche Faktoren lassen sich noch heute ändern? */

const GROUPS: { id: 'person' | 'medikament' | 'umgebung'; head: string }[] = [
  { id: 'person', head: 'Patient' },
  { id: 'medikament', head: 'Medikamente' },
  { id: 'umgebung', head: 'Situation auf Station' },
]

export default function GerFallRisk(props: FigureProps) {
  const [selected, setSelected] = useState<string[]>(['sturz_anamnese', 'benzo', 'polypharmazie'])
  const r = fallRisk(selected)

  function toggle(id: string) {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  return (
    <Figure title="Sturzrisiko und was sich davon ändern lässt" interactive {...props}>
      <div className="controls">
        {GROUPS.map((g) => (
          <div key={g.id}>
            <strong>{g.head}</strong>
            <div className="chips row">
              {FALL_FACTORS.filter((f) => f.group === g.id).map((f) => (
                <button key={f.id} type="button" className={`chip ${selected.includes(f.id) ? 'on' : ''}`} onClick={() => toggle(f.id)}>
                  {f.label} ({f.weight})
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="readout">
        <div>
          <span>Punkte</span>
          <strong>
            {r.score} / {r.max}
          </strong>
        </div>
        <div>
          <span>Risiko</span>
          <strong>{r.group}</strong>
        </div>
        <div>
          <span>davon Medikamente</span>
          <strong>{Math.round(r.drugShare * 100)} %</strong>
        </div>
      </div>
      <p className="muted small">
        Die Gewichte ordnen die Faktoren nach ihrer Bedeutung und bilden keinen validierten Score. Der Anteil der Medikamente ist die
        eigentliche Botschaft: Er ist derjenige Teil des Risikos, der sich noch am Tag der Visite senken lässt, während Sarkopenie und
        Gangstörung Monate brauchen.
      </p>
    </Figure>
  )
}
