import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { apgar, type ApgarInput } from './models/neugeborene'

/** Apgar-Score: fünf Kriterien mit je 0 bis 2 Punkten, erhoben nach 1, 5 und 10 Minuten. */

const ITEMS: { key: keyof ApgarInput; letter: string; label: string; opts: [string, string, string] }[] = [
  { key: 'aussehen', letter: 'A', label: 'Aussehen (Hautfarbe)', opts: ['blass oder zyanotisch', 'Stamm rosig, Akren blau', 'vollständig rosig'] },
  { key: 'puls', letter: 'P', label: 'Puls (Herzfrequenz)', opts: ['keine', 'unter 100/min', 'ab 100/min'] },
  { key: 'reflexe', letter: 'G', label: 'Grimassieren (Reflexe)', opts: ['keine Reaktion', 'Grimassieren', 'Husten, Niesen, Schreien'] },
  { key: 'tonus', letter: 'A', label: 'Aktivität (Muskeltonus)', opts: ['schlaff', 'geringe Beugung', 'aktive Bewegung'] },
  { key: 'atmung', letter: 'R', label: 'Respiration', opts: ['keine', 'unregelmäßig, Schnappatmung', 'regelmäßig, kräftig schreiend'] },
]

export default function NeoApgar(props: FigureProps) {
  const [v, setV] = useState<ApgarInput>({ aussehen: 1, puls: 2, reflexe: 1, tonus: 1, atmung: 1 })
  const r = apgar(v)
  return (
    <Figure title="Apgar-Score" interactive {...props}>
      <div className="controls">
        {ITEMS.map((it) => (
          <div key={it.key} className="row" style={{ alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
            <strong style={{ minWidth: 190 }}>
              {it.letter} · {it.label}
            </strong>
            <div className="chips">
              {it.opts.map((o, i) => (
                <button key={o} type="button" className={`chip ${v[it.key] === i ? 'on' : ''}`} onClick={() => setV({ ...v, [it.key]: i as 0 | 1 | 2 })}>
                  {i}: {o}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="readout">
        <div>
          <span>Summe</span>
          <strong>{r.total} / 10</strong>
        </div>
        <div>
          <span>Einordnung</span>
          <strong>{r.label}</strong>
        </div>
      </div>
      <p className="muted small">
        Der Apgar-Score beschreibt die Anpassung, er steuert die Reanimation nicht: Ob Maßnahmen nötig sind, entscheiden Atmung, Herzfrequenz und
        Tonus in den ersten 30 Sekunden, lange bevor der Ein-Minuten-Wert feststeht.
      </p>
    </Figure>
  )
}
