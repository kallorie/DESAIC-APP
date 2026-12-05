import { useMemo, useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { DRUGS, simulate, type ThreeComp } from './models/pkpd'
import { Axes } from './lib/pkChart'
import { de, path, scales, type Frame } from './lib/pkScale'

/**
 * Plasma- und Effektortkonzentration nach einem Bolus. Die Gleichgewichtshalbwertszeit
 * t½ke0 = ln2 / ke0 bestimmt, wie verzögert die Wirkung der Plasmakonzentration folgt.
 */

const F: Frame = { w: 600, h: 320, pad: { l: 56, r: 20, t: 20, b: 50 }, x: [0, 20], y: [0, 100] }

const PRESETS = [
  { label: 'Alfentanil', t: 1 },
  { label: 'Remifentanil', t: 1.2 },
  { label: 'Propofol', t: 0.6 },
  { label: 'Fentanyl', t: 4.7 },
  { label: 'Sufentanil', t: 6.2 },
]

export default function PkEffectSite(props: FigureProps) {
  const [thalf, setThalf] = useState(4.7)
  const drug: ThreeComp = useMemo(() => ({ ...DRUGS.fentanyl, ke0: Math.LN2 / thalf }), [thalf])
  const sim = useMemo(() => simulate(drug, 100, 0, 0, 20, 0.02).filter((_, i) => i % 5 === 0), [drug])
  const c0 = sim[0].cp
  const norm = sim.map((p) => ({ t: p.t, cp: (p.cp / c0) * 100, ce: (p.ce / c0) * 100 }))
  const peak = norm.reduce((a, b) => (b.ce > a.ce ? b : a))
  const { sx, sy } = scales(F)
  const yMax = 100

  return (
    <Figure title="Plasma und Effektkompartiment" interactive {...props}>
      <svg viewBox={`0 0 ${F.w} ${F.h}`} className="chart" role="img" aria-label={`Wirkmaximum nach ${de(peak.t, 1)} Minuten`}>
        <Axes f={{ ...F, y: [0, yMax] }} xTicks={[0, 5, 10, 15, 20]} yTicks={[0, 25, 50, 75, 100]} xLabel="Zeit nach Bolus [min]" yLabel="Konzentration [% von c₀]">
          <path d={path(F, norm.map((p) => [p.t, p.cp]))} className="fig-art" />
          <path d={path(F, norm.map((p) => [p.t, p.ce]))} className="fig-ven" />
          <line x1={sx(peak.t)} x2={sx(peak.t)} y1={sy(peak.ce)} y2={sy(0)} className="fig-dash" />
          <circle cx={sx(peak.t)} cy={sy(peak.ce)} r="4" fill="var(--fig-ven)" />
          <text x={sx(peak.t) + 6} y={sy(peak.ce) - 8} className="fig-value">
            Wirkmaximum nach {de(peak.t, 1)} min
          </text>
          <text x={sx(0.4)} y={sy(92)} className="fig-label">
            Plasma
          </text>
          <text x={sx(14)} y={sy(peak.ce) + 22} className="fig-label">
            Effektort
          </text>
        </Axes>
      </svg>
      <div className="controls">
        <Slider label="t½ke0" value={thalf} min={0.5} max={20} step={0.1} unit="min" format={(v) => de(v, 1)} onChange={setThalf} />
        <div className="row">
          {PRESETS.map((p) => (
            <button key={p.label} className={`btn ${Math.abs(p.t - thalf) < 0.05 ? '' : 'secondary'}`} onClick={() => setThalf(p.t)}>
              {p.label}
            </button>
          ))}
        </div>
        <p className="muted small">
          Plasmakinetik von Fentanyl, nur die Gleichgewichtskonstante ke0 wird verändert. Die Knöpfe setzen typische Literaturwerte für
          t½ke0; der Zeitpunkt des Wirkmaximums hängt zusätzlich von der Plasmakinetik der jeweiligen Substanz ab.
        </p>
      </div>
    </Figure>
  )
}
