import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { doseRatio, hill } from './models/pkpd'
import { Axes } from './lib/pkChart'
import { de, path, scales, type Frame } from './lib/pkScale'

/**
 * Log-Konzentrations-Wirkungs-Kurven: voller Agonist, partieller Agonist und die Wirkung
 * eines kompetitiven oder nichtkompetitiven Antagonisten.
 */

const F: Frame = { w: 600, h: 330, pad: { l: 56, r: 20, t: 20, b: 50 }, x: [0.01, 1000], y: [0, 100], logX: true }
const EC50 = 1
const KB = 1

type Mode = 'kompetitiv' | 'nichtkompetitiv'

export default function PdDoseResponse(props: FigureProps) {
  const [gamma, setGamma] = useState(1.5)
  const [antag, setAntag] = useState(0)
  const [mode, setMode] = useState<Mode>('kompetitiv')
  const [partial, setPartial] = useState(false)

  const cs = Array.from({ length: 161 }, (_, i) => 10 ** (-2 + i * 0.03125))
  const ref = cs.map((c) => [c, hill(c, EC50, gamma) * 100] as [number, number])
  const dr = doseRatio(antag, KB)
  // nichtkompetitiv: Anteil verfügbarer Rezeptoren sinkt, das Maximum fällt
  const emaxNc = 1 / (1 + antag / KB)
  const shifted = cs.map((c) => [c, (mode === 'kompetitiv' ? hill(c, EC50 * dr, gamma) : hill(c, EC50, gamma, emaxNc)) * 100] as [number, number])
  const part = cs.map((c) => [c, hill(c, EC50 * 0.5, gamma, 0.45) * 100] as [number, number])
  const { sx, sy } = scales(F)
  const ec = mode === 'kompetitiv' ? EC50 * dr : EC50

  return (
    <Figure title="Konzentrations-Wirkungs-Kurven" interactive {...props}>
      <svg viewBox={`0 0 ${F.w} ${F.h}`} className="chart" role="img" aria-label={`Hill-Koeffizient ${de(gamma, 1)}, Antagonist ${mode}, Dosisverhältnis ${de(dr, 1)}`}>
        <Axes
          f={F}
          xTicks={[0.01, 0.1, 1, 10, 100, 1000]}
          yTicks={[0, 25, 50, 75, 100]}
          xLabel="Agonistkonzentration [Vielfache der EC50], logarithmisch"
          yLabel="Wirkung [% Emax]"
          xFormat={(v) => (v < 1 ? de(v, v < 0.1 ? 2 : 1) : de(v))}
        >
          <line x1={sx(0.01)} x2={sx(1000)} y1={sy(50)} y2={sy(50)} className="fig-dash" />
          <path d={path(F, ref)} className="fig-art" />
          {antag > 0 && <path d={path(F, shifted)} className="fig-ven" />}
          {partial && <path d={path(F, part)} fill="none" stroke="var(--fig-cond)" strokeWidth="2.4" />}
          <circle cx={sx(EC50)} cy={sy(50)} r="4" fill="var(--fig-art)" />
          <text x={sx(EC50) - 6} y={sy(50) - 8} textAnchor="end" className="fig-value">
            EC50
          </text>
          {antag > 0 && mode === 'kompetitiv' && ec <= 1000 && (
            <text x={sx(ec) + 6} y={sy(50) + 16} className="fig-note">
              Rechtsverschiebung um Faktor {de(dr, 1)}
            </text>
          )}
          {antag > 0 && mode === 'nichtkompetitiv' && (
            <text x={sx(30)} y={sy(emaxNc * 100) - 8} className="fig-note">
              Maximum {de(emaxNc * 100)} %
            </text>
          )}
          {partial && (
            <text x={sx(30)} y={sy(45) + 16} className="fig-note">
              partieller Agonist: höhere Affinität, geringere intrinsische Aktivität
            </text>
          )}
        </Axes>
      </svg>
      <div className="controls">
        <Slider label="Hill-Koeffizient γ (Steilheit)" value={gamma} min={0.5} max={6} step={0.1} format={(v) => de(v, 1)} onChange={setGamma} />
        <Slider label="Antagonistkonzentration [Vielfache von KB]" value={antag} min={0} max={30} step={1} onChange={setAntag} />
        <div className="row">
          {(['kompetitiv', 'nichtkompetitiv'] as Mode[]).map((m) => (
            <button key={m} className={`btn ${m === mode ? '' : 'secondary'}`} onClick={() => setMode(m)}>
              {m}
            </button>
          ))}
          <button className={`btn ${partial ? '' : 'secondary'}`} onClick={() => setPartial(!partial)}>
            partieller Agonist
          </button>
        </div>
      </div>
    </Figure>
  )
}
