import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { transfusionVerdict } from './fl'

/**
 * Transfusionsindikation für Erythrozytenkonzentrate bei akuter Anämie nach
 * den Querschnitts-Leitlinien der Bundesärztekammer: Hb-Bereich,
 * Kompensationsfähigkeit und physiologische Transfusionstrigger.
 */

const W = 640
const H = 240
const X0 = 40
const X1 = 600
const HB_MIN = 4
const HB_MAX = 12

const de = (v: number, d = 1) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

const ZONES = [
  { from: 4, to: 6, label: 'Transfusion indiziert', fill: 'var(--fig-art)', op: 0.35 },
  { from: 6, to: 8, label: 'je nach Kompensation', fill: 'var(--fig-cond)', op: 0.35 },
  { from: 8, to: 10, label: 'nur bei Hypoxiezeichen', fill: 'var(--fig-cond)', op: 0.15 },
  { from: 10, to: 12, label: 'nicht indiziert', fill: 'var(--fig-ven)', op: 0.15 },
]

export default function FlTransfusionTrigger(props: FigureProps) {
  const [hb, setHb] = useState(7.2)
  const [risk, setRisk] = useState(false)
  const [signs, setSigns] = useState(false)
  const x = (v: number) => X0 + ((v - HB_MIN) / (HB_MAX - HB_MIN)) * (X1 - X0)
  const verdict = transfusionVerdict({ hb, riskFactors: risk, hypoxiaSigns: signs })
  const color = verdict === 'indiziert' || verdict === 'eher indiziert' ? 'var(--fig-art)' : verdict === 'Einzelfall' ? 'var(--fig-cond)' : 'var(--fig-ven)'

  return (
    <Figure title="Transfusionstrigger für Erythrozytenkonzentrate" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Hb ${de(hb)} g/dl: ${verdict}`}>
        {ZONES.map((z) => (
          <g key={z.from}>
            <rect x={x(z.from)} y={60} width={x(z.to) - x(z.from)} height={60} fill={z.fill} opacity={z.op} stroke="var(--fig-line)" strokeWidth="0.6" />
            <text x={(x(z.from) + x(z.to)) / 2} y={50} textAnchor="middle" className="fig-note">
              {z.label}
            </text>
          </g>
        ))}
        {[4, 5, 6, 7, 8, 9, 10, 11, 12].map((v) => (
          <g key={v}>
            <line x1={x(v)} x2={x(v)} y1={120} y2={126} className="fig-line" />
            <text x={x(v)} y={140} textAnchor="middle" className="tick">
              {v}
            </text>
          </g>
        ))}
        <text x={(X0 + X1) / 2} y={160} textAnchor="middle" className="axis-label">
          Hämoglobin [g/dl]
        </text>
        <path d={`M${x(hb)} 58 l-7 -12 h14 Z`} fill="var(--fig-line)" />
        <line x1={x(hb)} x2={x(hb)} y1={60} y2={120} stroke="var(--fig-line)" strokeWidth="2" />

        <text x={X0} y={196} className="fig-label">
          Hb {de(hb)} g/dl{risk ? ' · eingeschränkte Kompensation' : ''}
          {signs ? ' · Zeichen anämischer Hypoxie' : ''}
        </text>
        <text x={X0} y={220} className="fig-value" style={{ fill: color }}>
          Transfusion {verdict}
        </text>
      </svg>
      <div className="controls">
        <Slider label="Hämoglobin" value={hb} min={4} max={12} step={0.1} unit="g/dl" format={(v) => de(v)} onChange={setHb} />
        <div className="row">
          <button className={`btn small ${risk ? '' : 'secondary'}`} onClick={() => setRisk(!risk)} aria-pressed={risk}>
            Risikofaktoren (KHK, Herzinsuffizienz, zerebrovaskulär)
          </button>
          <button className={`btn small ${signs ? '' : 'secondary'}`} onClick={() => setSigns(!signs)} aria-pressed={signs}>
            physiologische Trigger positiv
          </button>
        </div>
        <p className="muted small">
          Physiologische Trigger: Tachykardie und Hypotonie ohne andere Ursache, neue ST-Senkungen oder Rhythmusstörungen, Laktatanstieg
          mit Azidose, zentralvenöse Sättigung unter 60 %, O₂-Extraktion über 50 %. Gilt für normovoläme Patienten ohne aktive Blutung.
        </p>
      </div>
    </Figure>
  )
}
