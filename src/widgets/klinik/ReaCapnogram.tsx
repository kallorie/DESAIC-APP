import Figure, { type FigureProps } from '../../components/Figure'
import { Axes } from '../physio/lib/chart'
import { scales, type Frame } from '../physio/lib/scale'
import { etco2Trend } from './models/rea'

/**
 * Kapnografie während der Reanimation: Sie bestätigt die Tubuslage, spiegelt
 * die Qualität der Kompressionen und zeigt einen Spontankreislauf oft als
 * plötzlichen Anstieg an.
 */

const f: Frame = { w: 720, h: 270, pad: { l: 52, r: 20, t: 24, b: 46 }, x: [0, 240], y: [0, 50] }
const { sx, sy } = scales(f)
const T_ROSC = 170

const trend = Array.from({ length: 481 }, (_, i) => {
  const t = i / 2
  const pause = t > 118 && t < 126
  const v = pause ? 6 : etco2Trend(t, T_ROSC)
  return `${i ? 'L' : 'M'}${sx(t).toFixed(1)},${sy(v).toFixed(1)}`
}).join('')

export default function ReaCapnogram(props: FigureProps) {
  return (
    <Figure title="Kapnografie während der Reanimation" {...props}>
      <svg viewBox="0 0 720 270" className="chart" role="img" aria-label="Endtidaler CO₂-Verlauf während CPR mit Anstieg bei ROSC">
        <Axes f={f} xTicks={[0, 60, 120, 180, 240]} yTicks={[0, 10, 20, 30, 40, 50]} xLabel="Zeit [s]" yLabel="etCO₂ [mmHg]">
          <rect x={sx(0)} y={sy(50)} width={sx(T_ROSC) - sx(0)} height={sy(0) - sy(50)} fill="var(--fig-fill)" />
          <line x1={sx(0)} y1={sy(25)} x2={sx(240)} y2={sy(25)} stroke="var(--warn)" strokeDasharray="4 3" />
          <path d={trend} fill="none" stroke="var(--fig-art)" strokeWidth={2.2} />
        </Axes>
        <text x={sx(4)} y={sy(25) - 6} className="fig-note" style={{ fontSize: 10.5, fill: 'var(--warn)' }}>
          Ziel ≥ 25 mmHg (3,3 kPa)
        </text>
        <text x={sx(10)} y={sy(44)} className="fig-note" style={{ fontSize: 10.5 }}>
          Thoraxkompression
        </text>
        <text x={sx(110)} y={sy(2) - 4} className="fig-note" style={{ fontSize: 10.5 }}>
          Pause: Abfall
        </text>
        <text x={sx(T_ROSC) + 8} y={sy(44)} className="fig-value" style={{ fontSize: 11, fill: 'var(--brand)' }}>
          ROSC: rascher Anstieg
        </text>
      </svg>
    </Figure>
  )
}
