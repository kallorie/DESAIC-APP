import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { de } from '../physio/lib/scale'
import { PVR_FACTORS, pulmonaryHypertension } from './models/begleit'

/**
 * Pulmonale Hypertonie: Wie perioperative Faktoren den Lungengefäßwiderstand
 * erhöhen und das Verhältnis von System- zu Pulmonaldruck verschieben.
 */

const W = 720
const MAXP = 120
const h = (p: number) => (Math.min(p, MAXP) / MAXP) * 150

export default function BgPulmHypertension(props: FigureProps) {
  const [base, setBase] = useState(35)
  const [map, setMap] = useState(70)
  const [active, setActive] = useState<string[]>(['hyperkapnie'])
  const r = pulmonaryHypertension(base, map, active)
  const toggle = (id: string) => setActive(active.includes(id) ? active.filter((a) => a !== id) : [...active, id])
  const color = r.state === 'kompensiert' ? 'var(--brand)' : r.state === 'gefährdet' ? 'var(--fig-cond)' : 'var(--bad)'
  const bars = [
    { label: 'MAP', v: map, fill: 'var(--fig-art)' },
    { label: 'mPAP', v: r.mpap, fill: 'var(--fig-ven)' },
  ]
  return (
    <Figure title="Pulmonale Hypertonie: Nachlast des rechten Ventrikels" interactive {...props}>
      <div className="chips row">
        {PVR_FACTORS.map((f) => (
          <button key={f.id} type="button" className={`chip ${active.includes(f.id) ? 'on' : ''}`} onClick={() => toggle(f.id)}>
            {f.label}
          </button>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} 210`} className="chart" role="img" aria-label={`mPAP ${Math.round(r.mpap)} mmHg, ${r.state}`}>
        <line x1={30} x2={330} y1={180} y2={180} stroke="var(--fig-line)" />
        {bars.map((b, i) => (
          <g key={b.label}>
            <rect x={60 + i * 140} y={180 - h(b.v)} width={90} height={h(b.v)} rx={4} fill={b.fill} opacity={0.75} />
            <text x={105 + i * 140} y={174 - h(b.v)} textAnchor="middle" className="fig-label">
              {Math.round(b.v)}
            </text>
            <text x={105 + i * 140} y={198} textAnchor="middle" className="fig-note">
              {b.label} (mmHg)
            </text>
          </g>
        ))}
        <g transform="translate(380,30)">
          <text x={0} y={0} className="fig-note">
            Rechter Ventrikel
          </text>
          <text x={0} y={26} className="fig-value" style={{ fontSize: 18, fill: color }}>
            {r.state}
          </text>
          <text x={0} y={60} className="fig-note">
            Verhältnis MAP / mPAP
          </text>
          <text x={0} y={84} className="fig-value" style={{ fontSize: 18, fill: color }}>
            {de(r.ratio, 1)}
          </text>
          <text x={0} y={118} className="fig-note" style={{ fontSize: 11 }}>
            Ziel: MAP deutlich über mPAP halten, damit
          </text>
          <text x={0} y={134} className="fig-note" style={{ fontSize: 11 }}>
            der rechte Ventrikel perfundiert bleibt.
          </text>
        </g>
      </svg>
      <div className="controls">
        <Slider label="mPAP in Ruhe" min={20} max={60} step={1} value={base} onChange={setBase} format={(v) => `${v} mmHg`} />
        <Slider label="Mittlerer arterieller Druck" min={40} max={110} step={1} value={map} onChange={setMap} format={(v) => `${v} mmHg`} />
        <p className="muted small">
          Die Multiplikatoren sind illustrativ. Fällt der Systemdruck, sinkt die Koronarperfusion des druckbelasteten rechten Ventrikels;
          Ischämie, Dilatation und weiterer Druckabfall bilden eine Spirale. Noradrenalin hebt den Systemdruck, ohne den
          Lungengefäßwiderstand wesentlich zu erhöhen.
        </p>
      </div>
    </Figure>
  )
}
