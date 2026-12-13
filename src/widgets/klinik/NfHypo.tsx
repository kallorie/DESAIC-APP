import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { de } from '../physio/lib/scale'
import { hypothermiaStage } from './models/notfaelle'

/**
 * Akzidentelle Hypothermie: Stadien nach Kerntemperatur und Klinik,
 * Wiedererwärmung und Indikation zur extrakorporalen Erwärmung.
 */

const W = 720
const TMIN = 20
const TMAX = 37
const x = (t: number) => 20 + ((t - TMIN) / (TMAX - TMIN)) * (W - 40)
const BANDS = [
  { from: 20, to: 28, label: 'schwer', tone: 'var(--fig-ven)', op: 0.45 },
  { from: 28, to: 32, label: 'mittel', tone: 'var(--fig-ven)', op: 0.3 },
  { from: 32, to: 35, label: 'mild', tone: 'var(--fig-ven)', op: 0.15 },
  { from: 35, to: 37, label: 'normal', tone: 'var(--brand)', op: 0.15 },
]

export default function NfHypo(props: FigureProps) {
  const [temp, setTemp] = useState(29)
  const [arrest, setArrest] = useState(false)
  const [unstable, setUnstable] = useState(false)
  const s = hypothermiaStage({ temp, arrest, unstable })
  const color = s.stage === 'Kreislaufstillstand' ? 'var(--bad)' : 'var(--fig-ven)'
  return (
    <Figure title="Akzidentelle Hypothermie" interactive {...props}>
      <div className="chips row">
        <button type="button" className={`chip ${unstable ? 'on' : ''}`} onClick={() => setUnstable(!unstable)}>
          Kreislauf instabil
        </button>
        <button type="button" className={`chip ${arrest ? 'on' : ''}`} onClick={() => setArrest(!arrest)}>
          Kreislaufstillstand
        </button>
      </div>
      <svg viewBox={`0 0 ${W} 220`} className="chart" role="img" aria-label={`${de(temp, 1)} °C: ${s.stage}`}>
        {BANDS.map((b) => (
          <g key={b.label}>
            <rect x={x(b.from)} y={20} width={x(b.to) - x(b.from) - 2} height={30} rx={4} fill={b.tone} opacity={b.op} />
            <text x={x(b.from) + 10} y={40} className="fig-note" style={{ fontSize: 11 }}>
              {b.label}
            </text>
          </g>
        ))}
        {[20, 24, 28, 30, 32, 35, 37].map((t) => (
          <text key={t} x={x(t)} y={68} textAnchor="middle" className="fig-note" style={{ fontSize: 10.5 }}>
            {t}
          </text>
        ))}
        <text x={W - 20} y={84} textAnchor="end" className="fig-note" style={{ fontSize: 10.5 }}>
          Kerntemperatur, °C
        </text>
        <line x1={x(30)} x2={x(30)} y1={14} y2={56} stroke="var(--bad)" strokeDasharray="4 3" strokeWidth={1.5} />
        <path d={`M ${x(temp)} 20 l -7 -11 h 14 z`} fill="var(--text)" />
        <g transform="translate(20,108)">
          <text x={0} y={0} className="fig-note">
            Stadium
          </text>
          <text x={0} y={24} className="fig-value" style={{ fontSize: 17, fill: color }}>
            {s.stage} ({de(temp, 1)} °C)
          </text>
          <text x={0} y={44} className="fig-note">
            {s.clinic}
          </text>
          <text x={420} y={0} className="fig-note">
            Zentrum mit ECLS
          </text>
          <text x={420} y={24} className="fig-value" style={{ fontSize: 17, fill: s.ecls ? 'var(--bad)' : 'var(--brand)' }}>
            {s.ecls ? 'ja' : 'nicht nötig'}
          </text>
          <text x={0} y={86} className="fig-label">
            {s.warming}
          </text>
        </g>
      </svg>
      <div className="controls">
        <Slider label="Kerntemperatur" min={20} max={36} step={0.5} value={temp} onChange={setTemp} format={(v) => `${de(v, 1)} °C`} />
        <p className="muted small">
          Gemessen wird ösophageal (beim intubierten Patienten) oder epitympanal. Unter 30 °C steigt das Risiko für Kammerflimmern; die
          gestrichelte Linie markiert diese Schwelle. Bei Lawinenverschüttung und Kalium über 12 mmol/l ist ein Überleben unwahrscheinlich.
        </p>
      </div>
    </Figure>
  )
}
