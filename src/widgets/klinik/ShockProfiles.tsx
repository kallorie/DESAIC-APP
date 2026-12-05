import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { SHOCK_PROFILES, type ShockType } from './models/hemodynamics'

/** Hämodynamische Muster der vier Schockformen als Pfeildiagramm. */

const W = 560
const H = 210
const ROWS: { key: 'co' | 'svr' | 'cvp' | 'paop' | 'svo2'; label: string }[] = [
  { key: 'co', label: 'Herzzeitvolumen' },
  { key: 'svr', label: 'Gefäßwiderstand (SVR)' },
  { key: 'cvp', label: 'Rechte Füllung (ZVD)' },
  { key: 'paop', label: 'Linke Füllung (PAOP)' },
  { key: 'svo2', label: 'SvO₂' },
]

export default function ShockProfiles(props: FigureProps) {
  const [type, setType] = useState<ShockType>('hypovolaem')
  const p = SHOCK_PROFILES[type]
  const colW = 64
  const x0 = 220
  return (
    <Figure title="Hämodynamische Muster der Schockformen" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Muster ${p.label}`}>
        {ROWS.map((r, i) => {
          const yy = 22 + i * 38
          const v = p[r.key]
          const col = v > 0 ? 'var(--fig-art)' : v < 0 ? 'var(--fig-ven)' : 'var(--fig-line)'
          const xc = x0 + colW
          return (
            <g key={r.key}>
              <line x1={10} x2={W - 10} y1={yy + 18} y2={yy + 18} className="grid" />
              <text x={14} y={yy + 6} className="fig-label">
                {r.label}
              </text>
              <rect x={x0} y={yy - 10} width={colW * 2} height={24} rx={4} fill="var(--fig-fill)" stroke="var(--border)" />
              {v === 0 ? (
                <line x1={xc - 14} x2={xc + 14} y1={yy + 2} y2={yy + 2} stroke={col} strokeWidth={3} />
              ) : (
                <g>
                  <line x1={xc} x2={xc} y1={yy + 2 + v * 8} y2={yy + 2 - v * 8} stroke={col} strokeWidth={3} />
                  <polygon points={`${xc},${yy + 2 - v * 12} ${xc - 6},${yy + 2 - v * 4} ${xc + 6},${yy + 2 - v * 4}`} fill={col} />
                </g>
              )}
              <text x={x0 + colW * 2 + 16} y={yy + 6} className="fig-note">
                {v > 0 ? 'erhöht' : v < 0 ? 'erniedrigt' : 'normal'}
              </text>
            </g>
          )
        })}
      </svg>
      <div className="controls">
        <div className="row">
          {(Object.keys(SHOCK_PROFILES) as ShockType[]).map((k) => (
            <button key={k} className={`btn ${k === type ? '' : 'secondary'}`} onClick={() => setType(k)}>
              {SHOCK_PROFILES[k].label}
            </button>
          ))}
        </div>
        <p className="muted small">
          Typische Konstellation ohne Therapie. Im frühen septischen Schock vor Volumengabe kann das Herzzeitvolumen erniedrigt sein; die
          septische Kardiomyopathie und Mischformen verwischen die Muster.
        </p>
      </div>
    </Figure>
  )
}
