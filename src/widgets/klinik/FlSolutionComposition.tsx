import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { de } from '../physio/lib/scale'
import { INFUSION_SOLUTIONS, NEUTRAL_SID, acidBaseEffect, metabolisableAnions, strongIonDifference } from './models/fluid'

/**
 * Zusammensetzung der Infusionslösungen als Ionogramm: Kationen links,
 * Anionen rechts. Der Überhang der Kationen über das Chlorid ist die Differenz
 * der starken Ionen und bestimmt die Wirkung auf den Säure-Basen-Haushalt.
 */

const X0 = 54
const W = 300
const ROW = 46
const SCALE = W / 170

export default function FlSolutionComposition(props: FigureProps) {
  const [id, setId] = useState('nacl')
  const sel = INFUSION_SOLUTIONS.find((s) => s.id === id)!
  const H = 44 + INFUSION_SOLUTIONS.length * ROW + 72
  return (
    <Figure title="Zusammensetzung der Infusionslösungen" interactive {...props}>
      <svg viewBox={`0 0 720 ${H}`} className="chart" role="img" aria-label={`${sel.name}: SID ${de(strongIonDifference(sel), 0)} mmol/l`}>
        <text x={X0} y={20} className="fig-label">
          Kationen und Chlorid [mmol/l]
        </text>
        <text x={X0 + W + 30} y={20} className="fig-label">
          SID und metabolisierbare Anionen
        </text>
        {INFUSION_SOLUTIONS.map((s, i) => {
          const y = 34 + i * ROW
          const on = s.id === id
          const cations = s.na + s.k + 2 * s.ca + 2 * s.mg
          const sid = strongIonDifference(s)
          const isPlasma = s.id === 'plasma'
          return (
            <g key={s.id} onClick={() => setId(s.id)} style={{ cursor: 'pointer' }}>
              <text x={X0} y={y} className="fig-note" style={{ fontWeight: on ? 600 : 400 }}>
                {s.name}
              </text>
              <rect x={X0} y={y + 6} width={cations * SCALE} height={16} rx={3} fill="var(--fig-art)" opacity={on ? 0.85 : 0.35} />
              <rect x={X0} y={y + 6} width={s.cl * SCALE} height={16} rx={3} fill="var(--fig-ven)" opacity={on ? 0.9 : 0.4} />
              <line
                x1={X0 + (s.cl + NEUTRAL_SID) * SCALE}
                y1={y + 2}
                x2={X0 + (s.cl + NEUTRAL_SID) * SCALE}
                y2={y + 26}
                stroke="var(--fig-line)"
                strokeWidth={1.2}
                strokeDasharray="3 2"
              />
              <text x={X0 + W + 30} y={y + 19} className="fig-value" style={{ fontSize: 13, fill: isPlasma ? 'var(--text)' : acidBaseEffect(s) === 'neutral' ? 'var(--brand)' : 'var(--bad)' }}>
                SID {de(sid, 0)}
              </text>
              <text x={X0 + W + 110} y={y + 19} className="fig-note">
                {metabolisableAnions(s) > 0 ? `${de(metabolisableAnions(s), 0)} mmol/l` : '—'}
                {isPlasma ? '' : ` · ${acidBaseEffect(s)}`}
              </text>
            </g>
          )
        })}
        <text x={X0} y={H - 50} className="fig-note">
          Blau: Chlorid. Rosa: Überhang der starken Kationen, also die SID.
        </text>
        <text x={X0} y={H - 32} className="fig-note">
          Gestrichelt: neutrale SID von {NEUTRAL_SID} mmol/l – rosa Teil davor azidotisch, dahinter alkalotisch.
        </text>
        <text x={X0} y={H - 10} className="fig-note" style={{ fill: 'var(--text)' }}>
          {sel.name}: {sel.note}
        </text>
      </svg>
      <div className="controls">
        <p className="muted small">
          Eine Infusionslösung wirkt auf den Säure-Basen-Haushalt über ihre Differenz der starken Ionen, nicht über ihren eigenen pH.
          Kochsalzlösung hat eine SID von null und senkt deshalb die SID des Plasmas: Es entsteht eine hyperchlorämische Azidose. Die
          metabolisierbaren Anionen werden zu Bikarbonat verstoffwechselt und heben die SID nachträglich auf ihren Zahlenwert an.
        </p>
      </div>
    </Figure>
  )
}
