import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { padss, type PadssInput } from './models/narkosefuehrung'

/** Entlassung nach ambulanter Anästhesie nach dem PADSS. */

const ITEMS: { key: keyof PadssInput; label: string; opts: [string, string, string] }[] = [
  { key: 'vital', label: 'Vitalparameter', opts: ['über 40 % vom Ausgangswert', '20–40 % abweichend', 'innerhalb 20 %'] },
  { key: 'gang', label: 'Gehfähigkeit', opts: ['nicht gehfähig, Schwindel', 'mit Hilfe', 'sicher, ohne Schwindel'] },
  { key: 'ponv', label: 'Übelkeit, Erbrechen', opts: ['schwer, anhaltend', 'mäßig, behandelt', 'keine oder minimal'] },
  { key: 'schmerz', label: 'Schmerz', opts: ['nicht beherrscht', 'grenzwertig', 'mit oralen Analgetika akzeptabel'] },
  { key: 'blutung', label: 'Wundblutung', opts: ['stark', 'mäßig', 'minimal, kein Verbandwechsel nötig'] },
]

export default function GaPadss(props: FigureProps) {
  const [v, setV] = useState<PadssInput>({ vital: 2, gang: 1, ponv: 2, schmerz: 2, blutung: 2 })
  const r = padss(v)
  return (
    <Figure title="Entlassungskriterien nach ambulanter Anästhesie (PADSS)" interactive {...props}>
      <div className="controls">
        {ITEMS.map((it) => (
          <div key={it.key} className="row" style={{ alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
            <strong style={{ minWidth: 150 }}>{it.label}</strong>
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
          <span>Entlassung</span>
          <strong>{r.ready ? 'möglich' : 'noch nicht'}</strong>
        </div>
      </div>
      <p className="muted small">
        Ab 9 Punkten und ohne ein Kriterium mit 0 Punkten gilt der Patient als entlassungsfähig, vorausgesetzt eine erwachsene Begleitperson
        holt ihn ab und bleibt in der ersten Nacht erreichbar. Spontanes Wasserlassen und Trinken sind keine allgemeinen Voraussetzungen mehr,
        nach rückenmarknaher Anästhesie oder Eingriffen im Becken aber zu prüfen.
      </p>
    </Figure>
  )
}
