import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { Axes } from './lib/chart'
import { de, scales, type Frame } from './lib/scale'
import { cortisolCircadian, SURGICAL_STRESS } from './models/endokrin'

/**
 * Kortisol folgt einem Tagesrhythmus mit einem Gipfel am frühen Morgen und
 * einem Tief am Abend. Ein chirurgischer Reiz hebt die Produktion um ein
 * Vielfaches und hebt den Rhythmus vorübergehend auf.
 */

const f: Frame = { w: 470, h: 290, pad: { l: 50, r: 16, t: 24, b: 46 }, x: [0, 24], y: [0, 100] }
const { sx, sy } = scales(f)

const base: [number, number][] = Array.from({ length: 49 }, (_, i) => {
  const h = (i / 48) * 24
  return [h, cortisolCircadian(h)]
})

function line(pts: [number, number][], k: number) {
  return pts.map(([a, b], i) => `${i ? 'L' : 'M'}${sx(a).toFixed(1)},${sy(Math.min(100, b * k)).toFixed(1)}`).join('')
}

export default function CortisolRhythm(props: FigureProps) {
  const [hour, setHour] = useState(8)
  const [stress, setStress] = useState(0)
  const factor = stress === 0 ? 1 : SURGICAL_STRESS[stress - 1].faktor
  const value = cortisolCircadian(hour) * factor

  return (
    <Figure title="Kortisol-Tagesrhythmus und Stressantwort" interactive {...props}>
      <svg viewBox="0 0 700 290" className="chart" role="img" aria-label={`Kortisolspiegel ${de(value, 0)} zur Stunde ${de(hour, 0)}`}>
        <Axes
          f={f}
          xTicks={[0, 6, 8, 12, 18, 24]}
          yTicks={[0, 25, 50, 75, 100]}
          xLabel="Uhrzeit [h]"
          yLabel="Kortisol [µg/dl]"
          xFormat={(v) => de(v, 0)}
          yFormat={(v) => de(v, 0)}
        >
          <path d={line(base, 1)} fill="none" stroke="var(--fig-line)" strokeWidth={1.2} strokeDasharray="4 4" opacity={0.6} />
          {factor > 1 && <path d={line(base, factor)} fill="none" stroke="var(--fig-art)" strokeWidth={2.4} />}
          <line x1={sx(hour)} y1={sy(0)} x2={sx(hour)} y2={sy(Math.min(100, value))} stroke="var(--fig-line)" strokeWidth={0.8} strokeDasharray="3 3" />
          <circle cx={sx(hour)} cy={sy(Math.min(100, value))} r={5} fill="var(--fig-art)" />
        </Axes>

        <g transform="translate(510 60)">
          <text x={0} y={0} className="fig-note">
            aktueller Spiegel
          </text>
          <text x={0} y={26} className="fig-value" style={{ fontSize: 20, fill: 'var(--fig-art)' }}>
            {de(value, 0)} µg/dl
          </text>
          <text x={0} y={58} className="fig-note">
            {stress === 0 ? 'ohne Stress' : `Faktor ${de(factor, 0)}×`}
          </text>
          <text x={0} y={96} className="fig-note">
            Tagesproduktion normal
          </text>
          <text x={0} y={112} className="fig-note">
            etwa 20 mg, unter
          </text>
          <text x={0} y={128} className="fig-note">
            Stress ein Vielfaches.
          </text>
        </g>
      </svg>

      <div className="controls">
        <Slider label="Uhrzeit" value={hour} min={0} max={24} step={1} unit="h" format={(v) => de(v, 0)} onChange={setHour} />
        <div className="segmented">
          <button type="button" className={stress === 0 ? 'is-active' : ''} onClick={() => setStress(0)}>
            kein Stress
          </button>
          {SURGICAL_STRESS.map((s, i) => (
            <button key={s.stufe} type="button" className={stress === i + 1 ? 'is-active' : ''} onClick={() => setStress(i + 1)}>
              {s.stufe}er Eingriff
            </button>
          ))}
        </div>
        <p className="fig-note">
          Der physiologische Gipfel am Morgen erklärt, warum eine Dexamethason-Suppression am Abend getestet wird.
          Ein großer Eingriff hebt die Kortisolproduktion auf das Mehrfache; sie klingt über wenige Tage wieder ab.
        </p>
      </div>
    </Figure>
  )
}
