import { useMemo, useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { Axes } from '../physio/lib/chart'
import { de, scales, type Frame } from '../physio/lib/scale'
import { cppSeries } from './models/rea'

/**
 * Der koronare Perfusionsdruck baut sich erst über mehrere Kompressionen auf
 * und bricht in jeder Unterbrechung rasch zusammen. Jede Pause kostet daher
 * mehr Perfusion als ihre eigene Dauer.
 */

const f: Frame = { w: 500, h: 260, pad: { l: 52, r: 14, t: 18, b: 46 }, x: [0, 60], y: [0, 30] }
const { sx, sy } = scales(f)

export default function ReaCppCompression(props: FigureProps) {
  const [pause, setPause] = useState(6)
  const r = useMemo(() => cppSeries(pause), [pause])
  const path = r.samples.map((s, i) => `${i ? 'L' : 'M'}${sx(s.t).toFixed(1)},${sy(s.cpp).toFixed(1)}`).join('')
  const pauses: [number, number][] = []
  let start: number | null = null
  for (const s of r.samples) {
    if (!s.compressing && start === null) start = s.t
    if (s.compressing && start !== null) {
      pauses.push([start, s.t])
      start = null
    }
  }
  if (start !== null) pauses.push([start, 60])
  return (
    <Figure title="Koronarer Perfusionsdruck und Unterbrechungen" interactive {...props}>
      <svg
        viewBox="0 0 720 260"
        className="chart"
        role="img"
        aria-label={`Pause ${pause} s: mittlerer Perfusionsdruck ${de(r.mean, 0)} mmHg, Kompressionsanteil ${de(r.fraction * 100, 0)} %`}
      >
        <Axes f={f} xTicks={[0, 10, 20, 30, 40, 50, 60]} yTicks={[0, 10, 20, 30]} xLabel="Zeit [s]" yLabel="CPP [mmHg]">
          {pauses.map(([a, b]) => (
            <rect key={a} x={sx(a)} y={sy(30)} width={sx(b) - sx(a)} height={sy(0) - sy(30)} fill="var(--bad-soft)" />
          ))}
          <line x1={sx(0)} y1={sy(15)} x2={sx(60)} y2={sy(15)} stroke="var(--warn)" strokeDasharray="4 3" />
          <path d={path} fill="none" stroke="var(--fig-art)" strokeWidth={2.2} />
        </Axes>
        <text x={sx(60) - 4} y={sy(15) - 6} textAnchor="end" className="fig-note" style={{ fontSize: 10.5 }}>
          15 mmHg
        </text>
        <g transform="translate(540 50)">
          <text x={0} y={0} className="fig-note">
            mittlerer CPP
          </text>
          <text x={0} y={30} className="fig-value" style={{ fontSize: 22, fill: 'var(--fig-art)' }}>
            {de(r.mean, 0)} mmHg
          </text>
          <text x={0} y={70} className="fig-note">
            Kompressionsanteil
          </text>
          <text x={0} y={100} className="fig-value" style={{ fontSize: 22, fill: r.fraction >= 0.8 ? 'var(--brand)' : 'var(--bad)' }}>
            {de(r.fraction * 100, 0)} %
          </text>
          <rect x={0} y={130} width={14} height={10} fill="var(--bad-soft)" />
          <text x={20} y={139} className="fig-note" style={{ fontSize: 10.5 }}>
            Unterbrechung
          </text>
        </g>
      </svg>
      <div className="controls">
        <Slider
          label="Pause nach je 30 Kompressionen"
          min={0}
          max={20}
          step={1}
          value={pause}
          onChange={setPause}
          format={(v) => (v ? `${v} s` : 'keine')}
        />
        <p className="muted small">
          Schematisches Modell bei 110 Kompressionen pro Minute. Ein CPP unter etwa 15 mmHg geht mit geringer Aussicht auf einen
          Spontankreislauf einher; angestrebt wird ein Kompressionsanteil über 80 %.
        </p>
      </div>
    </Figure>
  )
}
