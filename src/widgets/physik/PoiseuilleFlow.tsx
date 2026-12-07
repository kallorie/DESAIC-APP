import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { Axes } from '../physio/lib/chart'
import { de, scales, type Frame } from '../physio/lib/scale'
import { poiseuilleRelative } from './models/gasfluss'

/**
 * Nach Hagen-Poiseuille ist der laminare Fluss der vierten Potenz des Radius
 * proportional: Q ∝ r⁴. Eine Verdopplung des Radius erhöht den Fluss auf das
 * Sechzehnfache. Darum verbessert ein nur wenig größerer Venenkatheter den Fluss
 * drastisch, und eine geringe Schwellung der Atemwege erhöht den Widerstand
 * enorm.
 */

const f: Frame = { w: 470, h: 290, pad: { l: 54, r: 16, t: 24, b: 46 }, x: [0.5, 2.5], y: [0, 40] }
const { sx, sy } = scales(f)

const curve: [number, number][] = Array.from({ length: 41 }, (_, i) => {
  const r = 0.5 + i * 0.05
  return [r, poiseuilleRelative(r)]
})

function line(pts: [number, number][]) {
  return pts.map(([a, b], i) => `${i ? 'L' : 'M'}${sx(a).toFixed(1)},${sy(Math.min(b, 40)).toFixed(1)}`).join('')
}

export default function PoiseuilleFlow(props: FigureProps) {
  const [ratio, setRatio] = useState(1)
  const rel = poiseuilleRelative(ratio)

  return (
    <Figure title="Hagen-Poiseuille: Fluss und Radius" interactive {...props}>
      <svg
        viewBox="0 0 720 290"
        className="chart"
        role="img"
        aria-label={`Relativer Fluss ${de(rel, 1)} beim Radiusfaktor ${de(ratio, 2)}`}
      >
        <Axes
          f={f}
          xTicks={[0.5, 1, 1.5, 2, 2.5]}
          yTicks={[0, 10, 20, 30, 40]}
          xLabel="Radius (Faktor)"
          yLabel="relativer Fluss"
          xFormat={(x) => `×${de(x, 1)}`}
          yFormat={(y) => `×${de(y, 0)}`}
        >
          <path d={line(curve)} fill="none" stroke="var(--brand)" strokeWidth={2.4} />
          <line
            x1={sx(ratio)}
            y1={sy(0)}
            x2={sx(ratio)}
            y2={sy(Math.min(rel, 40))}
            stroke="var(--fig-line)"
            strokeWidth={0.8}
            strokeDasharray="3 3"
          />
          <circle cx={sx(ratio)} cy={sy(Math.min(rel, 40))} r={5} fill="var(--fig-art)" />
        </Axes>

        <g transform="translate(512 70)">
          <text x={0} y={0} className="fig-note">
            relativer Fluss
          </text>
          <text x={0} y={28} className="fig-value" style={{ fontSize: 22, fill: 'var(--fig-art)' }}>
            ×{de(rel, rel < 10 ? 2 : 1)}
          </text>
          <text x={0} y={60} className="fig-note">
            bei Radius ×{de(ratio, 2)}
          </text>
          <text x={0} y={92} className="fig-value" style={{ fill: 'var(--text)' }}>
            Q ∝ r⁴
          </text>
          <text x={0} y={122} className="fig-note">
            Radius ×2 → Fluss ×16
          </text>
        </g>
      </svg>

      <div className="controls">
        <Slider
          label="Radius (Faktor)"
          value={ratio}
          min={0.5}
          max={2.5}
          step={0.05}
          unit="×"
          format={(x) => de(x, 2)}
          onChange={setRatio}
        />
        <p className="muted small">
          Die vierte Potenz macht den Radius zur mit Abstand wichtigsten Größe des Strömungswiderstands. Deshalb fließt Infusion durch eine
          kurze, dicke Venenkanüle ungleich schneller, und eine leichte Schleimhautschwellung im kindlichen Atemweg steigert den Widerstand
          drastisch.
        </p>
      </div>
    </Figure>
  )
}
