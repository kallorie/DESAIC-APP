import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { agonistEffect, doseRatio, type AgonistProfile } from './models/opioids'

/**
 * Dosis-Wirkungs-Kurven am μ-Rezeptor: voller Agonist, Partialagonist mit
 * Ceiling und die Rechtsverschiebung durch einen kompetitiven Antagonisten.
 */

const W = 560
const H = 340
const PAD = { l: 54, r: 20, t: 22, b: 54 }
const LOG_MIN = -2
const LOG_MAX = 2.5

const FULL: AgonistProfile = { emax: 1, ec50: 1 }
const PARTIAL: AgonistProfile = { emax: 0.55, ec50: 0.3 }

const de = (v: number, d = 1) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

export default function AgonistAntagonist(props: FigureProps) {
  const [antagonist, setAntagonist] = useState(0)

  const x = (c: number) => PAD.l + ((Math.log10(c) - LOG_MIN) / (LOG_MAX - LOG_MIN)) * (W - PAD.l - PAD.r)
  const y = (e: number) => H - PAD.b - e * (H - PAD.t - PAD.b)

  const path = (p: AgonistProfile, ant: number) => {
    let d = ''
    for (let l = LOG_MIN; l <= LOG_MAX; l += 0.05) {
      const c = 10 ** l
      d += `${d === '' ? 'M' : 'L'}${x(c).toFixed(1)},${y(agonistEffect(c, p, ant)).toFixed(1)}`
    }
    return d
  }

  const ratio = doseRatio(antagonist)

  return (
    <Figure title="Agonist, Partialagonist und Antagonist" interactive {...props}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="chart"
        role="img"
        aria-label={`Dosis-Wirkungs-Kurven am Opioidrezeptor; der Antagonist verschiebt die Kurve um den Faktor ${de(ratio)} nach rechts`}
      >
        {[0, 0.25, 0.5, 0.75, 1].map((e) => (
          <g key={e}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(e)} y2={y(e)} className="grid" />
            <text x={PAD.l - 8} y={y(e) + 4} textAnchor="end" className="tick">
              {e * 100}
            </text>
          </g>
        ))}
        {[0.01, 0.1, 1, 10, 100].map((c) => (
          <g key={c}>
            <line x1={x(c)} x2={x(c)} y1={PAD.t} y2={H - PAD.b} className="grid" />
            <text x={x(c)} y={H - PAD.b + 18} textAnchor="middle" className="tick">
              {c.toLocaleString('de-DE')}
            </text>
          </g>
        ))}
        <text x={(PAD.l + W - PAD.r) / 2} y={H - PAD.b + 38} textAnchor="middle" className="axis-label">
          Konzentration, Vielfaches der EC₅₀ (logarithmisch)
        </text>
        <text className="axis-label" transform={`translate(15 ${PAD.t + (H - PAD.t - PAD.b) / 2}) rotate(-90)`} textAnchor="middle">
          Wirkung [% des Maximums]
        </text>

        {/* Voller Agonist ohne Antagonist als Bezug */}
        <path d={path(FULL, 0)} className="curve-ref" />
        {/* Voller Agonist mit Antagonist */}
        <path d={path(FULL, antagonist)} fill="none" stroke="var(--fig-art)" strokeWidth="2.8" />
        {/* Partialagonist */}
        <path d={path(PARTIAL, antagonist)} fill="none" stroke="var(--fig-ven)" strokeWidth="2.8" />

        <line x1={PAD.l} x2={W - PAD.r} y1={y(PARTIAL.emax)} y2={y(PARTIAL.emax)} className="fig-dash" />
        <text x={W - PAD.r} y={y(PARTIAL.emax) - 6} textAnchor="end" className="fig-note">
          Ceiling des Partialagonisten
        </text>

        <text x={x(30)} y={y(0.95)} className="fig-label" fill="var(--fig-art)">
          voller Agonist
        </text>
        <text x={x(30)} y={y(0.45)} className="fig-label" fill="var(--fig-ven)">
          Partialagonist
        </text>

        <text x={PAD.l} y={H - 10} className="fig-note">
          Verschiebung um den Faktor {de(ratio)}: Der Maximaleffekt des vollen Agonisten bleibt erreichbar, nur die nötige Dosis steigt.
        </text>
      </svg>

      <div className="controls">
        <Slider
          label="Antagonist, Vielfaches der Dissoziationskonstante"
          value={antagonist}
          min={0}
          max={20}
          step={0.5}
          format={(v) => de(v)}
          onChange={setAntagonist}
        />
        <p className="muted small">
          Hill-Modell mit kompetitivem Antagonismus: Der Antagonist verschiebt die EC₅₀ um den Faktor 1 + [B]/K_B. Ein Partialagonist
          erreicht auch ohne Antagonist nur einen Teil des Maximaleffekts und begrenzt die Wirkung eines zusätzlich gegebenen vollen
          Agonisten, weil er den Rezeptor mit hoher Affinität besetzt.
        </p>
      </div>
    </Figure>
  )
}
