import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { de } from './lib/scale'
import { COAG_FACTORS, residualActivity } from './models/haemostase'

/**
 * Welcher Globaltest erfasst welchen Faktor, und wie schnell fällt er unter
 * einem Vitamin-K-Antagonisten ab? Beides in einer Matrix.
 */

const W = 700
const ROW = 30
const P = { l: 234, t: 110 }
const COLS = [
  { id: 'pt' as const, x: 252, w: 112, color: 'var(--fig-art)' },
  { id: 'aptt' as const, x: 376, w: 112, color: 'var(--fig-ven)' },
  { id: 'tz' as const, x: 500, w: 100, color: 'var(--violet)' },
]
const BAR_X = 614
const BAR_W = 70
const H = P.t + COAG_FACTORS.length * ROW + 72

export default function CoagTestMap(props: FigureProps) {
  const [hours, setHours] = useState(24)
  const [sel, setSel] = useState('vii')
  const current = COAG_FACTORS.find((f) => f.id === sel)!

  return (
    <Figure title="Gerinnungsfaktoren, Globaltests und Halbwertszeiten" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Zuordnung der Gerinnungsfaktoren zu den Globaltests">
        <text x={16} y={26} className="fig-label">
          Welcher Test erfasst welchen Faktor
        </text>
        <text x={16} y={46} className="fig-note">
          Ein großer Punkt bedeutet: Ein Mangel dieses Faktors verlängert diesen Test.
        </text>
        {COLS.map((c) => (
          <g key={c.id}>
            <rect x={c.x} y={P.t - 44} width={c.w} height={COAG_FACTORS.length * ROW + 44} rx={4} fill={c.color} opacity={0.06} />
            <text x={c.x + c.w / 2} y={P.t - 34} textAnchor="middle" className="fig-label" style={{ fill: c.color }}>
              {c.id === 'pt' ? 'Quick / INR' : c.id === 'aptt' ? 'aPTT' : 'Thrombinzeit'}
            </text>
            <text x={c.x + c.w / 2} y={P.t - 20} textAnchor="middle" className="fig-note">
              {c.id === 'pt' ? 'extrinsisch' : c.id === 'aptt' ? 'intrinsisch' : 'Fibrinbildung'}
            </text>
          </g>
        ))}
        <text x={BAR_X} y={P.t - 34} className="fig-label">
          Restaktivität
        </text>
        <text x={BAR_X} y={P.t - 20} className="fig-note">
          nach {de(hours, 0)} h
        </text>

        {COAG_FACTORS.map((f, i) => {
          const y = P.t + i * ROW
          const active = f.id === sel
          const rest = residualActivity(f, hours)
          return (
            <g key={f.id} onClick={() => setSel(f.id)} style={{ cursor: 'pointer' }}>
              <rect x={14} y={y - 12} width={W - 28} height={ROW - 4} rx={3} fill={active ? 'var(--brand-soft)' : 'transparent'} />
              <text x={24} y={y + 5} className="fig-label" style={{ fill: f.vitaminK ? 'var(--fig-cond)' : 'var(--text)' }}>
                {f.label}
              </text>
              {COLS.map((c) => (
                <circle
                  key={c.id}
                  cx={c.x + c.w / 2}
                  cy={y}
                  r={f.tests.includes(c.id) ? 6 : 2.4}
                  fill={f.tests.includes(c.id) ? c.color : 'var(--fig-line)'}
                  opacity={f.tests.includes(c.id) ? 0.9 : 0.3}
                />
              ))}
              {f.vitaminK ? (
                <g>
                  <rect x={BAR_X} y={y - 7} width={BAR_W} height={14} rx={2} fill="var(--fig-fill)" stroke="var(--fig-line)" strokeWidth={0.5} />
                  <rect x={BAR_X} y={y - 7} width={BAR_W * rest} height={14} rx={2} fill={rest < 0.3 ? 'var(--bad)' : 'var(--fig-ven)'} opacity={0.8} />
                </g>
              ) : (
                <text x={BAR_X + BAR_W / 2} y={y + 4} textAnchor="middle" className="fig-note">
                  nicht betroffen
                </text>
              )}
            </g>
          )
        })}

        <text x={16} y={H - 44} className="fig-label">
          {current.label} · Halbwertszeit {de(current.halfLife, 0)} h
          {current.vitaminK ? ` · Restaktivität ${de(residualActivity(current, hours) * 100, 0)} %` : ''}
        </text>
        <text x={16} y={H - 26} className="fig-note">
          {current.note}
        </text>
        <text x={16} y={H - 8} className="fig-note" style={{ fill: 'var(--fig-cond)' }}>
          Gelb hervorgehoben sind die Vitamin-K-abhängigen Faktoren II, VII, IX und X.
        </text>
      </svg>

      <div className="controls">
        <Slider
          label="Stunden nach Beginn eines Vitamin-K-Antagonisten"
          value={hours}
          min={6}
          max={120}
          step={6}
          unit="h"
          format={(v) => de(v, 0)}
          onChange={setHours}
        />
        <p className="fig-note">
          Faktor VII hat mit etwa fünf Stunden die kürzeste Halbwertszeit. Deshalb steigt die INR unter einem
          Vitamin-K-Antagonisten früh an, während Prothrombin mit sechzig Stunden noch weitgehend vorhanden ist: Die
          Gerinnung ist zu diesem Zeitpunkt messbar, aber noch nicht wirksam gehemmt. Umgekehrt normalisiert eine Gabe
          von gefrorenem Frischplasma die INR kurzfristig, ohne den Faktorenmangel zu beheben.
        </p>
      </div>
    </Figure>
  )
}
