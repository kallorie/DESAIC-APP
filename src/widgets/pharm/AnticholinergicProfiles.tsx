import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { ANTICHOLINERGICS } from './models/vegetativ'

/**
 * Die drei gebräuchlichen Anticholinergika unterscheiden sich in ZNS-Gängigkeit,
 * Tachykardie, antisialagoger Wirkung und Dauer. Die Umschaltung stellt das
 * Profil des gewählten Wirkstoffs gegenüber.
 */

const W = 700

function level(v: string): number {
  return { stark: 3, mäßig: 2, gering: 1, lang: 3, länger: 2, kurz: 1, ja: 3, nein: 0 }[v] ?? 1
}

export default function AnticholinergicProfiles(props: FigureProps) {
  const [i, setI] = useState(0)
  const a = ANTICHOLINERGICS[i]
  const bars = [
    { label: 'ZNS-gängig', raw: a.zns.startsWith('ja') ? 'ja' : 'nein', color: 'var(--violet)' },
    { label: 'Tachykardie', raw: a.tachykardie, color: 'var(--fig-art)' },
    { label: 'antisialagog', raw: a.antisialagog, color: 'var(--fig-cond)' },
    { label: 'Wirkdauer', raw: a.wirkdauer, color: 'var(--brand)' },
  ]

  return (
    <Figure title="Anticholinergika im Profilvergleich" interactive {...props}>
      <svg viewBox={`0 0 ${W} 260`} className="chart" role="img" aria-label={`Profil von ${a.name}`}>
        <text x={16} y={30} className="fig-value" style={{ fill: 'var(--text)', fontSize: 15 }}>
          {a.name}
        </text>
        {bars.map((b, k) => {
          const y = 56 + k * 40
          const lv = level(b.raw)
          return (
            <g key={b.label}>
              <text x={16} y={y + 16} className="fig-note">
                {b.label}
              </text>
              <rect x={200} y={y + 2} width={330} height={20} rx={4} fill="var(--surface)" stroke="var(--fig-line)" strokeWidth={0.5} />
              <rect x={200} y={y + 2} width={(lv / 3) * 330} height={20} rx={4} fill={b.color} opacity={0.85} />
              <text x={540} y={y + 17} className="fig-value" style={{ fill: b.color }}>
                {b.raw}
              </text>
            </g>
          )
        })}
        <text x={16} y={236} className="fig-note">
          {a.besonderheit}.
        </text>
      </svg>

      <div className="controls">
        <div className="segmented">
          {ANTICHOLINERGICS.map((x, k) => (
            <button key={x.name} type="button" className={k === i ? 'is-active' : ''} onClick={() => setI(k)}>
              {x.name}
            </button>
          ))}
        </div>
        <p className="fig-note">
          Atropin ist das Mittel der Wahl bei Bradykardie, Glycopyrronium das stärkste Antisialagogum ohne zentrale
          Wirkung und mit Neostigmin kombiniert, Scopolamin wirkt sedierend und antiemetisch, trägt aber das höchste
          Delirrisiko. Die quartären Verbindungen überwinden die Blut-Hirn-Schranke nicht.
        </p>
      </div>
    </Figure>
  )
}
