import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { agonistEffect, doseRatio, type AgonistProfile } from './models/opioids'
import { Axes } from './lib/pkChart'
import { de, path, scales, type Frame } from './lib/pkScale'

/**
 * Dosis-Wirkungs-Kurven am μ-Rezeptor: voller Agonist, voller Agonist unter
 * einem kompetitiven Antagonisten und ein Partialagonist mit Ceiling.
 */

const F: Frame = { w: 620, h: 360, pad: { l: 58, r: 158, t: 22, b: 54 }, x: [0.01, 100], y: [0, 100], logX: true }

const FULL: AgonistProfile = { emax: 1, ec50: 1 }
const PARTIAL: AgonistProfile = { emax: 0.55, ec50: 0.3 }

const CONCS = Array.from({ length: 161 }, (_, i) => 0.01 * 10 ** (i / 40))

export default function AgonistAntagonist(props: FigureProps) {
  const [naloxon, setNaloxon] = useState(0)
  const { sx, sy } = scales(F)
  const ratio = doseRatio(naloxon)

  const curve = (p: AgonistProfile, b = 0) =>
    CONCS.map((c) => [c, agonistEffect(c, p, b) * 100] as [number, number])

  return (
    <Figure title="Voller Agonist, Partialagonist und Antagonist" interactive {...props}>
      <svg
        viewBox={`0 0 ${F.w} ${F.h}`}
        className="chart"
        role="img"
        aria-label={`Kompetitiver Antagonist verschiebt die Kurve um den Faktor ${de(ratio, 1)} nach rechts`}
      >
        <Axes
          f={F}
          xTicks={[0.01, 0.1, 1, 10, 100]}
          yTicks={[0, 25, 50, 75, 100]}
          xLabel="Agonistkonzentration [Vielfache der EC₅₀], logarithmisch"
          yLabel="Wirkung [% Emax]"
          xFormat={(v) => de(v, v < 1 ? 2 : 0)}
        >
          <path d={path(F, curve(FULL))} className="fig-dash" />
          <path d={path(F, curve(FULL, naloxon))} className="fig-art" />
          <path d={path(F, curve(PARTIAL))} className="fig-ven" />
          <line x1={F.pad.l} x2={F.w - F.pad.r} y1={sy(55)} y2={sy(55)} className="grid" />
          <text x={sx(60)} y={sy(58)} textAnchor="end" className="fig-note">
            Ceiling des Partialagonisten
          </text>
        </Axes>
        <g transform={`translate(${F.w - F.pad.r + 14} ${F.pad.t + 24})`}>
          <line x1="0" x2="22" y1="0" y2="0" className="fig-dash" />
          <text x="0" y="18" className="fig-label">
            voller Agonist
          </text>
          <line x1="0" x2="22" y1="54" y2="54" stroke="var(--fig-art)" strokeWidth="2.6" />
          <text x="0" y="72" className="fig-label">
            mit Antagonist
          </text>
          <text x="0" y="88" className="fig-note">
            Faktor {de(ratio, 1)} nach rechts
          </text>
          <line x1="0" x2="22" y1="124" y2="124" stroke="var(--fig-ven)" strokeWidth="2.6" />
          <text x="0" y="142" className="fig-label">
            Partialagonist
          </text>
          <text x="0" y="158" className="fig-note">
            Emax {de(PARTIAL.emax * 100)} %
          </text>
        </g>
      </svg>
      <div className="controls">
        <Slider
          label="Antagonistkonzentration [Vielfache von KB]"
          value={naloxon}
          min={0}
          max={30}
          step={1}
          format={(v) => de(v)}
          onChange={setNaloxon}
        />
        <p className="muted small">
          Der kompetitive Antagonist verschiebt die Kurve parallel nach rechts, ohne den Maximaleffekt zu senken: Mehr Agonist hebt die
          Wirkung wieder an. Der Partialagonist erreicht auch bei hoher Konzentration nur sein Ceiling und wirkt in Gegenwart eines
          vollen Agonisten wie ein Antagonist.
        </p>
      </div>
    </Figure>
  )
}
