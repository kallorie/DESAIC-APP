import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { SOFA_ORGANS, sofaTotal } from './models/sepsis'

/**
 * Der SOFA-Score bewertet sechs Organsysteme mit je 0 bis 4 Punkten. Bei
 * Infektion definiert ein akuter Anstieg um mindestens 2 Punkte gegenüber dem
 * Ausgangswert die Sepsis; ohne bekannte Vorerkrankung wird 0 angenommen.
 */

export default function SepsisSofa(props: FigureProps) {
  const [pts, setPts] = useState<number[]>([2, 0, 0, 1, 0, 0])
  const total = sofaTotal(pts)
  const set = (i: number, v: number) => setPts((p) => p.map((x, j) => (j === i ? v : x)))
  return (
    <Figure title="SOFA-Score" interactive {...props}>
      <div className="sofa-grid" style={{ display: 'grid', gap: '0.6rem' }}>
        {SOFA_ORGANS.map((o, i) => (
          <div key={o.id}>
            <div className="small" style={{ marginBottom: '0.25rem' }}>
              <strong>{o.name}</strong>
            </div>
            <div className="chips row" role="group" aria-label={o.name}>
              {o.levels.map((l, v) => (
                <button
                  key={v}
                  type="button"
                  className={`chip ${pts[i] === v ? 'on' : ''}`}
                  onClick={() => set(i, v)}
                  aria-pressed={pts[i] === v}
                >
                  {v}: {l}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="controls">
        <p style={{ fontSize: '1.15rem', margin: '0.6rem 0 0.2rem' }}>
          SOFA gesamt: <strong style={{ color: total >= 2 ? 'var(--bad)' : 'var(--brand)' }}>{total}</strong> von 24
        </p>
        <p className="muted small">
          {total >= 2
            ? 'Bei Infektion und Ausgangswert 0 erfüllt ein Anstieg um mindestens 2 Punkte die Sepsis-3-Definition.'
            : 'Ein Anstieg um weniger als 2 Punkte erfüllt die Definition der Sepsis nicht.'}{' '}
          Bilirubin und Kreatinin in mg/dl; Katecholamindosen über mindestens 1 h; Dopamin ist hier nicht aufgeführt.
        </p>
      </div>
    </Figure>
  )
}
