import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { Axes } from './lib/pkChart'
import { de, scales, type Frame } from './lib/pkScale'
import { baroreflexHeartRate } from './models/vegetativ'

/**
 * Der Barorezeptorreflex hält den Blutdruck konstant: Steigt der mittlere
 * arterielle Druck, senken die Barorezeptoren über den Parasympathikus die
 * Herzfrequenz; fällt er, überwiegt der Sympathikus und die Frequenz steigt.
 * Der Schieber liest die Reflexantwort ab.
 */

const f: Frame = { w: 470, h: 290, pad: { l: 50, r: 16, t: 24, b: 46 }, x: [40, 180], y: [40, 130] }
const { sx, sy } = scales(f)

const curve: [number, number][] = Array.from({ length: 29 }, (_, i) => {
  const map = 40 + i * 5
  return [map, baroreflexHeartRate(map)]
})

function line(pts: [number, number][]) {
  return pts.map(([a, b], i) => `${i ? 'L' : 'M'}${sx(a).toFixed(1)},${sy(b).toFixed(1)}`).join('')
}

export default function BaroreflexLoop(props: FigureProps) {
  const [map, setMap] = useState(90)
  const hr = baroreflexHeartRate(map)
  const dominant = map > 95 ? 'Parasympathikus bremst' : map < 85 ? 'Sympathikus beschleunigt' : 'ausgeglichen'

  return (
    <Figure title="Barorezeptorreflex: Blutdruck und Herzfrequenz" interactive {...props}>
      <svg viewBox="0 0 700 290" className="chart" role="img" aria-label={`Herzfrequenz ${de(hr, 0)} bei mittlerem Druck ${de(map, 0)}`}>
        <Axes
          f={f}
          xTicks={[40, 70, 90, 120, 150, 180]}
          yTicks={[40, 70, 100, 130]}
          xLabel="mittlerer arterieller Druck [mmHg]"
          yLabel="Herzfrequenz [/min]"
          xFormat={(v) => de(v, 0)}
          yFormat={(v) => de(v, 0)}
        >
          <path d={line(curve)} fill="none" stroke="var(--brand)" strokeWidth={2.4} />
          <line x1={sx(map)} y1={sy(40)} x2={sx(map)} y2={sy(hr)} stroke="var(--fig-line)" strokeWidth={0.8} strokeDasharray="3 3" />
          <circle cx={sx(map)} cy={sy(hr)} r={5} fill="var(--fig-art)" />
        </Axes>

        <g transform="translate(510 74)">
          <text x={0} y={0} className="fig-note">
            Herzfrequenz
          </text>
          <text x={0} y={26} className="fig-value" style={{ fontSize: 22, fill: 'var(--fig-art)' }}>
            {de(hr, 0)} /min
          </text>
          <text x={0} y={60} className="fig-note">
            bei {de(map, 0)} mmHg
          </text>
          <text x={0} y={92} className="fig-value" style={{ fill: 'var(--text)' }}>
            {dominant}
          </text>
          <text x={0} y={124} className="fig-note">
            Afferenz: Karotissinus
          </text>
          <text x={0} y={140} className="fig-note">
            und Aortenbogen.
          </text>
        </g>
      </svg>

      <div className="controls">
        <Slider label="mittlerer arterieller Druck" value={map} min={40} max={180} step={5} unit="mmHg" format={(v) => de(v, 0)} onChange={setMap} />
        <p className="fig-note">
          Der Reflex ist schnell und parasympathisch dominiert, solange der Druck hoch ist. Opioide und volatile
          Anästhetika dämpfen ihn, sodass die reflektorische Tachykardie bei Hypotonie ausbleiben kann. Ein akuter
          Druckanstieg, etwa durch einen Vasopressor, löst eine deutliche Reflexbradykardie aus.
        </p>
      </div>
    </Figure>
  )
}
