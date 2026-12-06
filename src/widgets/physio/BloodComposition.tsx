import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { de } from './lib/scale'
import {
  BLOOD_FRACTIONS,
  haemoglobinFromHct,
  oxygenContent,
  oxygenDelivery,
  oxygenTransportIndex,
  relativeViscosity,
} from './models/haemostase'

/**
 * Der Hämatokrit bestimmt zugleich den Sauerstoffgehalt und die Viskosität.
 * Beide wirken gegenläufig, und daraus folgt ein breites Optimum.
 */

const W = 700
const H = 340
const TUBE_X = 16
const TUBE_W = 46
const TUBE_TOP = 64
const TUBE_H = 196
const PLOT = { x0: 268, x1: 548, y0: 64, y1: 260 }
const LEGEND_X = 560

const X_MIN = 0.1
const X_MAX = 0.7
const Y_MIN = 0.3
const Y_MAX = 2.0

const sx = (h: number) => PLOT.x0 + ((h - X_MIN) / (X_MAX - X_MIN)) * (PLOT.x1 - PLOT.x0)
const sy = (v: number) => PLOT.y1 - ((Math.min(Math.max(v, Y_MIN), Y_MAX) - Y_MIN) / (Y_MAX - Y_MIN)) * (PLOT.y1 - PLOT.y0)

function curve(fn: (h: number) => number) {
  let d = ''
  for (let h = X_MIN; h <= X_MAX + 0.0001; h += 0.01) d += `${d ? 'L' : 'M'}${sx(h).toFixed(1)},${sy(fn(h)).toFixed(1)}`
  return d
}

const viscIndex = (h: number) => relativeViscosity(h) / relativeViscosity(0.45)

