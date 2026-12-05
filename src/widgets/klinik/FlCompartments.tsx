import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { distribute, type Solution } from './fl'

/**
 * Flüssigkeitskompartimente und die Verteilung von 1000 ml Infusionslösung.
 * Die Breite der Felder entspricht dem Anteil am Körpergewicht, die Füllung dem
 * Volumen, das nach Äquilibrierung im jeweiligen Raum verbleibt.
 */

const W = 640
const H = 320
const X0 = 40
const PER_PCT = 9.2
const TOP = 70
const BOX_H = 150

const SOLUTIONS: { id: Solution; label: string }[] = [
  { id: 'glucose', label: 'Glukose 5 %' },
  { id: 'crystalloid', label: 'isotones Kristalloid' },
  { id: 'colloid', label: 'Kolloid' },
]

export default function FlCompartments(props: FigureProps) {
  const [sol, setSol] = useState<Solution>('crystalloid')
  const [hypo, setHypo] = useState(true)
  const d = distribute(sol, hypo)

  const boxes = [
    { key: 'icf', label: 'Intrazellulärraum', sub: '40 % KG', pct: 40, ml: d.icf, fill: 'var(--fig-muscle)' },
    { key: 'isf', label: 'Interstitium', sub: '15 % KG', pct: 15, ml: d.isf, fill: 'var(--fig-tissue)' },
    { key: 'plasma', label: 'Plasma', sub: '5 % KG', pct: 5, ml: d.plasma, fill: 'var(--fig-art)' },
  ]
  let x = X0
  const laid = boxes.map((b) => {
    const w = b.pct * PER_PCT
    const r = { ...b, x, w }
    x += w + 10
    return r
  })
  const bottom = TOP + BOX_H

  return (
    <Figure title="Flüssigkeitsräume und Verteilung einer Infusion" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Verteilung von 1000 ml ${sol}: Plasma ${Math.round(d.plasma)} ml`}>
        {laid.map((b) => {
          const h = (Math.min(1000, b.ml) / 1000) * BOX_H
          return (
            <g key={b.key}>
              <rect x={b.x} y={TOP} width={b.w} height={BOX_H} fill="var(--fig-fill)" stroke="var(--fig-line)" strokeWidth="1.4" />
              <rect x={b.x + 1} y={bottom - h} width={b.w - 2} height={h} fill={b.fill} opacity={0.85} />
              <text x={b.x + b.w / 2} y={TOP - 26} textAnchor="middle" className="fig-label">
                {b.label}
              </text>
              <text x={b.x + b.w / 2} y={TOP - 10} textAnchor="middle" className="fig-note">
                {b.sub}
              </text>
              <text x={b.x + b.w / 2} y={bottom + 20} textAnchor="middle" className="fig-value">
                {Math.round(b.ml)} ml
              </text>
            </g>
          )
        })}

        {/* Barrieren */}
        <text x={laid[0].x + laid[0].w + 5} y={bottom + 44} textAnchor="middle" className="fig-note">
          Zellmembran
        </text>
        <text x={laid[0].x + laid[0].w + 5} y={bottom + 58} textAnchor="middle" className="fig-note">
          (Na⁺/K⁺-ATPase)
        </text>
        <line x1={laid[2].x - 5} x2={laid[2].x - 5} y1={TOP} y2={bottom} stroke="var(--fig-cond)" strokeWidth="3" strokeDasharray="2 3" />
        <text x={laid[2].x - 5} y={bottom + 44} textAnchor="middle" className="fig-note">
          Endothel mit
        </text>
        <text x={laid[2].x - 5} y={bottom + 58} textAnchor="middle" className="fig-note">
          Glykokalyx
        </text>

        <text x={W - 12} y={20} textAnchor="end" className="fig-label">
          1000 ml {SOLUTIONS.find((s) => s.id === sol)?.label}
          {sol === 'colloid' ? (hypo ? ', bei Hypovolämie' : ', in Normovolämie') : ''}
        </text>
        <text x={X0} y={H - 8} className="fig-note">
          Füllhöhe: verbleibendes Volumen nach Äquilibrierung (Skala 0–1000 ml)
        </text>
      </svg>
      <div className="controls">
        <div className="row">
          {SOLUTIONS.map((s) => (
            <button key={s.id} className={`btn small ${sol === s.id ? '' : 'secondary'}`} onClick={() => setSol(s.id)}>
              {s.label}
            </button>
          ))}
        </div>
        {sol === 'colloid' && (
          <div className="row">
            <button className={`btn small ${hypo ? '' : 'secondary'}`} onClick={() => setHypo(true)}>
              Ersatz eines Blutverlusts
            </button>
            <button className={`btn small ${hypo ? 'secondary' : ''}`} onClick={() => setHypo(false)}>
              Bolus in Normovolämie
            </button>
          </div>
        )}
        <p className="muted small">
          Modell: Glukose verteilt sich im Gesamtkörperwasser, isotone Kristalloide im Extrazellulärraum (theoretisch ein Viertel
          intravasal). Der Volumeneffekt von Kolloiden ist kontextsensitiv und bei intakter Glykokalyx und Hypovolämie am größten.
        </p>
      </div>
    </Figure>
  )
}
