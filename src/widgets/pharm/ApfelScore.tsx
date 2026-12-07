import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { apfelCount, apfelRisk, APFEL_FACTORS, type ApfelFactors } from './models/weitere'

/**
 * Der Apfel-Score schätzt das Risiko für postoperative Übelkeit und Erbrechen
 * (PONV) aus vier gleichwertigen Faktoren: weibliches Geschlecht, Nichtraucher,
 * PONV oder Reisekrankheit in der Anamnese und zu erwartende postoperative
 * Opioide. Jeder erfüllte Faktor hebt das Risiko auf etwa 10, 21, 39, 61 und
 * 79 %. Das Risiko steuert die Zahl der kombinierten Antiemetika.
 */

const W = 720
const H = 300

export default function ApfelScore(props: FigureProps) {
  const [f, setF] = useState<ApfelFactors>({ weiblich: true, nichtraucher: true, ponvAnamnese: false, postopOpioide: true })
  const count = apfelCount(f)
  const risk = apfelRisk(count)
  const color = count >= 3 ? 'var(--bad)' : count === 2 ? 'var(--fig-cond)' : 'var(--fig-ven)'
  const barMax = 460

  const toggle = (key: keyof ApfelFactors) => setF((prev) => ({ ...prev, [key]: !prev[key] }))

  return (
    <Figure title="Apfel-Score: PONV-Risiko" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Apfel-Score ${count}, Risiko ${risk} Prozent`}>
        <text x={24} y={40} className="fig-note" style={{ fontSize: 11 }}>
          erfüllte Risikofaktoren
        </text>
        <text x={24} y={92} className="fig-value" style={{ fill: color, fontSize: 48 }}>
          {count}
        </text>
        <text x={96} y={92} className="fig-note" style={{ fontSize: 16 }}>
          von 4
        </text>

        <text x={24} y={150} className="fig-note" style={{ fontSize: 11 }}>
          geschätztes PONV-Risiko
        </text>
        <rect x={24} y={162} width={barMax} height={26} rx={6} fill="var(--surface)" stroke="var(--fig-line)" strokeWidth={0.8} />
        <rect x={24} y={162} width={(risk / 100) * barMax} height={26} rx={6} fill={color} opacity={0.85} />
        <text x={24 + barMax + 14} y={182} className="fig-value" style={{ fill: color, fontSize: 20 }}>
          {risk} %
        </text>

        <text x={24} y={236} className="fig-note" style={{ fontSize: 10.5, fontStyle: 'italic' }}>
          {count >= 3
            ? 'Hochrisiko: mehrere Antiemetika kombinieren, TIVA erwägen, Opioide reduzieren.'
            : count === 2
              ? 'Mittleres Risiko: zwei Antiemetika mit unterschiedlichem Angriffspunkt.'
              : 'Niedriges Risiko: Basismaßnahmen, ggf. ein Antiemetikum.'}
        </text>
      </svg>

      <div className="controls">
        <div className="chips row">
          {APFEL_FACTORS.map((item) => (
            <button key={item.key} type="button" className={`chip ${f[item.key] ? 'on' : ''}`} aria-pressed={f[item.key]} onClick={() => toggle(item.key)}>
              {item.label}
            </button>
          ))}
        </div>
        <p className="muted small">
          Jeder Faktor wiegt gleich. Der Score bestimmt die Zahl der kombinierten Antiemetika; wirksam ist nur die
          Kombination verschiedener Rezeptorangriffspunkte, nicht die Verdopplung desselben.
        </p>
      </div>
    </Figure>
  )
}
