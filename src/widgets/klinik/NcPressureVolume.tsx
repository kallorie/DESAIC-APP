import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { Axes } from '../physio/lib/chart'
import { de, scales, type Frame } from '../physio/lib/scale'
import { cpp, icp, icpPhase } from './models/neuro'

/**
 * Intrakranielle Druck-Volumen-Kurve (Monro-Kellie): Nach Erschöpfung der
 * Reserveräume lassen schon kleine Volumenzunahmen den ICP steil ansteigen.
 * Exponentielles Modell mit Druck-Volumen-Index.
 */

const f: Frame = { w: 470, h: 260, pad: { l: 56, r: 14, t: 16, b: 46 }, x: [0, 40], y: [0, 60] }
const { sx, sy } = scales(f)
const V = Array.from({ length: 81 }, (_, i) => i * 0.5)
const clip = (pts: [number, number][]) => pts.filter(([, p]) => p <= 60)

export default function NcPressureVolume(props: FigureProps) {
  const [vol, setVol] = useState(8)
  const [pvi, setPvi] = useState(25)
  const [map, setMap] = useState(80)
  const p = icp(vol, pvi)
  const c = cpp(map, p)
  const phase = icpPhase(p)
  const color = phase === 'dekompensiert' ? 'var(--bad)' : phase === 'grenzwertig' ? 'var(--fig-cond)' : 'var(--brand)'
  const path = (k: number) =>
    clip(V.map((v) => [v, icp(v, k)]))
      .map(([v, q], i) => `${i ? 'L' : 'M'}${sx(v).toFixed(1)},${sy(q).toFixed(1)}`)
      .join('')
  const d = path(pvi)
  const dRef = path(25)
  const dv = Math.min(40, vol + 3)
  return (
    <Figure title="Intrakranielle Druck-Volumen-Kurve" interactive {...props}>
      <svg viewBox="0 0 720 260" className="chart" role="img" aria-label={`Zusatzvolumen ${vol} ml: ICP ${de(p)} mmHg, CPP ${de(c)} mmHg`}>
        <Axes
          f={f}
          xTicks={[0, 10, 20, 30, 40]}
          yTicks={[0, 15, 22, 40, 60]}
          xLabel="zusätzliches intrakranielles Volumen [ml]"
          yLabel="ICP [mmHg]"
        >
          <rect x={sx(0)} y={sy(60)} width={sx(40) - sx(0)} height={sy(22) - sy(60)} fill="var(--bad)" opacity={0.07} />
          <line x1={sx(0)} x2={sx(40)} y1={sy(22)} y2={sy(22)} stroke="var(--bad)" strokeDasharray="5 4" />
          {pvi !== 25 && <path d={dRef} fill="none" stroke="var(--fig-line)" strokeDasharray="4 3" />}
          <path d={d} fill="none" stroke="var(--fig-art)" strokeWidth={2.6} />
          {icp(dv, pvi) <= 60 && (
            <g stroke={color} strokeWidth={1.6}>
              <line x1={sx(vol)} x2={sx(dv)} y1={sy(Math.min(60, p))} y2={sy(Math.min(60, p))} strokeDasharray="3 2" />
              <line x1={sx(dv)} x2={sx(dv)} y1={sy(Math.min(60, p))} y2={sy(Math.min(60, icp(dv, pvi)))} strokeDasharray="3 2" />
            </g>
          )}
          <circle cx={sx(vol)} cy={sy(Math.min(60, p))} r={6} fill={color} />
        </Axes>
        <g transform="translate(510 40)">
          <text x={0} y={0} className="fig-note">
            ICP
          </text>
          <text x={0} y={24} className="fig-value" style={{ fontSize: 18, fill: color }}>
            {p > 99 ? '> 99' : de(p)} mmHg
          </text>
          <text x={0} y={58} className="fig-note">
            CPP = MAD − ICP
          </text>
          <text x={0} y={82} className="fig-value" style={{ fontSize: 18, fill: c < 60 ? 'var(--bad)' : 'var(--text)' }}>
            {de(Math.max(c, -99))} mmHg
          </text>
          <text x={0} y={116} className="fig-note">
            +3 ml erhöhen den ICP um
          </text>
          <text x={0} y={140} className="fig-value" style={{ fontSize: 18, fill: 'var(--text)' }}>
            {de(icp(vol + 3, pvi) - p)} mmHg
          </text>
          <text x={0} y={174} className="fig-note">
            Phase: {phase}
          </text>
        </g>
      </svg>
      <div className="controls">
        <Slider label="Zusätzliches Volumen" min={0} max={40} step={1} value={vol} onChange={setVol} format={(v) => `${v} ml`} />
        <Slider label="Druck-Volumen-Index" min={10} max={30} step={1} value={pvi} onChange={setPvi} format={(v) => `${v} ml`} />
        <Slider label="MAD" min={50} max={110} step={5} value={map} onChange={setMap} format={(v) => `${v} mmHg`} />
        <p className="muted small">
          Tumor, Blutung, Ödem, Liquorstau oder ein vermehrtes Blutvolumen bilden das Zusatzvolumen. Ein kleiner Druck-Volumen-Index
          bedeutet geringe Reserve. Ab etwa 20–22 mmHg wird behandelt; der CPP soll 60–70 mmHg nicht unterschreiten.
        </p>
      </div>
    </Figure>
  )
}
