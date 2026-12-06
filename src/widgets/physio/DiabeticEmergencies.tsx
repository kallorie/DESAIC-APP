import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { DIABETIC_EMERGENCIES } from './models/endokrin'

/**
 * Ketoazidose und hyperosmolares Syndrom sind die beiden hyperglykämischen
 * Notfälle. Sie trennen sich an Ketonkörpern, pH und Osmolalität. Die Auswahl
 * hebt eine Form hervor und zeigt ihr Muster.
 */

const W = 700
const H = 300
const ROWS = [
  { key: 'typ' as const, label: 'Diabetestyp' },
  { key: 'glukose' as const, label: 'Glukose' },
  { key: 'ketone' as const, label: 'Ketonkörper' },
  { key: 'ph' as const, label: 'pH' },
  { key: 'osmol' as const, label: 'Osmolalität' },
]

export default function DiabeticEmergencies(props: FigureProps) {
  const [sel, setSel] = useState(0)
  const active = DIABETIC_EMERGENCIES[sel]

  return (
    <Figure title="Diabetische Notfälle: DKA und HHS" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Vergleich von Ketoazidose und hyperosmolarem Syndrom">
        <text x={16} y={24} className="fig-label">
          Drei Befunde trennen die Notfälle
        </text>

        {DIABETIC_EMERGENCIES.map((e, c) => (
          <text
            key={e.id}
            x={250 + c * 215}
            y={52}
            textAnchor="middle"
            className="fig-value"
            style={{ fill: c === sel ? 'var(--brand)' : undefined, cursor: 'pointer' }}
            onClick={() => setSel(c)}
          >
            {e.name}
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
              {DIABETIC_EMERGENCIES.map((e, c) => (
                <text key={e.id} x={250 + c * 215} y={y + 4} textAnchor="middle" className="fig-value" style={{ fill: c === sel ? 'var(--brand)' : undefined, fontSize: 13 }}>
                  {e[r.key]}
                </text>
              ))}
            </g>
          )
        })}

        <text x={16} y={H - 8} className="fig-note">
          Beide erfordern Flüssigkeit, Insulin und Kaliumsubstitution; beim HHS steht der enorme Flüssigkeitsmangel im
          Vordergrund.
        </text>
      </svg>

      <div className="controls">
        <div className="segmented">
          {DIABETIC_EMERGENCIES.map((e, c) => (
            <button key={e.id} type="button" className={c === sel ? 'is-active' : ''} onClick={() => setSel(c)}>
              {e.name}
            </button>
          ))}
        </div>
        <p className="fig-note">
          {active.name}: {active.typ}, Glukose {active.glukose}, Ketonkörper {active.ketone}, pH {active.ph}.
        </p>
      </div>
    </Figure>
  )
}
