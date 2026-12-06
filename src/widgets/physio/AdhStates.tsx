import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { ADH_STATES } from './models/endokrin'

/**
 * SIADH und Diabetes insipidus sind die Spiegelbilder der ADH-Störung. Zu viel
 * ADH hält Wasser zurück und verdünnt das Natrium; zu wenig ADH schwemmt Wasser
 * aus und konzentriert es. Die Auswahl zeigt das jeweilige Muster.
 */

const W = 700
const H = 300
const ROWS = [
  { key: 'adh' as const, label: 'ADH' },
  { key: 'natrium' as const, label: 'Serum-Natrium' },
  { key: 'volumen' as const, label: 'Volumen / Urin' },
  { key: 'urinosmol' as const, label: 'Urinosmolalität' },
  { key: 'therapie' as const, label: 'Therapie' },
]

export default function AdhStates(props: FigureProps) {
  const [sel, setSel] = useState(0)
  const active = ADH_STATES[sel]

  return (
    <Figure title="ADH-Störungen: SIADH und Diabetes insipidus" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Vergleich von SIADH und Diabetes insipidus">
        <text x={16} y={24} className="fig-label">
          Zu viel oder zu wenig ADH
        </text>

        {ADH_STATES.map((s, c) => (
          <text
            key={s.id}
            x={300 + c * 240}
            y={52}
            textAnchor="middle"
            className="fig-value"
            style={{ fill: c === sel ? 'var(--brand)' : undefined, cursor: 'pointer' }}
            onClick={() => setSel(c)}
          >
            {s.name}
          </text>
        ))}

        {ROWS.map((r, i) => {
          const y = 84 + i * 40
          return (
            <g key={r.key}>
              <rect x={16} y={y - 20} width={W - 32} height={36} rx={5} fill="transparent" stroke="var(--fig-line)" strokeWidth={0.4} />
              <text x={24} y={y + 4} className="fig-note">
                {r.label}
              </text>
              {ADH_STATES.map((s, c) => (
                <text key={s.id} x={300 + c * 240} y={y + 4} textAnchor="middle" className="fig-value" style={{ fill: c === sel ? 'var(--brand)' : undefined, fontSize: 13 }}>
                  {s[r.key]}
                </text>
              ))}
            </g>
          )
        })}

        <text x={16} y={H - 8} className="fig-note">
          Merksatz: SIADH macht Wasserüberschuss mit Hyponatriämie, Diabetes insipidus Wasserverlust mit Hypernatriämie.
        </text>
      </svg>

      <div className="controls">
        <div className="segmented">
          {ADH_STATES.map((s, c) => (
            <button key={s.id} type="button" className={c === sel ? 'is-active' : ''} onClick={() => setSel(c)}>
              {s.name}
            </button>
          ))}
        </div>
        <p className="fig-note">
          {active.name}: ADH {active.adh}, Natrium {active.natrium}, Urin {active.urinosmol}. Therapie: {active.therapie}.
        </p>
      </div>
    </Figure>
  )
}