export default function BloodComposition(props: FigureProps) {
  const [hct, setHct] = useState(0.45)
  const hb = haemoglobinFromHct(hct)
  const content = oxygenContent(hb)
  const delivery = oxygenDelivery(5, content)
  const visc = relativeViscosity(hct)
  const index = oxygenTransportIndex(hct)
  const plasmaShare = 1 - hct - 0.01

  return (
    <Figure title="Hämatokrit, Viskosität und Sauerstofftransport" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Blutröhrchen und Transportindex bei einem Hämatokrit von ${de(hct * 100, 0)} Prozent`}>
        <text x={TUBE_X} y={26} className="fig-label">
          Vollblut
        </text>
        <text x={PLOT.x0 - 40} y={26} className="fig-label">
          Index, bezogen auf einen Hämatokrit von 0,45
        </text>

        {/* Röhrchen */}
        <rect x={TUBE_X} y={TUBE_TOP} width={TUBE_W} height={TUBE_H} rx={6} fill="var(--fig-fill)" />
        <rect x={TUBE_X} y={TUBE_TOP} width={TUBE_W} height={TUBE_H * plasmaShare} fill="var(--fig-cond)" opacity={0.35} />
        <rect x={TUBE_X} y={TUBE_TOP + TUBE_H * plasmaShare} width={TUBE_W} height={TUBE_H * 0.01} fill="var(--violet)" opacity={0.85} />
        <rect x={TUBE_X} y={TUBE_TOP + TUBE_H * (plasmaShare + 0.01)} width={TUBE_W} height={TUBE_H * hct} fill="var(--fig-art)" opacity={0.85} />
        <rect x={TUBE_X} y={TUBE_TOP} width={TUBE_W} height={TUBE_H} rx={6} fill="none" stroke="var(--fig-line)" strokeWidth={1.1} />

        {BLOOD_FRACTIONS.map((fr) => {
          const share = fr.id === 'plasma' ? plasmaShare : fr.id === 'erys' ? hct : 0.01
          const mid =
            fr.id === 'plasma' ? plasmaShare / 2 : fr.id === 'buffy' ? plasmaShare + 0.005 : plasmaShare + 0.01 + hct / 2
          const ly = TUBE_TOP + TUBE_H * mid
          const label = fr.id === 'buffy' ? ly - 16 : ly
          const lines = fr.id === 'buffy' ? ['Leukozyten und', 'Thrombozyten'] : [fr.label]
          return (
            <g key={fr.id}>
              <line x1={TUBE_X + TUBE_W} x2={TUBE_X + TUBE_W + 14} y1={ly} y2={label} stroke="var(--fig-line)" strokeWidth={0.8} />
              {lines.map((l, j) => (
                <text key={l} x={TUBE_X + TUBE_W + 18} y={label - 6 + j * 13} className="fig-label">
                  {l}
                </text>
              ))}
              <text x={TUBE_X + TUBE_W + 18} y={label + 8 + (lines.length - 1) * 13} className="fig-note">
                {de(share * 100, 0)} %
              </text>
            </g>
          )
        })}

        {/* Plot */}
        <rect x={sx(0.3)} y={PLOT.y0} width={sx(0.45) - sx(0.3)} height={PLOT.y1 - PLOT.y0} fill="var(--brand)" opacity={0.09} />
        <text x={(sx(0.3) + sx(0.45)) / 2} y={PLOT.y0 + 14} textAnchor="middle" className="fig-note">
          Plateau
        </text>
        {[0.5, 1.0, 1.5, 2.0].map((v) => (
          <g key={v}>
            <line x1={PLOT.x0} x2={PLOT.x1} y1={sy(v)} y2={sy(v)} className="grid" />
            <text x={PLOT.x0 - 8} y={sy(v) + 4} textAnchor="end" className="tick">
              {de(v, 1)}
            </text>
          </g>
        ))}
        <path d={curve(viscIndex)} fill="none" stroke="var(--fig-ven)" strokeWidth={2.2} strokeDasharray="6 4" />
        <path d={curve(oxygenTransportIndex)} fill="none" stroke="var(--fig-art)" strokeWidth={2.6} />
        <line x1={sx(hct)} x2={sx(hct)} y1={PLOT.y0} y2={PLOT.y1} stroke="var(--fig-line)" strokeWidth={1.3} />
        <circle cx={sx(hct)} cy={sy(index)} r={5} fill="var(--fig-art)" />
        <circle cx={sx(hct)} cy={sy(viscIndex(hct))} r={4} fill="var(--fig-ven)" />

        {[0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7].map((h) => (
          <text key={h} x={sx(h)} y={PLOT.y1 + 18} textAnchor="middle" className="tick">
            {de(h, 1)}
          </text>
        ))}
        <text x={(PLOT.x0 + PLOT.x1) / 2} y={PLOT.y1 + 40} textAnchor="middle" className="axis-label">
          Hämatokrit
        </text>
        <line x1={PLOT.x0} x2={PLOT.x1} y1={PLOT.y1} y2={PLOT.y1} stroke="var(--fig-line)" strokeWidth={1.2} />
        <line x1={PLOT.x0} x2={PLOT.x0} y1={PLOT.y0} y2={PLOT.y1} stroke="var(--fig-line)" strokeWidth={1.2} />

        <g transform={`translate(${LEGEND_X} ${PLOT.y0 + 24})`}>
          <line x1={0} x2={22} y1={-4} y2={-4} stroke="var(--fig-art)" strokeWidth={2.6} />
          <text x={0} y={14} className="fig-note">
            Sauerstofftransport
          </text>
          <line x1={0} x2={22} y1={38} y2={38} stroke="var(--fig-ven)" strokeWidth={2.2} strokeDasharray="6 4" />
          <text x={0} y={56} className="fig-note">
            Viskosität
          </text>
          <text x={0} y={96} className="fig-note">
            Das Plateau zwischen 0,30
          </text>
          <text x={0} y={110} className="fig-note">
            und 0,45 trägt die Toleranz
          </text>
          <text x={0} y={124} className="fig-note">
            der Hämodilution.
          </text>
        </g>
      </svg>

      <div className="controls">
        <Slider label="Hämatokrit" value={hct} min={0.1} max={0.7} step={0.01} format={(v) => de(v, 2)} onChange={setHct} />
        <div className="readout">
          <div>
            <span className="fig-value">{de(hb, 1)} g/dl</span>
            <span>Hämoglobin</span>
          </div>
          <div>
            <span className="fig-value">{de(content, 1)} ml/dl</span>
            <span>arterieller Sauerstoffgehalt</span>
          </div>
          <div>
            <span className="fig-value">{de(delivery, 0)} ml/min</span>
            <span>Sauerstoffangebot bei 5 l/min</span>
          </div>
          <div>
            <span className="fig-value">{de(visc, 1)}</span>
            <span>Viskosität, bezogen auf Plasma</span>
          </div>
        </div>
        <p className="fig-note">
          Zwischen einem Hämatokrit von 0,30 und 0,45 ändert sich der Transportindex um weniger als drei Prozent,
          während die Viskosität um etwa ein Drittel fällt. Darauf beruht die Toleranz der normovolämen Hämodilution.
          Das Angebot ist mit einem Herzzeitvolumen von fünf Litern je Minute gerechnet; in der Anämie steigt es an und
          verschiebt das Optimum weiter nach unten.
        </p>
      </div>
    </Figure>
  )
}
