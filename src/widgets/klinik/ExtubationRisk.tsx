import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { EXTUBATION_RISKS, extubationIsAtRisk } from './models/airway'

/**
 * Die Extubation ist der Teil des Atemwegsmanagements, der am häufigsten
 * unterschätzt wird. Ein einziger Risikopunkt verschiebt das Vorgehen vom
 * Regelweg auf den Weg für den gefährdeten Atemweg.
 */

const W = 700
const H = 282
const COL = { low: 70, risk: 400 }

const LOW_STEPS = ['Relaxierung vollständig aufgehoben (TOF-Quotient über 0,9)', 'vorhersehbare Extubation am wachen oder tief schlafenden Patienten', 'Sauerstoff vorlegen, Absaugung bereit', 'Beobachtung im Aufwachraum']

const RISK_STEPS = [
  'Extubation verschieben, bis Bedingungen stimmen',
  'Leckagetest, Sicht auf den Atemweg, Rücksprache mit dem Operateur',
  'Remifentanil-Technik oder Wechsel auf die Larynxmaske',
  'Extubation über einen Umintubationskatheter',
  'Ort und Zeitpunkt wählen: Saal statt Aufwachraum, erfahrenes Team',
]

export default function ExtubationRisk(props: FigureProps) {
  const [picked, setPicked] = useState<string[]>([])
  const atRisk = extubationIsAtRisk(picked)
  const steps = atRisk ? RISK_STEPS : LOW_STEPS

  const toggle = (id: string) => setPicked((prev) => (prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]))

  return (
    <Figure title="Extubation: Regelweg oder gefährdeter Atemweg" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={atRisk ? 'gefährdete Extubation' : 'Extubation im Regelweg'}>
        <rect
          x={26}
          y={22}
          width={W - 52}
          height={52}
          rx={8}
          fill={atRisk ? 'var(--brand-soft)' : 'var(--fig-fill)'}
          stroke={atRisk ? 'var(--fig-art)' : 'var(--fig-line)'}
          strokeWidth={atRisk ? 2.4 : 1}
        />
        <text x={W / 2} y={44} textAnchor="middle" className="fig-label">
          {atRisk ? 'gefährdete Extubation („at risk“)' : 'Extubation im Regelweg („low risk“)'}
        </text>
        <text x={W / 2} y={64} textAnchor="middle" className="fig-note">
          {atRisk
            ? `${picked.length} Risikopunkt${picked.length === 1 ? '' : 'e'} ausgewählt: ein einziger genügt für den anderen Weg`
            : 'kein Risikopunkt ausgewählt'}
        </text>

        {steps.map((s, i) => (
          <g key={s} transform={`translate(${atRisk ? COL.low : COL.low} ${110 + i * 34})`}>
            <circle cx={0} cy={-5} r={5} fill={atRisk ? 'var(--fig-art)' : 'var(--fig-ven)'} />
            <text x={18} className="fig-note">
              {s}
            </text>
          </g>
        ))}
        <text x={26} y={98} className="fig-label">
          Vorgehen
        </text>
      </svg>

      <div className="controls">
        <p className="fig-note">Risikopunkte an- und abwählen:</p>
        <div className="segmented">
          {EXTUBATION_RISKS.map((r) => (
            <button key={r.id} type="button" className={picked.includes(r.id) ? 'is-active' : ''} onClick={() => toggle(r.id)}>
              {r.label}
            </button>
          ))}
        </div>
        {picked.length > 0 && (
          <ul className="fig-note">
            {picked.map((id) => {
              const r = EXTUBATION_RISKS.find((x) => x.id === id)
              return r ? <li key={id}>{r.detail}</li> : null
            })}
          </ul>
        )}
      </div>
    </Figure>
  )
}
