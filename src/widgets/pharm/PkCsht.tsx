import { useMemo, useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { contextSensitiveHalfTime, DRUGS } from './models/pkpd'
import { Axes } from './lib/pkChart'
import { de, path, scales, type Frame } from './lib/pkScale'

/**
 * Kontextsensitive Halbwertszeit: Zeit bis zum Abfall der Plasmakonzentration um 50 %
 * in Abhängigkeit von der Dauer einer Infusion, die eine konstante Konzentration hielt.
 */

const F: Frame = { w: 600, h: 340, pad: { l: 56, r: 130, t: 20, b: 50 }, x: [0, 600], y: [0, 300] }
const SERIES = [
  { drug: DRUGS.fentanyl, color: 'var(--fig-art)' },
  { drug: DRUGS.sufentanil, color: 'var(--fig-cond)' },
  { drug: DRUGS.propofol, color: 'var(--fig-ven)' },
  { drug: DRUGS.remifentanil, color: 'var(--fig-line)' },
]

export default function PkCsht(props: FigureProps) {
  const [dur, setDur] = useState(240)
  const curves = useMemo(
    () =>
      SERIES.map((s) => ({
        ...s,
        pts: Array.from({ length: 41 }, (_, i) => {
          const t = i * 15
          return [t, contextSensitiveHalfTime(s.drug, t, 0.5, 0.1)] as [number, number]
        }),
      })),
    [],
  )
  const { sx, sy } = scales(F)
  const values = curves.map((c) => ({ ...c, v: contextSensitiveHalfTime(c.drug, dur, 0.5, 0.1) }))

  return (
    <Figure title="Kontextsensitive Halbwertszeit" interactive {...props}>
      <svg viewBox={`0 0 ${F.w} ${F.h}`} className="chart" role="img" aria-label={`Kontextsensitive Halbwertszeiten nach ${dur} Minuten Infusion`}>
        <Axes f={F} xTicks={[0, 120, 240, 360, 480, 600]} yTicks={[0, 50, 100, 150, 200, 250, 300]} xLabel="Infusionsdauer [min]" yLabel="Zeit bis −50 % [min]">
          <line x1={sx(dur)} x2={sx(dur)} y1={F.pad.t} y2={sy(0)} stroke="var(--fig-cond)" strokeWidth="1.5" strokeDasharray="4 3" />
          {curves.map((c) => (
            <path key={c.drug.name} d={path(F, c.pts)} fill="none" stroke={c.color} strokeWidth="2.4" />
          ))}
          {values.map((c) => (
            <circle key={c.drug.name} cx={sx(dur)} cy={sy(Math.min(300, c.v))} r="4" fill={c.color} />
          ))}
        </Axes>
        {values.map((c, i) => (
          <g key={c.drug.name} transform={`translate(${F.w - F.pad.r + 14} ${F.pad.t + 24 + i * 50})`}>
            <line x1="0" x2="22" y1="0" y2="0" stroke={c.color} strokeWidth="2.6" />
            <text x="0" y="17" className="fig-label">
              {c.drug.name}
            </text>
            <text x="0" y="32" className="fig-note">
              {de(c.v)} min
            </text>
          </g>
        ))}
      </svg>
      <div className="controls">
        <Slider label="Infusionsdauer" value={dur} min={15} max={600} step={15} unit="min" onChange={setDur} />
        <p className="muted small">
          Simulation mit den Populationsmodellen für 70 kg. Die Absolutwerte hängen vom gewählten Modell ab; Hughes et al. (1992) geben
          für Propofol nach 8 h etwa 40 min an. Die Rangfolge und der Verlauf sind modellunabhängig.
        </p>
      </div>
    </Figure>
  )
}
