import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { CARDIOMYOPATHIES, type HaemoTarget, MYOCARDITIS_FLAGS } from './models/innere'

const W = 720
const ROW = 34
const COL = 150

const TARGETS: { key: 'preload' | 'afterload' | 'rate'; label: string }[] = [
  { key: 'preload', label: 'Vorlast' },
  { key: 'afterload', label: 'Nachlast' },
  { key: 'rate', label: 'Herzfrequenz' },
]

const TONE: Record<HaemoTarget, string> = {
  niedrig: 'var(--fig-ven)',
  normal: 'var(--fig-tissue)',
  hoch: 'var(--fig-art)',
}

/** Die Kardiomyopathien mit ihren hämodynamischen Zielen. */
export default function InCardiomyopathy(props: FigureProps) {
  const [id, setId] = useState('hcm')
  const cm = CARDIOMYOPATHIES.find((c) => c.id === id) ?? CARDIOMYOPATHIES[0]
  const H = 70 + CARDIOMYOPATHIES.length * ROW

  return (
    <Figure title="Kardiomyopathien und ihre hämodynamischen Ziele" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`${cm.label}: Vorlast ${cm.preload}, Nachlast ${cm.afterload}, Frequenz ${cm.rate}`}>
        {TARGETS.map((t, j) => (
          <text key={t.key} x={300 + j * COL + COL / 2} y={24} textAnchor="middle" className="fig-label" style={{ fontSize: 12 }}>
            {t.label}
          </text>
        ))}
        {CARDIOMYOPATHIES.map((c, i) => {
          const y = 34 + i * ROW
          const active = c.id === cm.id
          return (
            <g key={c.id}>
              <rect
                x={10}
                y={y}
                width={W - 20}
                height={ROW - 5}
                rx={5}
                fill={active ? 'var(--brand)' : 'var(--fig-ven)'}
                opacity={active ? 0.16 : 0.07}
              />
              <text x={22} y={y + 19} className={active ? 'fig-value' : 'fig-label'} style={{ fontSize: 12.5 }}>
                {c.label}
              </text>
              {TARGETS.map((t, j) => {
                const v = c[t.key]
                return (
                  <g key={t.key} transform={`translate(${300 + j * COL} ${y + 5})`}>
                    <rect width={COL - 16} height={ROW - 15} rx={4} fill={TONE[v]} opacity={active ? 0.3 : 0.14} />
                    <text x={(COL - 16) / 2} y={14} textAnchor="middle" className="fig-value" style={{ fontSize: 12 }}>
                      {v}
                    </text>
                  </g>
                )
              })}
            </g>
          )
        })}
        <text x={16} y={H - 14} className="fig-note">
          niedrig, normal, hoch meinen das angestrebte Niveau, nicht einen gemessenen Wert.
        </text>
      </svg>

      <div className="controls">
        <div className="chips row">
          {CARDIOMYOPATHIES.map((c) => (
            <button key={c.id} type="button" className={`chip ${c.id === cm.id ? 'on' : ''}`} onClick={() => setId(c.id)}>
              {c.label}
            </button>
          ))}
        </div>
        <div className="readout">
          <div>
            <span>Kennzeichen</span>
            <strong>{cm.hallmark}</strong>
          </div>
          <div>
            <span>Rhythmus</span>
            <strong>{cm.rhythm}</strong>
          </div>
        </div>
        <p className="fig-note">Falle: {cm.pitfall}</p>
        <p className="fig-note">Verdacht auf eine akute Myokarditis besteht bei:</p>
        <ul className="muted small">
          {MYOCARDITIS_FLAGS.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </div>
    </Figure>
  )
}
