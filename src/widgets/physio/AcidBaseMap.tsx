import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { baseExcess, bicarbonate, expectedCompensation, primaryDisorder } from './models/acidbase'

/**
 * Säure-Basen-Karte: pH über dem CO₂-Partialdruck mit den Feldern der vier
 * Primärstörungen, dazu Bikarbonat, Basenabweichung und die erwartete
 * Kompensation für den eingestellten Punkt.
 */

const W = 720
const H = 420
const PAD = { l: 62, r: 20, t: 24, b: 48 }
const PW = W - PAD.l - PAD.r
const PH = H - PAD.t - PAD.b

const PH_MIN = 7.0
const PH_MAX = 7.7
const CO2_MIN = 2.0
const CO2_MAX = 11.0

const MMHG = 7.5006

const de = (v: number, d = 1) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

const x = (p: number) => PAD.l + ((p - PH_MIN) / (PH_MAX - PH_MIN)) * PW
const y = (c: number) => PAD.t + PH - ((c - CO2_MIN) / (CO2_MAX - CO2_MIN)) * PH

/** Die vier Quadranten um den Normalpunkt. */
const FIELDS = [
  { label: 'respiratorische Azidose', px: 7.17, co2: 9.0 },
  { label: 'metabolische Alkalose', px: 7.58, co2: 7.2 },
  { label: 'metabolische Azidose', px: 7.17, co2: 3.3 },
  { label: 'respiratorische Alkalose', px: 7.58, co2: 3.0 },
]

export default function AcidBaseMap(props: FigureProps) {
  const [phValue, setPh] = useState(7.4)
  const [paco2, setPaco2] = useState(5.3)
  const [chronic, setChronic] = useState(false)

  const hco3 = bicarbonate(phValue, paco2)
  const be = baseExcess(phValue, hco3)
  const disorder = primaryDisorder(phValue, paco2, hco3)
  const expected = expectedCompensation(disorder, hco3, paco2, chronic)
  const respiratory = disorder === 'respiratorische Azidose' || disorder === 'respiratorische Alkalose'
  const actual = respiratory ? hco3 : paco2
  const compensated = Number.isNaN(expected) ? true : Math.abs(actual - expected) <= (respiratory ? 3 : 0.5)

  return (
    <Figure title="Säure-Basen-Karte" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="pH über dem CO2-Partialdruck mit den Feldern der vier Primärstörungen">
        {/* Normbereich */}
        <rect x={x(7.35)} y={y(6.0)} width={x(7.45) - x(7.35)} height={y(4.7) - y(6.0)} fill="var(--fig-fill)" stroke="var(--fig-line)" strokeWidth="1" />
        <text x={(x(7.35) + x(7.45)) / 2} y={y(6.0) - 8} textAnchor="middle" className="fig-note">
          Normbereich
        </text>

        {/* Achsen */}
        {[7.0, 7.1, 7.2, 7.3, 7.4, 7.5, 7.6, 7.7].map((p) => (
          <g key={p}>
            <line x1={x(p)} x2={x(p)} y1={PAD.t} y2={PAD.t + PH} className="grid" />
            <text x={x(p)} y={H - PAD.b + 18} textAnchor="middle" className="tick">
              {de(p, 1)}
            </text>
          </g>
        ))}
        {[3, 5, 7, 9, 11].map((c) => (
          <g key={c}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(c)} y2={y(c)} className="grid" />
            <text x={PAD.l - 8} y={y(c) + 4} textAnchor="end" className="tick">
              {c}
            </text>
          </g>
        ))}
        <text x={PAD.l + PW / 2} y={H - 10} textAnchor="middle" className="fig-note">
          pH
        </text>
        <text x="16" y={PAD.t + PH / 2} className="fig-note" transform={`rotate(-90 16 ${PAD.t + PH / 2})`} textAnchor="middle">
          PaCO₂ (kPa)
        </text>

        {FIELDS.map((f) => (
          <text key={f.label} x={x(f.px)} y={y(f.co2)} textAnchor="middle" className="fig-note">
            {f.label}
          </text>
        ))}

        {/* Punkt des Patienten */}
        <line x1={x(phValue)} x2={x(phValue)} y1={PAD.t} y2={PAD.t + PH} stroke="var(--fig-line)" strokeWidth="1" strokeDasharray="3 3" />
        <line x1={PAD.l} x2={W - PAD.r} y1={y(paco2)} y2={y(paco2)} stroke="var(--fig-line)" strokeWidth="1" strokeDasharray="3 3" />
        <circle cx={x(phValue)} cy={y(paco2)} r="6" fill="var(--fig-art)" />
      </svg>

      <div className="readout">
        <div>
          <span className="muted small">Befund</span>
          <strong className={disorder === 'normal' ? '' : 'right'}>{disorder}</strong>
          <span className="muted small">{compensated ? 'Kompensation erwartungsgemäß' : 'zusätzliche Störung wahrscheinlich'}</span>
        </div>
        <div>
          <span className="muted small">Bikarbonat</span>
          <strong>{de(hco3)} mmol/l</strong>
          <span className="muted small">normal 22 bis 26</span>
        </div>
        <div>
          <span className="muted small">Basenabweichung</span>
          <strong>
            {be >= 0 ? '+' : ''}
            {de(be)} mmol/l
          </strong>
          <span className="muted small">normal −2 bis +2</span>
        </div>
        <div>
          <span className="muted small">Erwartete Kompensation</span>
          <strong>
            {Number.isNaN(expected)
              ? '—'
              : respiratory
                ? `${de(expected)} mmol/l HCO₃⁻`
                : `${de(expected)} kPa PaCO₂`}
          </strong>
          <span className="muted small">
            {Number.isNaN(expected) ? 'keine Primärstörung' : respiratory ? `gemessen ${de(hco3)}` : `gemessen ${de(paco2)}`}
          </span>
        </div>
      </div>

      <div className="controls">
        <Slider label="pH" value={phValue} min={7.0} max={7.7} step={0.01} onChange={setPh} format={(v) => de(v, 2)} />
        <Slider
          label="PaCO₂"
          value={paco2}
          min={2}
          max={11}
          step={0.1}
          onChange={setPaco2}
          format={(v) => `${de(v)} kPa (${de(v * MMHG, 0)} mmHg)`}
        />
        <div className="row">
          <button className={`btn ${chronic ? 'secondary' : ''}`} onClick={() => setChronic(false)}>
            akut
          </button>
          <button className={`btn ${chronic ? '' : 'secondary'}`} onClick={() => setChronic(true)}>
            chronisch
          </button>
        </div>
      </div>
    </Figure>
  )
}
