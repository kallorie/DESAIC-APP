import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { bateman, batemanTmax } from './models/pkpd'
import { Axes } from './lib/pkChart'
import { de, path, scales, type Frame } from './lib/pkScale'

/**
 * Plasmakonzentration nach intravenöser und nach extravasaler Gabe derselben Dosis
 * (Bateman-Funktion, Ein-Kompartiment-Modell).
 */

const F: Frame = { w: 600, h: 330, pad: { l: 56, r: 150, t: 20, b: 50 }, x: [0, 12], y: [0, 2] }
const DOSE = 100
const V = 50
const KE = 0.2

export default function PkAbsorption(props: FigureProps) {
  const [bio, setBio] = useState(60)
  const [ka, setKa] = useState(1.2)
  const { sx, sy } = scales(F)

  const ts = Array.from({ length: 241 }, (_, i) => i * 0.05)
  const iv = ts.map((t) => [t, (DOSE / V) * Math.exp(-KE * t)] as [number, number])
  const po = ts.map((t) => [t, bateman(DOSE, bio / 100, V, ka, KE, t)] as [number, number])
  const tmax = batemanTmax(ka, KE)
  const cmax = bateman(DOSE, bio / 100, V, ka, KE, tmax)

  return (
    <Figure title="Intravenöse und extravasale Gabe" interactive {...props}>
      <svg viewBox={`0 0 ${F.w} ${F.h}`} className="chart" role="img" aria-label={`Konzentrationsverlauf, Bioverfügbarkeit ${bio} Prozent, Maximum nach ${de(tmax, 1)} Stunden`}>
        <Axes f={F} xTicks={[0, 2, 4, 6, 8, 10, 12]} yTicks={[0, 0.5, 1, 1.5, 2]} xLabel="Zeit [h]" yLabel="Plasmakonzentration [mg/l]" yFormat={(v) => de(v, 1)}>
          <path d={path(F, po) + `L${sx(12)},${sy(0)}L${sx(0)},${sy(0)}Z`} fill="var(--fig-art)" opacity="0.12" />
          <path d={path(F, iv)} className="fig-ven" />
          <path d={path(F, po)} className="fig-art" />
          <line x1={sx(tmax)} x2={sx(tmax)} y1={sy(cmax)} y2={sy(0)} className="fig-dash" />
          <circle cx={sx(tmax)} cy={sy(cmax)} r="4" fill="var(--fig-art)" />
          <text x={sx(tmax) + 6} y={sy(cmax) - 8} className="fig-value">
            cmax {de(cmax, 2)} · tmax {de(tmax, 1)} h
          </text>
        </Axes>
        <g transform={`translate(${F.w - F.pad.r + 14} ${F.pad.t + 20})`}>
          <line x1="0" x2="22" y1="0" y2="0" stroke="var(--fig-ven)" strokeWidth="2.6" />
          <text x="0" y="18" className="fig-label">intravenös</text>
          <text x="0" y="32" className="fig-note">F = 100 %, sofort cmax</text>
          <line x1="0" x2="22" y1="64" y2="64" stroke="var(--fig-art)" strokeWidth="2.6" />
          <text x="0" y="82" className="fig-label">extravasal</text>
          <text x="0" y="96" className="fig-note">Fläche = F · AUC i.v.</text>
          <text x="0" y="110" className="fig-note">AUC-Verhältnis {de(bio)} %</text>
        </g>
      </svg>
      <div className="controls">
        <Slider label="Bioverfügbarkeit F" value={bio} min={10} max={100} step={5} unit="%" onChange={setBio} />
        <Slider label="Resorptionskonstante ka" value={ka} min={0.3} max={5} step={0.1} unit="1/h" format={(v) => de(v, 1)} onChange={setKa} />
        <p className="muted small">
          Die Bioverfügbarkeit bestimmt die Fläche unter der Kurve, die Resorptionsgeschwindigkeit Zeitpunkt und Höhe des Maximums.
          Modell: 100 mg, V = 50 l, Eliminationskonstante 0,2/h.
        </p>
      </div>
    </Figure>
  )
}
