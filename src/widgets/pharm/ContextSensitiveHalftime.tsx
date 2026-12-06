import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { CSHT, contextSensitiveHalftime } from './models/opioids'
import { Axes } from './lib/pkChart'
import { de, path, scales, type Frame } from './lib/pkScale'

/**
 * Kontextsensitive Halbwertszeit der vier Fentanylderivate in Abhängigkeit
 * von der Infusionsdauer.
 */

const F: Frame = { w: 620, h: 360, pad: { l: 62, r: 160, t: 22, b: 54 }, x: [0, 600], y: [0, 300] }

const ORDER = [
  { id: 'fentanyl', color: 'fig-art' },
  { id: 'sufentanil', color: 'fig-cond' },
  { id: 'alfentanil', color: 'fig-ven' },
  { id: 'remifentanil', color: 'fig-line' },
]

const TIMES = Array.from({ length: 121 }, (_, i) => i * 5)

export default function ContextSensitiveHalftime(props: FigureProps) {
  const [minutes, setMinutes] = useState(240)
  const { sx, sy } = scales(F)

  return (
    <Figure title="Kontextsensitive Halbwertszeit der Opioide" interactive {...props}>
      <svg
        viewBox={`0 0 ${F.w} ${F.h}`}
        className="chart"
        role="img"
        aria-label={`Kontextsensitive Halbwertszeiten nach ${de(minutes)} Minuten Infusion`}
      >
        <Axes
          f={F}
          xTicks={[0, 120, 240, 360, 480, 600]}
          yTicks={[0, 50, 100, 150, 200, 250, 300]}
          xLabel="Infusionsdauer [min]"
          yLabel="Zeit bis −50 % [min]"
        >
          {ORDER.map((o) => (
            <path
              key={o.id}
              d={path(F, TIMES.map((t) => [t, contextSensitiveHalftime(CSHT[o.id], t)] as [number, number]))}
              stroke={`var(--${o.color})`}
              strokeWidth="2.6"
              fill="none"
            />
          ))}
          <line x1={sx(minutes)} x2={sx(minutes)} y1={F.pad.t} y2={sy(0)} className="fig-dash" />
          {ORDER.map((o) => (
            <circle
              key={o.id}
              cx={sx(minutes)}
              cy={sy(contextSensitiveHalftime(CSHT[o.id], minutes))}
              r="4"
              fill={`var(--${o.color})`}
            />
          ))}
        </Axes>
        {ORDER.map((o, i) => (
          <g key={o.id} transform={`translate(${F.w - F.pad.r + 14} ${F.pad.t + 24 + i * 60})`}>
            <line x1="0" x2="22" y1="0" y2="0" stroke={`var(--${o.color})`} strokeWidth="2.6" />
            <text x="0" y="18" className="fig-label">
              {CSHT[o.id].name}
            </text>
            <text x="0" y="34" className="fig-note">
              {de(contextSensitiveHalftime(CSHT[o.id], minutes))} min
            </text>
          </g>
        ))}
      </svg>
      <div className="controls">
        <Slider label="Infusionsdauer" value={minutes} min={10} max={600} step={10} unit="min" onChange={setMinutes} />
        <p className="muted small">
          Remifentanil bleibt bei drei bis vier Minuten, weil es organunabhängig durch unspezifische Esterasen gespalten wird. Fentanyl
          sättigt die peripheren Kompartimente und wird nach Stunden zum lang wirksamen Opioid. Stützstellen aus Lehrbuchverläufen,
          dazwischen interpoliert.
        </p>
      </div>
    </Figure>
  )
}
