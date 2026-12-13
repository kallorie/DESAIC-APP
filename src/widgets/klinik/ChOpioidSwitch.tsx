import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { de } from '../physio/lib/scale'
import { OPIOIDS, opioidRotation } from './models/chronschmerz'

/**
 * Opioidumstellung über orale Morphinäquivalente mit Dosisreduktion wegen
 * inkompletter Kreuztoleranz und Bedarfsdosis.
 */

const W = 720
const MAXOME = 300
const x = (ome: number) => 20 + (Math.min(ome, MAXOME) / MAXOME) * (W - 40)

export default function ChOpioidSwitch(props: FigureProps) {
  const [fromId, setFromId] = useState('oxycodon')
  const [toId, setToId] = useState('hydromorphon')
  const [dose, setDose] = useState(60)
  const [red, setRed] = useState(30)
  const from = OPIOIDS.find((o) => o.id === fromId) ?? OPIOIDS[0]
  const to = OPIOIDS.find((o) => o.id === toId) ?? OPIOIDS[0]
  const r = opioidRotation(fromId, dose, toId, red / 100)
  const pick = (id: string) => {
    const o = OPIOIDS.find((p) => p.id === id) ?? OPIOIDS[0]
    setFromId(id)
    setDose(Math.min(dose, o.max))
  }
  const fmt = (v: number) => de(v, v < 10 ? 1 : 0)
  return (
    <Figure title="Opioidumstellung" interactive {...props}>
      <div className="chips row">
        <span className="muted small" style={{ minWidth: '4em', alignSelf: 'center' }}>
          von
        </span>
        {OPIOIDS.map((o) => (
          <button key={o.id} type="button" className={`chip ${o.id === fromId ? 'on' : ''}`} onClick={() => pick(o.id)}>
            {o.label}
          </button>
        ))}
      </div>
      <div className="chips row">
        <span className="muted small" style={{ minWidth: '4em', alignSelf: 'center' }}>
          auf
        </span>
        {OPIOIDS.map((o) => (
          <button key={o.id} type="button" className={`chip ${o.id === toId ? 'on' : ''}`} onClick={() => setToId(o.id)}>
            {o.label}
          </button>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} 200`} className="chart" role="img" aria-label={`${r.ome} mg orales Morphinäquivalent`}>
        <rect x={x(0)} y={24} width={x(120) - x(0)} height={22} rx={4} fill="var(--brand)" opacity={0.18} />
        <rect x={x(120)} y={24} width={x(MAXOME) - x(120)} height={22} rx={4} fill="var(--bad)" opacity={0.15} />
        <text x={x(60)} y={39} textAnchor="middle" className="fig-note" style={{ fontSize: 10.5 }}>
          übliche Langzeitdosis
        </text>
        <text x={x(210)} y={39} textAnchor="middle" className="fig-note" style={{ fontSize: 10.5 }}>
          über 120 mg/d nur ausnahmsweise
        </text>
        <path d={`M ${x(r.ome)} 22 l -7 -11 h 14 z`} fill="var(--text)" />
        {[0, 60, 120, 180, 240, 300].map((t) => (
          <text key={t} x={x(t)} y={62} textAnchor="middle" className="fig-note" style={{ fontSize: 10.5 }}>
            {t}
          </text>
        ))}
        <text x={W - 20} y={78} textAnchor="end" className="fig-note" style={{ fontSize: 10.5 }}>
          orales Morphinäquivalent, mg/d
        </text>
        <g transform="translate(20,108)">
          <text x={0} y={0} className="fig-note">
            Morphinäquivalent
          </text>
          <text x={0} y={24} className="fig-value" style={{ fontSize: 17, fill: r.highDose ? 'var(--bad)' : 'var(--text)' }}>
            {fmt(r.ome)} mg/d
          </text>
          <text x={220} y={0} className="fig-note">
            {to.label}: rechnerisch
          </text>
          <text x={220} y={24} className="fig-value" style={{ fontSize: 17 }}>
            {fmt(r.equivalent)} {to.unit}
          </text>
          <text x={470} y={0} className="fig-note">
            Startdosis (−{red} %)
          </text>
          <text x={470} y={24} className="fig-value" style={{ fontSize: 17, fill: 'var(--brand)' }}>
            {fmt(r.start)} {to.unit}
          </text>
          <text x={0} y={66} className="fig-label">
            Bedarfsmedikation: etwa {fmt(r.rescue)} mg Morphin oral (ein Sechstel der Tagesdosis) bzw. Äquivalent
          </text>
        </g>
      </svg>
      <div className="controls">
        <Slider
          label={`Tagesdosis ${from.label}`}
          min={from.step}
          max={from.max}
          step={from.step}
          value={dose}
          onChange={setDose}
          format={(v) => `${de(v, v % 1 ? 1 : 0)} ${from.unit}`}
        />
        <Slider label="Reduktion bei Umstellung" min={0} max={50} step={5} value={red} onChange={setRed} format={(v) => `${v} %`} />
        <p className="muted small">
          Die Faktoren sind gerundete Mittelwerte; die Literatur gibt Spannen an. Wegen inkompletter Kreuztoleranz wird die neue Substanz um
          25–50 % niedriger begonnen und nach Wirkung titriert. Transdermale Systeme erreichen ihr Plateau erst nach 12–24 h.
        </p>
      </div>
    </Figure>
  )
}
