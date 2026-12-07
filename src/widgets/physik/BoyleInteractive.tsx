import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { Axes } from '../physio/lib/chart'
import { de, scales, type Frame } from '../physio/lib/scale'
import { boyleVolume } from './models/gasfluss'

/**
 * Das Boyle-Mariotte-Gesetz beschreibt den isothermen Zusammenhang von Druck und
 * Volumen: Ihr Produkt bleibt konstant, die Kurve ist eine Hyperbel. Der Schieber
 * stellt den Druck ein und liest das zugehörige Volumen ab — bei konstanter
 * Stoffmenge und Temperatur.
 */

const P1 = 1
const V1 = 10 // p·V = 10

const f: Frame = { w: 470, h: 290, pad: { l: 50, r: 16, t: 24, b: 46 }, x: [0.5, 5], y: [0, 20] }
const { sx, sy } = scales(f)

const curve: [number, number][] = Array.from({ length: 46 }, (_, i) => {
  const p = 0.5 + i * 0.1
  return [p, boyleVolume(P1, V1, p)]
})

function line(pts: [number, number][]) {
  return pts.map(([a, b], i) => `${i ? 'L' : 'M'}${sx(a).toFixed(1)},${sy(b).toFixed(1)}`).join('')
}

export default function BoyleInteractive(props: FigureProps) {
  const [p, setP] = useState(2)
  const v = boyleVolume(P1, V1, p)

  return (
    <Figure title="Boyle-Mariotte: Druck und Volumen" interactive {...props}>
      <svg viewBox="0 0 720 290" className="chart" role="img" aria-label={`Volumen ${de(v, 1)} bei Druck ${de(p, 1)}`}>
        <Axes
          f={f}
          xTicks={[1, 2, 3, 4, 5]}
          yTicks={[0, 5, 10, 15, 20]}
          xLabel="Druck [bar]"
          yLabel="Volumen [L]"
          xFormat={(x) => de(x, 0)}
          yFormat={(y) => de(y, 0)}
        >
          <path d={line(curve)} fill="none" stroke="var(--brand)" strokeWidth={2.4} />
          <line x1={sx(p)} y1={sy(0)} x2={sx(p)} y2={sy(v)} stroke="var(--fig-line)" strokeWidth={0.8} strokeDasharray="3 3" />
          <line x1={sx(0.5)} y1={sy(v)} x2={sx(p)} y2={sy(v)} stroke="var(--fig-line)" strokeWidth={0.8} strokeDasharray="3 3" />
          <circle cx={sx(p)} cy={sy(v)} r={5} fill="var(--fig-art)" />
        </Axes>

        <g transform="translate(508 70)">
          <text x={0} y={0} className="fig-note">
            Volumen
          </text>
          <text x={0} y={26} className="fig-value" style={{ fontSize: 22, fill: 'var(--fig-art)' }}>
            {de(v, 1)} L
          </text>
          <text x={0} y={58} className="fig-note">
            bei {de(p, 1)} bar
          </text>
          <text x={0} y={90} className="fig-value" style={{ fill: 'var(--text)' }}>
            p · V = {de(p * v, 0)}
          </text>
          <text x={0} y={120} className="fig-note">
            konstant (isotherm)
          </text>
        </g>
      </svg>

      <div className="controls">
        <Slider label="Druck" value={p} min={0.5} max={5} step={0.1} unit="bar" format={(x) => de(x, 1)} onChange={setP} />
        <p className="muted small">
          Das Produkt aus Druck und Volumen bleibt konstant: Verdopplung des Drucks halbiert das Volumen. Dieselbe
          Hyperbel beschreibt die Entleerung einer Druckgasflasche und die Kompression des Gases in der Lunge.
        </p>
      </div>
    </Figure>
  )
}
