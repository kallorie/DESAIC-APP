import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { CANDIDA_SCORE_ITEMS, candidaScore } from './models/sepsis'

/** Candida-Score nach León: Wann lohnt eine antimykotische Therapie? */

export default function SepsisCandida(props: FigureProps) {
  const [selected, setSelected] = useState<string[]>(['kolonisation', 'op'])
  const r = candidaScore(selected)

  function toggle(id: string) {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  return (
    <Figure title="Candida-Score: Wahrscheinlichkeit einer invasiven Candidainfektion" interactive {...props}>
      <div className="controls">
        <div className="chips row">
          {CANDIDA_SCORE_ITEMS.map((i) => (
            <button key={i.id} type="button" className={`chip ${selected.includes(i.id) ? 'on' : ''}`} onClick={() => toggle(i.id)}>
              {i.label} ({i.points})
            </button>
          ))}
        </div>
      </div>
      <div className="readout">
        <div>
          <span>Punktsumme</span>
          <strong>{r.score} / 5</strong>
        </div>
        <div>
          <span>invasive Infektion</span>
          <strong>etwa {r.probability.toString().replace('.', ',')} %</strong>
        </div>
        <div>
          <span>Antimykotikum</span>
          <strong>{r.treat ? 'erwägen' : 'nicht indiziert'}</strong>
        </div>
      </div>
      <p className="muted small">
        Der Score unterscheidet die bloße Kolonisation von der invasiven Infektion. Er ersetzt keine Blutkultur, sondern beantwortet die
        Frage, ob bei anhaltendem Fieber ohne Erregernachweis eine empirische antimykotische Therapie begonnen wird. Eine Kolonisation
        allein ist kein Grund zur Behandlung.
      </p>
    </Figure>
  )
}
