import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { doakPauseHours, type Bleeding, type Doak } from './models/prepacu'

/**
 * Letzte DOAK-Einnahme vor elektiven Eingriffen in Abhängigkeit von Substanz,
 * Nierenfunktion und eingriffsbezogenem Blutungsrisiko (nach DGAI/DGCH/DGIM
 * 2024, Tab. 10). Bridging mit Heparin ist in der Regel nicht indiziert.
 */

const W = 640
const H = 190
const PAD = { l: 30, r: 30, t: 40, b: 50 }
const MAXH = 120

export default function PreDoacTimer(props: FigureProps) {
  const [drug, setDrug] = useState<Doak>('dabigatran')
  const [gfr, setGfr] = useState(60)
  const [bleeding, setBleeding] = useState<Bleeding>('hoch')
  const hours = doakPauseHours(drug, gfr, bleeding)
  const pw = W - PAD.l - PAD.r
  const x = (h: number) => W - PAD.r - (h / MAXH) * pw
  const y = PAD.t + 30

  return (
    <Figure title="Pause direkter oraler Antikoagulanzien" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={hours === null ? 'nicht indiziert' : `letzte Einnahme mindestens ${hours} Stunden vor der Operation`}>
        {[0, 24, 48, 72, 96, 120].map((h) => (
          <g key={h}>
            <line x1={x(h)} x2={x(h)} y1={PAD.t} y2={H - PAD.b} className="grid" />
            <text x={x(h)} y={H - PAD.b + 16} textAnchor="middle" className="tick">
              {h === 0 ? 'OP' : `−${h} h`}
            </text>
          </g>
        ))}
        <text x={W / 2} y={H - 8} textAnchor="middle" className="axis-label">
          Zeit vor der Operation [h]
        </text>
        {hours !== null ? (
          <g>
            <rect x={x(hours)} y={y - 14} width={x(0) - x(hours)} height={28} rx="5" fill="var(--fig-ven)" opacity="0.25" />
            <line x1={x(hours)} x2={x(hours)} y1={PAD.t - 8} y2={y + 22} stroke="var(--fig-art)" strokeWidth="2.4" />
            <circle cx={x(hours)} cy={y} r="7" fill="var(--fig-art)" />
            <text x={x(hours) + (hours > 90 ? 12 : -12)} y={PAD.t - 14} textAnchor={hours > 90 ? 'start' : 'end'} className="fig-value">
              letzte Einnahme ≥ {hours} h vorher
            </text>
            <text x={(x(hours) + x(0)) / 2} y={y + 4} textAnchor="middle" className="fig-note">
              einnahmefreies Intervall
            </text>
          </g>
        ) : (
          <text x={W / 2} y={y + 4} textAnchor="middle" className="fig-value">
            Dabigatran bei GFR &lt; 30 ml/min nicht indiziert
          </text>
        )}
      </svg>
      <div className="controls">
        <div className="segmented">
          <button className={drug === 'dabigatran' ? 'is-active' : ''} onClick={() => setDrug('dabigatran')}>
            Dabigatran
          </button>
          <button className={drug === 'xa' ? 'is-active' : ''} onClick={() => setDrug('xa')}>
            Apixaban, Rivaroxaban, Edoxaban
          </button>
        </div>
        <div className="segmented">
          {(['niedrig', 'mittel', 'hoch'] as Bleeding[]).map((b) => (
            <button key={b} className={bleeding === b ? 'is-active' : ''} onClick={() => setBleeding(b)}>
              Blutungsrisiko {b}
            </button>
          ))}
        </div>
        <Slider label="GFR" value={gfr} min={15} max={120} step={5} unit="ml/min" onChange={setGfr} />
        <p className="muted small">
          Bei niedrigem Blutungsrisiko wird nicht abgesetzt; der Eingriff erfolgt 12 bis 24 h nach der letzten Dosis. Dabigatran wird zu etwa 80 %
          renal eliminiert und reagiert deshalb stärker auf die GFR als die Faktor-Xa-Hemmer. Für rückenmarknahe Verfahren gelten die eigenen,
          meist längeren Intervalle der Regionalanästhesie-Leitlinie.
        </p>
      </div>
    </Figure>
  )
}
