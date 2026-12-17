import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { middleEarPressure } from './models/hnoauge'

/** Druck im Mittelohr unter Lachgas und nach dem Abstellen. */

const W = 720
const H = 290
const T_MAX = 150
const px = (t: number) => 60 + (t / T_MAX) * (W - 110)
const py = (p: number) => 130 - (p / 400) * 95
const fmt = (v: number) => v.toLocaleString('de-DE', { maximumFractionDigits: 0 })

export default function HnoMiddleEar(props: FigureProps) {
  const [n2o, setN2o] = useState(0.6)
  const [stop, setStop] = useState(60)
  const [tubeOpen, setTubeOpen] = useState(true)
  const pts = Array.from({ length: T_MAX + 1 }, (_, t) => [t, middleEarPressure(t, n2o, tubeOpen, stop).pressure] as const)
  const now = middleEarPressure(stop + 30, n2o, tubeOpen, stop)
  const peak = Math.max(...pts.map((p) => p[1]))
  const trough = Math.min(...pts.map((p) => p[1]))
  return (
    <Figure title="Lachgas und Druck im Mittelohr" interactive {...props}>
      <div className="chips row">
        <button type="button" className={`chip ${tubeOpen ? 'on' : ''}`} onClick={() => setTubeOpen(true)}>
          Tuba Eustachii durchgängig
        </button>
        <button type="button" className={`chip ${!tubeOpen ? 'on' : ''}`} onClick={() => setTubeOpen(false)}>
          Tube verlegt (Otitis, Infekt, Adenoide)
        </button>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Spitzendruck ${fmt(peak)} mmHg, Tiefstdruck ${fmt(trough)} mmHg`}>
        <line x1={60} y1={py(0)} x2={W - 30} y2={py(0)} stroke="var(--fig-line)" />
        {[-300, -150, 0, 150, 300].map((p) => (
          <g key={p}>
            <text x={52} y={py(p) + 4} textAnchor="end" className="fig-note" style={{ fontSize: 10.5 }}>
              {fmt(p)}
            </text>
            <line x1={58} y1={py(p)} x2={62} y2={py(p)} stroke="var(--fig-line)" />
          </g>
        ))}
        <line x1={px(stop)} y1={py(390)} x2={px(stop)} y2={py(-310)} stroke="var(--fig-cond)" strokeDasharray="4 4" />
        <text x={px(stop) + 6} y={py(370)} className="fig-note" style={{ fontSize: 10.5 }}>
          Lachgas aus
        </text>
        <path d={pts.map(([t, p], i) => `${i ? 'L' : 'M'} ${px(t)} ${py(p)}`).join(' ')} fill="none" stroke="var(--brand)" strokeWidth={2.5} />
        {[0, 30, 60, 90, 120, 150].map((t) => (
          <text key={t} x={px(t)} y={H - 72} textAnchor="middle" className="fig-note" style={{ fontSize: 10.5 }}>
            {t}
          </text>
        ))}
        <text x={W - 30} y={H - 50} textAnchor="end" className="fig-note" style={{ fontSize: 10.5 }}>
          Minuten nach Beginn der Lachgaszufuhr
        </text>
        <text x={60} y={H - 16} className="fig-value" style={{ fontSize: 15, fill: now.risk === 'hoch' ? 'var(--bad)' : 'var(--brand)' }}>
          Spitzendruck {fmt(peak)} mmHg, 30 min nach dem Abstellen {fmt(now.pressure)} mmHg
        </text>
      </svg>
      <div className="controls">
        <Slider label="Lachgasanteil" min={0} max={0.7} step={0.05} value={n2o} onChange={setN2o} format={(v) => `${fmt(v * 100)} %`} />
        <Slider label="Lachgas abgestellt nach" min={10} max={120} step={5} value={stop} onChange={setStop} format={(v) => `${v} min`} />
        <p className="muted small">
          Lachgas strömt schneller in die luftgefüllten Räume des Mittelohrs, als Stickstoff sie verlassen kann; der Druck steigt bei
          geschlossener Tube innerhalb einer halben Stunde auf etwa 375 mmHg. Normalerweise entlüftet die Tuba Eustachii passiv ab 200 bis
          300 mmHg, was bei Otitis media, Infekten der oberen Atemwege, vergrößerten Adenoiden und nach Voroperationen gestört sein kann.
          Nach dem Abstellen entsteht innerhalb von etwa 75 Minuten ein Unterdruck bis −285 mmHg, der eine Trommelfellplastik abheben kann.
        </p>
      </div>
    </Figure>
  )
}
