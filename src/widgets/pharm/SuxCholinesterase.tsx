import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { de } from './lib/pkScale'
import { CHOLINESTERASE_GENOTYPES, suxDuration } from './models/relaxanzien'

/**
 * Die Dibucainzahl misst nicht die Menge, sondern die Art der
 * Plasmacholinesterase. Nur der homozygot atypische Genotyp führt zur
 * stundenlangen Lähmung.
 */

const W = 690
const H = 268
const P = { l: 262, r: 56, t: 46, b: 56 }
const ROW = 56
const MAX_MIN = 240

export default function SuxCholinesterase(props: FigureProps) {
  const [selected, setSelected] = useState('normal')
  const scale = (min: number) => (Math.min(min, MAX_MIN) / MAX_MIN) * (W - P.l - P.r)
  const active = CHOLINESTERASE_GENOTYPES.find((g) => g.id === selected)!

  return (
    <Figure title="Plasmacholinesterase und die Wirkdauer von Succinylcholin" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Wirkdauer von Succinylcholin nach Genotyp der Plasmacholinesterase">
        <text x={P.l} y={26} className="fig-label">
          Wirkdauer einer Dosis von 1 mg/kg
        </text>
        {CHOLINESTERASE_GENOTYPES.map((g, i) => {
          const y = P.t + i * ROW
          const min = suxDuration(g)
          return (
            <g key={g.id}>
              <text x={P.l - 12} y={y + 14} textAnchor="end" className="fig-label">
                {g.label}
              </text>
              <text x={P.l - 12} y={y + 32} textAnchor="end" className="fig-note">
                Dibucainzahl {g.dibucaine} · {g.frequency}
              </text>
              <rect
                x={P.l}
                y={y}
                width={Math.max(scale(min), 3)}
                height={22}
                rx={3}
                fill={g.id === selected ? 'var(--fig-art)' : 'var(--fig-ven)'}
                opacity={g.id === selected ? 1 : 0.55}
              />
              <text x={P.l + scale(min) + 10} y={y + 16} className="fig-value">
                {min >= 60 ? `${de(min / 60, 1)} h` : `${de(min, 0)} min`}
              </text>
            </g>
          )
        })}
        <text x={P.l} y={H - 18} className="fig-note">
          Die Werte gelten für eine Einzeldosis beim Erwachsenen.
        </text>
      </svg>

      <div className="controls">
        <div className="segmented">
          {CHOLINESTERASE_GENOTYPES.map((g) => (
            <button key={g.id} type="button" className={g.id === selected ? 'is-active' : ''} onClick={() => setSelected(g.id)}>
              {g.label}
            </button>
          ))}
        </div>
        <div className="readout">
          <div>
            <span className="fig-value">{de(suxDuration(active), 0)} min</span>
            <span>Wirkdauer von Succinylcholin</span>
          </div>
          <div>
            <span className="fig-value">{active.dibucaine}</span>
            <span>Dibucainzahl: Anteil der Hemmung durch Dibucain in Prozent</span>
          </div>
        </div>
        <p className="fig-note">
          Die Dibucainzahl beschreibt die Beschaffenheit des Enzyms, nicht seine Menge. Eine Leberinsuffizienz, eine
          Schwangerschaft oder eine Plasmapherese senken die Menge und verlängern die Wirkung auf etwa das Doppelte, lassen die
          Dibucainzahl aber normal.
        </p>
      </div>
    </Figure>
  )
}
