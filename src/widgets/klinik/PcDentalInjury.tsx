import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { DENTAL_RISK_FACTORS, DENTAL_STEPS, dentalRisk } from './models/komplikationen'

/**
 * Zahnschaden bei der Atemwegssicherung: Risikofaktoren aus Gebiss, Atemweg
 * und Vorgehen, dazu das Vorgehen nach einem Schaden.
 */

const GROUPS: { id: 'gebiss' | 'atemweg' | 'vorgehen'; label: string }[] = [
  { id: 'gebiss', label: 'Gebiss' },
  { id: 'atemweg', label: 'Atemweg' },
  { id: 'vorgehen', label: 'Vorgehen' },
]

export default function PcDentalInjury(props: FigureProps) {
  const [on, setOn] = useState<string[]>(['krone', 'mallampati'])
  const r = dentalRisk(on)
  const colour = r.band === 'hoch' ? 'var(--bad)' : r.band === 'erhöht' ? 'var(--fig-cond)' : 'var(--brand)'

  return (
    <Figure title="Zahnschäden: Risiko und Vorgehen" interactive {...props}>
      <div className="controls">
        {GROUPS.map((g) => (
          <div key={g.id}>
            <p className="fig-note">{g.label}</p>
            <div className="chips row">
              {DENTAL_RISK_FACTORS.filter((f) => f.group === g.id).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  className={`chip ${on.includes(f.id) ? 'on' : ''}`}
                  onClick={() => setOn(on.includes(f.id) ? on.filter((x) => x !== f.id) : [...on, f.id])}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <svg viewBox="0 0 720 230" className="chart" role="img" aria-label={`Zahnschadenrisiko ${r.band} mit ${r.points} Punkten`}>
        <text x={16} y={26} className="fig-value" style={{ fontSize: 20, fill: colour }}>
          {r.band === 'hoch' ? 'hohes' : r.band === 'erhöht' ? 'erhöhtes' : 'niedriges'} Risiko
        </text>
        <text x={16} y={48} className="fig-note">
          {r.points} Punkte aus {on.length} Faktoren
        </text>
        <rect x={16} y={60} width={688} height={44} rx={8} fill={colour} opacity={0.12} />
        <text x={28} y={88} className="fig-note">
          {r.advice}
        </text>
        <text x={16} y={132} className="fig-label">
          Nach einem Zahnschaden
        </text>
        {DENTAL_STEPS.map((s, i) => (
          <g key={s.t} transform={`translate(${16 + i * 140} 146)`}>
            <rect width={128} height={30} rx={6} fill="var(--fig-ven)" opacity={0.14} />
            <text x={10} y={20} className="fig-note">
              {i + 1}. {s.t.length > 22 ? `${s.t.slice(0, 21)}…` : s.t}
            </text>
          </g>
        ))}
      </svg>

      <div className="controls">
        <ul className="muted small">
          {DENTAL_STEPS.map((s) => (
            <li key={s.t}>
              <strong>{s.t}:</strong> {s.d}
            </li>
          ))}
        </ul>
      </div>
    </Figure>
  )
}
