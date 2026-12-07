import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { Axes } from './lib/chart'
import { de, scales, type Frame } from './lib/scale'
import { macByAge } from './models/lebensphasen'

/**
 * Der Bedarf an volatilem Anästhetikum sinkt mit dem Alter: Die MAC fällt um
 * etwa 6 % je Lebensjahrzehnt. Der Schieber liest die relative MAC für ein
 * gegebenes Alter ab, bezogen auf den Wert bei 40 Jahren.
 */

const f: Frame = { w: 470, h: 280, pad: { l: 52, r: 16, t: 24, b: 46 }, x: [20, 90], y: [0.6, 1.2] }
const { sx, sy } = scales(f)

const curve: [number, number][] = Array.from({ length: 36 }, (_, i) => {
  const age = 20 + i * 2
  return [age, macByAge(age)]
})

function line(pts: [number, number][]) {
  return pts.map(([a, b], i) => `${i ? 'L' : 'M'}${sx(a).toFixed(1)},${sy(b).toFixed(1)}`).join('')
}

export default function MacByAge(props: FigureProps) {
  const [age, setAge] = useState(70)
  const mac = macByAge(age)

  return (
    <Figure title="MAC in Abhängigkeit vom Alter" interactive {...props}>
      <svg viewBox="0 0 700 280" className="chart" role="img" aria-label={`Relative MAC ${de(mac * 100, 0)} Prozent bei ${de(age, 0)} Jahren`}>
        <Axes
          f={f}
          xTicks={[20, 40, 60, 80, 90]}
          yTicks={[0.6, 0.8, 1, 1.2]}
          xLabel="Alter [Jahre]"
          yLabel="MAC relativ zu 40 Jahren"
          xFormat={(v) => de(v, 0)}
          yFormat={(v) => de(v, 1)}
        >
          <path d={line(curve)} fill="none" stroke="var(--brand)" strokeWidth={2.4} />
          <line x1={sx(age)} y1={sy(0.6)} x2={sx(age)} y2={sy(mac)} stroke="var(--fig-line)" strokeWidth={0.8} strokeDasharray="3 3" />
          <circle cx={sx(age)} cy={sy(mac)} r={5} fill="var(--fig-art)" />
        </Axes>

        <g transform="translate(510 80)">
          <text x={0} y={0} className="fig-note">
            relative MAC
          </text>
          <text x={0} y={28} className="fig-value" style={{ fontSize: 22, fill: 'var(--fig-art)' }}>
            {de(mac * 100, 0)} %
          </text>
          <text x={0} y={64} className="fig-note">
            bei {de(age, 0)} Jahren
          </text>
          <text x={0} y={96} className="fig-note">
            Faustregel: −6 % MAC
          </text>
          <text x={0} y={112} className="fig-note">
            je Lebensjahrzehnt.
          </text>
        </g>
      </svg>

      <div className="controls">
        <Slider label="Alter" value={age} min={20} max={90} step={1} unit="J" format={(v) => de(v, 0)} onChange={setAge} />
        <p className="fig-note">
          Der sinkende MAC steht stellvertretend für den allgemein geringeren Anästhetikabedarf im Alter. Auch
          intravenöse Hypnotika und Opioide sind zu reduzieren und langsamer zu titrieren, weil das ZNS empfindlicher
          reagiert und die Elimination verzögert ist.
        </p>
      </div>
    </Figure>
  )
}
