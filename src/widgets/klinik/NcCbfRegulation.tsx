import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { Axes } from '../physio/lib/chart'
import { de, scales, type Frame } from '../physio/lib/scale'
import { cbfCo2, cbfMap, cbfO2 } from './models/neuro'

/**
 * Regulation der Hirndurchblutung durch Blutdruck (Autoregulation),
 * paCO₂ und paO₂. Schematische Kurven für den Erwachsenen.
 */

type Mode = 'map' | 'co2' | 'o2'
const MODES: { id: Mode; label: string; x: [number, number]; ticks: number[]; unit: string; start: number }[] = [
  { id: 'map', label: 'MAD', x: [0, 200], ticks: [0, 50, 100, 150, 200], unit: 'MAD [mmHg]', start: 80 },
  { id: 'co2', label: 'paCO₂', x: [10, 90], ticks: [10, 20, 40, 60, 80], unit: 'paCO₂ [mmHg]', start: 40 },
  { id: 'o2', label: 'paO₂', x: [20, 160], ticks: [20, 50, 100, 150], unit: 'paO₂ [mmHg]', start: 100 },
]

export default function NcCbfRegulation(props: FigureProps) {
  const [mode, setMode] = useState<Mode>('co2')
  const [htn, setHtn] = useState(false)
  const [val, setVal] = useState(40)
  const m = MODES.find((x) => x.id === mode)!
  const f: Frame = { w: 470, h: 250, pad: { l: 56, r: 14, t: 16, b: 46 }, x: m.x, y: [0, 120] }
  const { sx, sy } = scales(f)
  const fn = (v: number) => (mode === 'map' ? cbfMap(v, htn ? 80 : 60, htn ? 180 : 150) : mode === 'co2' ? cbfCo2(v) : cbfO2(v))
  const xs = Array.from({ length: 161 }, (_, i) => m.x[0] + ((m.x[1] - m.x[0]) * i) / 160)
  const d = xs.map((x, i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(Math.min(120, fn(x))).toFixed(1)}`).join('')
  const v = Math.min(Math.max(val, m.x[0]), m.x[1])
  const flow = fn(v)
  const choose = (id: Mode) => {
    setMode(id)
    setVal(MODES.find((x) => x.id === id)!.start)
  }
  return (
    <Figure title="Regulation der Hirndurchblutung" interactive {...props}>
      <div className="chips row">
        {MODES.map((x) => (
          <button key={x.id} type="button" className={`chip ${x.id === mode ? 'on' : ''}`} onClick={() => choose(x.id)}>
            {x.label}
          </button>
        ))}
        {mode === 'map' && (
          <button type="button" className={`chip ${htn ? 'on' : ''}`} onClick={() => setHtn(!htn)}>
            chronische Hypertonie
          </button>
        )}
      </div>
      <svg viewBox="0 0 720 250" className="chart" role="img" aria-label={`${m.label} ${de(v)} mmHg: CBF ${de(flow)} ml/100 g/min`}>
        <Axes f={f} xTicks={m.ticks} yTicks={[0, 20, 50, 80, 120]} xLabel={m.unit} yLabel="CBF [ml/100 g/min]">
          <rect x={sx(m.x[0])} y={sy(20)} width={sx(m.x[1]) - sx(m.x[0])} height={sy(0) - sy(20)} fill="var(--bad)" opacity={0.08} />
          <line x1={sx(m.x[0])} x2={sx(m.x[1])} y1={sy(50)} y2={sy(50)} stroke="var(--fig-grid)" strokeDasharray="4 3" />
          <path d={d} fill="none" stroke="var(--fig-art)" strokeWidth={2.6} />
          <circle cx={sx(v)} cy={sy(Math.min(120, flow))} r={6} fill="var(--brand)" />
        </Axes>
        <g transform="translate(510 44)">
          <text x={0} y={0} className="fig-note">
            Hirndurchblutung
          </text>
          <text x={0} y={24} className="fig-value" style={{ fontSize: 18, fill: flow < 20 ? 'var(--bad)' : 'var(--text)' }}>
            {de(flow)} ml/100 g/min
          </text>
          <text x={0} y={58} className="fig-note">
            relativ zu 50 ml/100 g/min
          </text>
          <text x={0} y={82} className="fig-value" style={{ fontSize: 18, fill: 'var(--text)' }}>
            {flow >= 50 ? '+' : ''}
            {de(((flow - 50) / 50) * 100)} %
          </text>
          <text x={0} y={120} className="fig-note">
            unter 20: EEG-Verlangsamung, Ischämie
          </text>
        </g>
      </svg>
      <div className="controls">
        <Slider label={m.label} min={m.x[0]} max={m.x[1]} step={1} value={v} onChange={setVal} format={(x) => `${x} mmHg`} />
        <p className="muted small">
          {mode === 'map' &&
            'Zwischen etwa 60 und 150 mmHg hält die Autoregulation den Fluss konstant; bei chronischer Hypertonie ist das Plateau nach rechts verschoben. Trauma, Ischämie und hohe Dosen volatiler Anästhetika heben sie auf: Der Fluss folgt dann passiv dem Druck.'}
          {mode === 'co2' &&
            'Zwischen 20 und 80 mmHg ändert sich der Fluss um 2–4 % je mmHg paCO₂. Hyperventilation senkt Blutvolumen und ICP, aber unter etwa 30 mmHg droht eine Ischämie; die Wirkung lässt nach 6–24 h nach.'}
          {mode === 'o2' &&
            'Der paO₂ beeinflusst den Fluss erst unterhalb von etwa 50–60 mmHg; dann steigt er steil an. Hyperoxie senkt ihn kaum.'}
        </p>
      </div>
    </Figure>
  )
}
