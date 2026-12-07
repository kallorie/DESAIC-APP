import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { apfelRisk, ponvProphylaxis } from './models/prepacu'
import { koivurantaRisk } from './models/pacu'

/**
 * Zwei vereinfachte PONV-Risikoscores aus denselben Angaben: Der Apfel-Score
 * fasst PONV-Anamnese und Reisekrankheit zu einem Faktor zusammen und zählt
 * postoperative Opioide, der Koivuranta-Score zählt beide getrennt und
 * zusätzlich eine Operationsdauer über 60 min.
 */

const FACTORS = [
  { k: 'w', t: 'weiblich', apfel: true, koiv: true },
  { k: 'nr', t: 'Nichtraucher', apfel: true, koiv: true },
  { k: 'ponv', t: 'PONV früher', apfel: true, koiv: true },
  { k: 'kin', t: 'Reisekrankheit', apfel: true, koiv: true },
  { k: 'op', t: 'postop. Opioide', apfel: true, koiv: false },
  { k: 'dauer', t: 'OP über 60 min', apfel: false, koiv: true },
] as const

const X0 = 150
const BW = 520

export default function PacuPonvRisk(props: FigureProps) {
  const [on, setOn] = useState<boolean[]>([true, true, false, false, true, false])
  const has = (k: string) => on[FACTORS.findIndex((f) => f.k === k)]
  const apfelN = (has('w') ? 1 : 0) + (has('nr') ? 1 : 0) + (has('ponv') || has('kin') ? 1 : 0) + (has('op') ? 1 : 0)
  const koivN = ['w', 'nr', 'ponv', 'kin', 'dauer'].filter(has).length
  const rows = [
    { name: 'Apfel', n: apfelN, max: 4, risk: apfelRisk(apfelN), tone: 'var(--fig-art)' },
    { name: 'Koivuranta', n: koivN, max: 5, risk: koivurantaRisk(koivN), tone: 'var(--fig-ven)' },
  ]
  const x = (p: number) => X0 + (p / 100) * BW
  return (
    <Figure title="PONV-Risiko nach Apfel und Koivuranta" interactive {...props}>
      <div className="chips row">
        {FACTORS.map((f, i) => (
          <button
            key={f.k}
            type="button"
            className={`chip ${on[i] ? 'on' : ''}`}
            onClick={() => setOn(on.map((v, k) => (k === i ? !v : v)))}
          >
            {f.t}
          </button>
        ))}
      </div>
      <svg
        viewBox="0 0 720 190"
        className="chart"
        role="img"
        aria-label={`Apfel ${apfelN} Faktoren, ${rows[0].risk} %; Koivuranta ${koivN} Faktoren, ${rows[1].risk} %`}
      >
        {[0, 25, 50, 75, 100].map((p) => (
          <g key={p}>
            <line x1={x(p)} x2={x(p)} y1={18} y2={130} className="grid" />
            <text x={x(p)} y={146} textAnchor="middle" className="tick">
              {p} %
            </text>
          </g>
        ))}
        {rows.map((r, i) => (
          <g key={r.name} transform={`translate(0 ${30 + i * 52})`}>
            <text x={16} y={14} className="fig-label">
              {r.name}
            </text>
            <text x={16} y={32} className="fig-note">
              {r.n} von {r.max} Faktoren
            </text>
            <rect x={x(0)} y={0} width={x(r.risk) - x(0)} height={30} rx={6} fill={r.tone} opacity={0.85} />
            <text x={x(r.risk) + 8} y={21} className="fig-value" style={{ fontSize: 15, fill: 'var(--text)' }}>
              {r.risk} %
            </text>
          </g>
        ))}
        <text x={16} y={176} className="fig-note">
          Prophylaxe nach Apfel ({apfelN} Faktoren): {ponvProphylaxis(apfelN)}
        </text>
      </svg>
      <div className="controls">
        <p className="muted small">
          Vorhergesagte PONV-Inzidenz beim Erwachsenen. Die Scores schätzen das Risiko eines Kollektivs, nicht des Einzelnen; in der Praxis
          führen sie eher zu zu seltener als zu häufiger Prophylaxe. Kinder werden mit eigenen Scores bewertet.
        </p>
      </div>
    </Figure>
  )
}
