import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { Axes } from './lib/chart'
import { de, scales, type Frame } from './lib/scale'
import { cardiacOutputPregnancy, hemoglobinPregnancy } from './models/lebensphasen'

/**
 * In der Schwangerschaft steigt das Herzzeitvolumen bis etwa zur 32. Woche auf
 * das rund 1,5-fache, während das Hämoglobin durch die stärkere Zunahme des
 * Plasmavolumens verdünnt wird (Dilutionsanämie). Der Schieber liest beide
 * Verläufe über die Schwangerschaftswochen ab.
 */

const f: Frame = { w: 470, h: 290, pad: { l: 50, r: 16, t: 24, b: 46 }, x: [0, 40], y: [0.9, 1.6] }
const { sx, sy } = scales(f)

const coCurve: [number, number][] = Array.from({ length: 41 }, (_, i) => [i, cardiacOutputPregnancy(i)])

function line(pts: [number, number][]) {
  return pts.map(([a, b], i) => `${i ? 'L' : 'M'}${sx(a).toFixed(1)},${sy(b).toFixed(1)}`).join('')
}

export default function PregnancyHemodynamics(props: FigureProps) {
  const [weeks, setWeeks] = useState(32)
  const co = cardiacOutputPregnancy(weeks)
  const hb = hemoglobinPregnancy(weeks)

  return (
    <Figure title="Kreislauf und Blut in der Schwangerschaft" interactive {...props}>
      <svg viewBox="0 0 700 290" className="chart" role="img" aria-label={`Herzzeitvolumen ${de(co * 100, 0)} Prozent und Hämoglobin ${de(hb, 1)} in Woche ${de(weeks, 0)}`}>
        <Axes
          f={f}
          xTicks={[0, 10, 20, 30, 40]}
          yTicks={[1, 1.2, 1.4, 1.6]}
          xLabel="Schwangerschaftswoche"
          yLabel="HZV relativ zum Ausgangswert"
          xFormat={(v) => de(v, 0)}
          yFormat={(v) => de(v, 1)}
        >
          <path d={line(coCurve)} fill="none" stroke="var(--fig-art)" strokeWidth={2.4} />
          <line x1={sx(weeks)} y1={sy(0.9)} x2={sx(weeks)} y2={sy(co)} stroke="var(--fig-line)" strokeWidth={0.8} strokeDasharray="3 3" />
          <circle cx={sx(weeks)} cy={sy(co)} r={5} fill="var(--fig-art)" />
        </Axes>

        <g transform="translate(510 66)">
          <text x={0} y={0} className="fig-note">
            Herzzeitvolumen
          </text>
          <text x={0} y={26} className="fig-value" style={{ fontSize: 20, fill: 'var(--fig-art)' }}>
            {de(co * 100, 0)} %
          </text>
          <text x={0} y={62} className="fig-note">
            Hämoglobin
          </text>
          <text x={0} y={88} className="fig-value" style={{ fontSize: 20, fill: 'var(--fig-ven)' }}>
            {de(hb, 1)} g/dl
          </text>
          <text x={0} y={122} className="fig-note">
            Plasma steigt stärker als
          </text>
          <text x={0} y={138} className="fig-note">
            die Erythrozytenmasse:
          </text>
          <text x={0} y={154} className="fig-note">
            Dilutionsanämie.
          </text>
          <text x={0} y={182} className="fig-note">
            Unter Wehen steigt das HZV
          </text>
          <text x={0} y={198} className="fig-note">
            zusätzlich kurzzeitig an.
          </text>
        </g>
      </svg>

      <div className="controls">
        <Slider label="Schwangerschaftswoche" value={weeks} min={0} max={40} step={1} unit="SSW" format={(v) => de(v, 0)} onChange={setWeeks} />
        <p className="fig-note">
          Das erhöhte Herzzeitvolumen und das Blutvolumen schaffen eine Reserve für den Blutverlust unter der Geburt. Das
          niedrigere Hämoglobin ist eine Verdünnung, keine echte Anämie; die Sauerstofftransportkapazität bleibt durch das
          größere Volumen erhalten.
        </p>
      </div>
    </Figure>
  )
}
