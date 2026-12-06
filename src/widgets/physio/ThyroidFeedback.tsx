import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { Axes } from './lib/chart'
import { de, scales, type Frame } from './lib/scale'
import { THYROID, tshFromT4 } from './models/endokrin'

/**
 * TSH und freies T4 stehen in gegenläufiger Beziehung. Ein kleiner Abfall des
 * T4 hebt das TSH stark an, weil die Rückkopplung logarithmisch arbeitet.
 * Deshalb ist das TSH der empfindlichste Suchtest der Schilddrüsenfunktion.
 */

const f: Frame = { w: 460, h: 290, pad: { l: 50, r: 16, t: 24, b: 46 }, x: [8, 26], y: [0, 8] }
const { sx, sy } = scales(f)

const curve: [number, number][] = Array.from({ length: 73 }, (_, i) => {
  const t4 = 8 + (i / 72) * 18
  return [t4, tshFromT4(t4)]
})

function line(pts: [number, number][]) {
  return pts.map(([a, b], i) => `${i ? 'L' : 'M'}${sx(a).toFixed(1)},${sy(Math.min(8, b)).toFixed(1)}`).join('')
}

export default function ThyroidFeedback(props: FigureProps) {
  const [ft4, setFt4] = useState(17)
  const tsh = tshFromT4(ft4)
  const [tn0, tn1] = THYROID.tshNormal
  const [fn0, fn1] = THYROID.ft4Normal
  const zustand = tsh > tn1 ? 'Hypothyreose' : tsh < tn0 ? 'Hyperthyreose' : 'euthyreot'
  const color = zustand === 'euthyreot' ? 'var(--fig-ven)' : zustand === 'Hyperthyreose' ? 'var(--bad)' : 'var(--warn)'

  return (
    <Figure title="Rückkopplung von TSH und freiem T4" interactive {...props}>
      <svg viewBox="0 0 700 290" className="chart" role="img" aria-label={`TSH von ${de(tsh, 2)} bei freiem T4 von ${de(ft4, 0)}`}>
        <Axes f={f} xTicks={[8, 12, 17, 22, 26]} yTicks={[0, 2, 4, 6, 8]} xLabel="freies T4 [pmol/l]" yLabel="TSH [mU/l]" yFormat={(v) => de(v, 0)}>
          {/* Normbereich T4 */}
          <rect x={sx(fn0)} y={f.pad.t} width={sx(fn1) - sx(fn0)} height={f.h - f.pad.t - f.pad.b} style={{ fill: 'var(--fig-ven)' }} opacity={0.08} />
          {/* Normbereich TSH */}
          <line x1={sx(8)} y1={sy(tn0)} x2={sx(26)} y2={sy(tn0)} stroke="var(--fig-line)" strokeWidth={0.6} strokeDasharray="3 3" />
          <line x1={sx(8)} y1={sy(tn1)} x2={sx(26)} y2={sy(tn1)} stroke="var(--fig-line)" strokeWidth={0.6} strokeDasharray="3 3" />
          <path d={line(curve)} fill="none" stroke="var(--fig-art)" strokeWidth={2.4} />
          <line x1={sx(ft4)} y1={sy(0)} x2={sx(ft4)} y2={sy(Math.min(8, tsh))} stroke="var(--fig-line)" strokeWidth={0.8} strokeDasharray="3 3" />
          <circle cx={sx(ft4)} cy={sy(Math.min(8, tsh))} r={5} fill="var(--fig-art)" />
        </Axes>

        <g transform="translate(500 60)">
          <text x={0} y={0} className="fig-note">
            TSH
          </text>
          <text x={0} y={26} className="fig-value" style={{ fontSize: 20, fill: 'var(--fig-art)' }}>
            {de(tsh, 2)} mU/l
          </text>
          <text x={0} y={58} className="fig-value" style={{ fill: color }}>
            {zustand}
          </text>
          <text x={0} y={96} className="fig-note">
            Peripher entstehen etwa
          </text>
          <text x={0} y={112} className="fig-note">
            80 % des T3 aus T4
          </text>
          <text x={0} y={128} className="fig-note">
            (Dejodierung).
          </text>
          <text x={0} y={160} className="fig-note">
            T3 ist das wirksame
          </text>
          <text x={0} y={176} className="fig-note">
            Hormon, T4 der Speicher.
          </text>
        </g>
      </svg>

      <div className="controls">
        <Slider label="freies T4" value={ft4} min={8} max={26} step={0.5} unit="pmol/l" format={(v) => de(v, 0)} onChange={setFt4} />
        <p className="fig-note">
          Bei primärer Schilddrüsenstörung bewegen sich TSH und T4 gegenläufig: niedriges T4 und hohes TSH bei der
          Hypothyreose, hohes T4 und niedriges TSH bei der Hyperthyreose. Bei sekundärer, hypophysärer Störung fehlt
          dieser Gegensatz.
        </p>
      </div>
    </Figure>
  )
}
