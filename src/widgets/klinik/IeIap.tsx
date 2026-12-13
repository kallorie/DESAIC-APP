import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { iapGrade } from './models/icuweitere'

/**
 * Graduierung der intraabdominellen Hypertension, abdominelles
 * Kompartmentsyndrom und abdomineller Perfusionsdruck.
 */

const W = 720
const MAX = 35
const x = (v: number) => 20 + (Math.min(v, MAX) / MAX) * (W - 40)
const BANDS = [
  { from: 0, to: 12, label: 'normal', tone: 'var(--brand)' },
  { from: 12, to: 16, label: 'Grad I', tone: 'var(--fig-cond)' },
  { from: 16, to: 21, label: 'Grad II', tone: 'var(--fig-cond)' },
  { from: 21, to: 26, label: 'Grad III', tone: 'var(--bad)' },
  { from: 26, to: MAX, label: 'Grad IV', tone: 'var(--bad)' },
]

export default function IeIap(props: FigureProps) {
  const [iap, setIap] = useState(18)
  const [map, setMap] = useState(75)
  const [organ, setOrgan] = useState(false)
  const r = iapGrade(iap, map, organ)
  const color = r.acs || r.grade >= 3 ? 'var(--bad)' : r.grade === 0 ? 'var(--brand)' : 'var(--fig-cond)'
  return (
    <Figure title="Intraabdominelle Hypertension" interactive {...props}>
      <div className="chips row">
        <button type="button" className={`chip ${organ ? 'on' : ''}`} onClick={() => setOrgan(!organ)}>
          neue Organdysfunktion
        </button>
      </div>
      <svg viewBox={`0 0 ${W} 210`} className="chart" role="img" aria-label={`IAP ${iap} mmHg: ${r.label}, APP ${r.app} mmHg`}>
        {BANDS.map((b) => (
          <g key={b.label}>
            <rect x={x(b.from)} y={30} width={x(b.to) - x(b.from) - 2} height={30} rx={4} fill={b.tone} opacity={0.22} />
            <text x={(x(b.from) + x(b.to)) / 2} y={50} textAnchor="middle" className="fig-note" style={{ fontSize: 11 }}>
              {b.label}
            </text>
          </g>
        ))}
        {[0, 12, 16, 21, 26, 35].map((t) => (
          <text key={t} x={x(t)} y={78} textAnchor="middle" className="fig-note" style={{ fontSize: 10.5 }}>
            {t}
          </text>
        ))}
        <line x1={x(20.5)} x2={x(20.5)} y1={20} y2={66} stroke="var(--bad)" strokeWidth={1.5} strokeDasharray="4 3" />
        <text x={x(20.5) + 6} y={16} className="fig-note" style={{ fill: 'var(--bad)' }}>
          ACS-Schwelle 20 mmHg
        </text>
        <path d={`M ${x(iap)} 30 l -7 -11 h 14 z M ${x(iap)} 60 l -7 11 h 14 z`} fill="var(--text)" />
        <g transform="translate(20,116)">
          <text x={0} y={0} className="fig-note">
            Befund
          </text>
          <text x={0} y={24} className="fig-value" style={{ fontSize: 17, fill: color }}>
            {r.label}
          </text>
          <text x={380} y={0} className="fig-note">
            Abdomineller Perfusionsdruck
          </text>
          <text x={380} y={24} className="fig-value" style={{ fontSize: 17, fill: r.app < 60 ? 'var(--bad)' : 'var(--brand)' }}>
            {r.app} mmHg
          </text>
          <text x={380} y={44} className="fig-note">
            APP = MAP − IAP, Ziel mindestens 60 mmHg
          </text>
          <text x={0} y={80} className="fig-label">
            {r.acs
              ? 'Dekompression erwägen: konservativ ausgeschöpft, dann chirurgisch'
              : r.grade >= 1
                ? 'Konservativ: Sedierung, Magen- und Darmentlastung, Bilanz, Lagerung, Drainage'
                : 'Keine intraabdominelle Hypertension'}
          </text>
        </g>
      </svg>
      <div className="controls">
        <Slider label="Intraabdomineller Druck" min={0} max={35} step={1} value={iap} onChange={setIap} format={(v) => `${v} mmHg`} />
        <Slider label="Mittlerer arterieller Druck" min={40} max={120} step={1} value={map} onChange={setMap} format={(v) => `${v} mmHg`} />
        <p className="muted small">
          Gemessen wird transvesikal in Rückenlage, endexspiratorisch, mit 25 ml Füllung und Nullpunkt in der mittleren Axillarlinie.
          Abdominelles Kompartmentsyndrom: anhaltend über 20 mmHg mit neuer Organdysfunktion.
        </p>
      </div>
    </Figure>
  )
}
