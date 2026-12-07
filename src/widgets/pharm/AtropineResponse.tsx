import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { Axes } from './lib/pkChart'
import { de, scales, type Frame } from './lib/pkScale'
import { atropineHeartRate } from './models/vegetativ'

/**
 * Atropin blockiert die muskarinerge Vagusbremse am Herzen und steigert die
 * Herzfrequenz. Sehr kleine Dosen können über eine zentrale Vaguswirkung
 * zunächst paradox eine Bradykardie auslösen; ab etwa 0,5 mg überwiegt die
 * Tachykardie bis zu einem Plateau. Der Schieber liest die Dosiswirkung ab.
 */

const f: Frame = { w: 470, h: 290, pad: { l: 50, r: 16, t: 24, b: 46 }, x: [0, 3], y: [60, 125] }
const { sx, sy } = scales(f)

const curve: [number, number][] = Array.from({ length: 61 }, (_, i) => {
  const dose = (i / 60) * 3
  return [dose, atropineHeartRate(dose)]
})

function line(pts: [number, number][]) {
  return pts.map(([a, b], i) => `${i ? 'L' : 'M'}${sx(a).toFixed(1)},${sy(b).toFixed(1)}`).join('')
}

export default function AtropineResponse(props: FigureProps) {
  const [dose, setDose] = useState(1)
  const hr = atropineHeartRate(dose)
  const phase = dose < 0.5 ? 'paradoxe Bradykardie möglich' : dose >= 2 ? 'Plateau' : 'Tachykardie'

  return (
    <Figure title="Atropin: Dosiswirkung auf die Herzfrequenz" interactive {...props}>
      <svg viewBox="0 0 700 290" className="chart" role="img" aria-label={`Herzfrequenz ${de(hr, 0)} bei ${de(dose, 1)} mg Atropin`}>
        <Axes
          f={f}
          xTicks={[0, 0.5, 1, 1.5, 2, 2.5, 3]}
          yTicks={[60, 80, 100, 120]}
          xLabel="Atropindosis [mg]"
          yLabel="Herzfrequenz [/min]"
          xFormat={(v) => de(v, 1)}
          yFormat={(v) => de(v, 0)}
        >
          <line x1={sx(0)} x2={sx(3)} y1={sy(70)} y2={sy(70)} stroke="var(--fig-line)" strokeWidth={0.8} strokeDasharray="4 4" opacity={0.6} />
          <rect x={sx(0)} y={f.pad.t} width={sx(0.5) - sx(0)} height={f.h - f.pad.t - f.pad.b} fill="var(--fig-ven)" opacity={0.07} />
          <path d={line(curve)} fill="none" stroke="var(--brand)" strokeWidth={2.4} />
          <line x1={sx(dose)} y1={sy(60)} x2={sx(dose)} y2={sy(hr)} stroke="var(--fig-line)" strokeWidth={0.8} strokeDasharray="3 3" />
          <circle cx={sx(dose)} cy={sy(hr)} r={5} fill="var(--fig-art)" />
        </Axes>

        <g transform="translate(510 80)">
          <text x={0} y={0} className="fig-note">
            Herzfrequenz
          </text>
          <text x={0} y={26} className="fig-value" style={{ fontSize: 22, fill: 'var(--fig-art)' }}>
            {de(hr, 0)} /min
          </text>
          <text x={0} y={60} className="fig-note">
            bei {de(dose, 1)} mg
          </text>
          <text x={0} y={92} className="fig-value" style={{ fill: 'var(--text)' }}>
            {phase}
          </text>
        </g>
      </svg>

      <div className="controls">
        <Slider label="Atropindosis" value={dose} min={0} max={3} step={0.1} unit="mg" format={(v) => de(v, 1)} onChange={setDose} />
        <p className="fig-note">
          Zur Behandlung einer Bradykardie werden etwa 0,5 mg und mehr gegeben; Dosen darunter sind zu vermeiden, weil sie
          die Frequenz zunächst weiter senken können. Das Plateau spiegelt die vollständige Blockade der vagalen
          Herzbremse wider; darüber hinaus steigt die Frequenz nicht weiter.
        </p>
      </div>
    </Figure>
  )
}
