import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { summation } from './models/neuro'

/** Zeitliche und räumliche Summation postsynaptischer Potenziale. */

const fmt = (v: number, d = 1) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })
const W = 720
const py = (mv: number) => 150 - (mv + 75) * 4.5

export default function SynapticSummation(props: FigureProps) {
  const [inputs, setInputs] = useState(4)
  const [interval, setIntervalMs] = useState(5)
  const [inhibitory, setInhibitory] = useState(0)
  const r = summation(inputs, interval, inhibitory)
  const steps = Array.from({ length: inputs }, (_, i) => summation(i + 1, interval, i + 1 === inputs ? inhibitory : 0).potential)
  const x = (i: number) => 90 + i * ((W - 160) / Math.max(inputs, 1))
  return (
    <Figure title="Summation postsynaptischer Potenziale" interactive {...props}>
      <svg viewBox={`0 0 ${W} 210`} className="chart" role="img" aria-label={`Membranpotenzial ${fmt(r.potential)} mV, ${r.fires ? 'Aktionspotenzial' : 'unterschwellig'}`}>
        <line x1={80} y1={py(-55)} x2={W - 40} y2={py(-55)} stroke="var(--bad)" strokeDasharray="5 4" />
        <text x={W - 44} y={py(-55) - 6} textAnchor="end" className="fig-note" style={{ fontSize: 10.5 }}>
          Schwelle −55 mV
        </text>
        <line x1={80} y1={py(-70)} x2={W - 40} y2={py(-70)} stroke="var(--fig-line)" />
        <text x={W - 44} y={py(-70) - 6} textAnchor="end" className="fig-note" style={{ fontSize: 10.5 }}>
          Ruhe −70 mV
        </text>
        <path
          d={steps.map((mv, i) => `${i ? 'L' : 'M'} ${x(i)} ${py(mv)}`).join(' ')}
          fill="none"
          stroke="var(--brand)"
          strokeWidth={2.5}
        />
        {steps.map((mv, i) => (
          <circle key={i} cx={x(i)} cy={py(mv)} r={4} fill="var(--brand)" />
        ))}
        <text x={20} y={30} className="fig-value" style={{ fontSize: 17, fill: r.fires ? 'var(--bad)' : 'var(--brand)' }}>
          {fmt(r.potential)} mV · {r.fires ? 'Aktionspotenzial' : 'unterschwellig'}
        </text>
        <text x={20} y={196} className="fig-note">
          {inputs} erregende Eingänge im Abstand von {interval} ms, {inhibitory} hemmende Eingänge; Zeitkonstante 15 ms
        </text>
      </svg>
      <div className="controls">
        <Slider label="Erregende Eingänge" min={1} max={12} step={1} value={inputs} onChange={setInputs} format={(v) => `${v}`} />
        <Slider label="Abstand der Eingänge" min={1} max={40} step={1} value={interval} onChange={setIntervalMs} format={(v) => `${v} ms`} />
        <Slider label="Hemmende Eingänge" min={0} max={6} step={1} value={inhibitory} onChange={setInhibitory} format={(v) => `${v}`} />
        <p className="muted small">
          Ein einzelnes erregendes postsynaptisches Potenzial erreicht die Schwelle nie. Erst die Summation vieler Eingänge, zeitlich rasch
          hintereinander oder räumlich gleichzeitig an verschiedenen Synapsen, depolarisiert den Axonhügel bis zur Schwelle. Hemmende
          Eingänge wirken gegenläufig; liegen die Eingänge weit auseinander, klingt jedes Potenzial vorher ab.
        </p>
      </div>
    </Figure>
  )
}
