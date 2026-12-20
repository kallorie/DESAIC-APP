import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { ALF_FEATURES, HE_GRADES, airwayNeeded, kingsCollege } from './models/leber'

/**
 * Akutes Leberversagen: Stadien der Enzephalopathie, die Merkmale der
 * Erkrankung und die King’s-College-Kriterien.
 */

export default function AcuteLiverFailure(props: FigureProps) {
  const [grade, setGrade] = useState(2)
  const [paracetamol, setParacetamol] = useState(true)
  const he = HE_GRADES.find((g) => g.grade === grade)!
  const kings = kingsCollege({ paracetamol, ph: paracetamol ? 7.25 : undefined, inr: 4.2, creatinine: 2.1, heGrade: grade })
  const airway = airwayNeeded(grade)

  return (
    <Figure title="Akutes Leberversagen und hepatische Enzephalopathie" interactive {...props}>
      <svg viewBox="0 0 720 230" className="chart" role="img" aria-label={`Enzephalopathie ${he.label}: ${he.signs}`}>
        {HE_GRADES.map((g, i) => {
          const x = 16 + i * 176
          const active = g.grade === grade
          const tone = g.grade >= 3 ? 'var(--fig-art)' : g.grade === 2 ? 'var(--fig-cond)' : 'var(--fig-ven)'
          return (
            <g key={g.grade}>
              <rect x={x} y={20} width={164} height={44} rx={8} fill={tone} opacity={active ? 0.75 : 0.14} />
              <text x={x + 12} y={48} className="fig-label" style={{ fontSize: 13, fill: active ? 'var(--surface)' : 'var(--text)' }}>
                {g.label}
              </text>
            </g>
          )
        })}
        <text x={16} y={96} className="fig-note">
          {he.signs}
        </text>
        <text x={16} y={122} className="fig-note">
          Erweckbarkeit: {he.arousal}
        </text>
        <rect x={16} y={138} width={688} height={34} rx={8} fill={airway ? 'var(--fig-art)' : 'var(--fig-ven)'} opacity={0.12} />
        <text x={28} y={160} className="fig-note">
          {airway
            ? 'Ab Grad III wird der Atemweg gesichert: Schutzreflexe fehlen, und die Hyperkapnie steigert den Hirndruck.'
            : 'Atemweg noch nicht gefährdet; engmaschig auf Verschlechterung achten.'}
        </text>
        <text x={16} y={198} className="fig-value" style={{ fontSize: 14, fill: kings.listing ? 'var(--fig-art)' : 'var(--fig-ven)' }}>
          King’s College: {kings.listing ? 'Listung zur Transplantation' : 'Kriterien nicht erfüllt'}
        </text>
        <text x={16} y={220} className="fig-note">
          {kings.reason} · Beispielwerte INR 4,2, Kreatinin 2,1 mg/dl{paracetamol ? ', pH 7,25' : ''}
        </text>
      </svg>

      <div className="controls">
        <div className="chips row">
          {HE_GRADES.map((g) => (
            <button key={g.grade} type="button" className={`chip ${g.grade === grade ? 'on' : ''}`} onClick={() => setGrade(g.grade)}>
              {g.label}
            </button>
          ))}
        </div>
        <div className="chips row">
          <button type="button" className={`chip ${paracetamol ? 'on' : ''}`} onClick={() => setParacetamol(true)}>
            Paracetamol als Ursache
          </button>
          <button type="button" className={`chip ${paracetamol ? '' : 'on'}`} onClick={() => setParacetamol(false)}>
            andere Ursache
          </button>
        </div>
        <ul className="muted small">
          {ALF_FEATURES.map((f) => (
            <li key={f.id}>
              <strong>{f.label}:</strong> {f.detail}
            </li>
          ))}
        </ul>
      </div>
    </Figure>
  )
}
