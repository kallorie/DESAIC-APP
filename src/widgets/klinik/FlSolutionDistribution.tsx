import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { de } from '../physio/lib/scale'
import { distribute, type Solution, type VolumeState } from './models/fluid'

/**
 * Wohin verteilt sich 1 l Infusion? Freies Wasser verteilt sich auf das
 * Gesamtkörperwasser, isotone Kristalloide auf den Extrazellulärraum,
 * isoonkotische Kolloide bleiben vor allem bei Hypovolämie intravasal.
 */

const SOLUTIONS: { id: Solution; label: string }[] = [
  { id: 'glukose', label: 'Glukose 5 %' },
  { id: 'kristalloid', label: 'balanciertes Kristalloid' },
  { id: 'kolloid', label: 'isoonkotisches Kolloid' },
]

const COMP = [
  { k: 'intravasal', t: 'intravasal', c: 'var(--fig-art)' },
  { k: 'interstitiell', t: 'interstitiell', c: 'var(--fig-ven)' },
  { k: 'intrazellulaer', t: 'intrazellulär', c: 'var(--fig-cond)' },
] as const

const X0 = 40
const W = 640

export default function FlSolutionDistribution(props: FigureProps) {
  const [sol, setSol] = useState<Solution>('kristalloid')
  const [state, setState] = useState<VolumeState>('hypovolaem')
  const d = distribute(sol, 1000, state)
  let x = X0
  return (
    <Figure title="Verteilung von 1 l Infusionslösung" interactive {...props}>
      <div className="chips row">
        {SOLUTIONS.map((s) => (
          <button key={s.id} type="button" className={`chip ${sol === s.id ? 'on' : ''}`} onClick={() => setSol(s.id)}>
            {s.label}
          </button>
        ))}
      </div>
      <div className="chips row">
        <button type="button" className={`chip ${state === 'hypovolaem' ? 'on' : ''}`} onClick={() => setState('hypovolaem')}>
          Hypovolämie
        </button>
        <button type="button" className={`chip ${state === 'normovolaem' ? 'on' : ''}`} onClick={() => setState('normovolaem')}>
          Normo- oder Hypervolämie
        </button>
      </div>
      <svg viewBox="0 0 720 190" className="chart" role="img" aria-label={`${de(d.intravasal)} ml bleiben intravasal`}>
        <text x={X0} y={26} className="fig-label">
          Verbleib von 1000 ml
        </text>
        {COMP.map((c) => {
          const v = d[c.k]
          const w = (v / 1000) * W
          const g = (
            <g key={c.k}>
              <rect x={x} y={40} width={Math.max(0, w)} height={54} fill={c.c} opacity={0.85} />
              {w > 70 && (
                <text x={x + w / 2} y={73} textAnchor="middle" className="fig-value" style={{ fontSize: 15, fill: 'var(--surface)' }}>
                  {de(v)} ml
                </text>
              )}
            </g>
          )
          x += w
          return g
        })}
        {COMP.map((c, i) => (
          <g key={c.k} transform={`translate(${X0 + i * 200} 122)`}>
            <rect width={14} height={14} rx={3} fill={c.c} />
            <text x={20} y={12} className="fig-note">
              {c.t}: {de(d[c.k])} ml
            </text>
          </g>
        ))}
        <text x={X0} y={170} className="fig-note">
          Für den Ersatz von 1 l Blutverlust wären etwa {de(1000 / Math.max(0.01, d.intravasal / 1000))} ml dieser Lösung nötig.
        </text>
      </svg>
      <div className="controls">
        <p className="muted small">
          Schematisch. Freies Wasser ist kein Volumenersatz. Kristalloide ersetzen extrazelluläre Flüssigkeit; Kolloide stabilisieren bei
          Hypovolämie die Vorlast, werden bei intakter Gefäßbarriere und Normovolämie aber zum großen Teil ins Interstitium verschoben.
        </p>
      </div>
    </Figure>
  )
}
