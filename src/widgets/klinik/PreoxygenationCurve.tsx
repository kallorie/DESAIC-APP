import { useMemo, useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { APNOEA_PATIENTS, desaturationCurve, lungOxygenStore, paco2Rise, timeToSpo2 } from './models/airway'

/**
 * Apnoetoleranz als Funktion von Speicher und Verbrauch: dieselbe Apnoe
 * dauert beim gesunden Erwachsenen Minuten und beim adipösen Patienten
 * Sekunden.
 */

const W = 680
const H = 360
const P = { l: 56, r: 150, t: 20, b: 52 }
const T_MAX = 12
const S_MIN = 60

export default function PreoxygenationCurve(props: FigureProps) {
  const [id, setId] = useState(APNOEA_PATIENTS[0].id)
  const [eto2Pct, setEto2Pct] = useState(90)
  const [flow, setFlow] = useState(false)
  const patient = APNOEA_PATIENTS.find((p) => p.id === id) ?? APNOEA_PATIENTS[0]
  const eto2 = eto2Pct / 100

  const x = (t: number) => P.l + (t / T_MAX) * (W - P.l - P.r)
  const y = (s: number) => P.t + (1 - (s - S_MIN) / (100 - S_MIN)) * (H - P.t - P.b)

  const path = useMemo(() => {
    const pts = desaturationCurve(patient, eto2, flow, T_MAX, 0.1)
    return pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(p.t).toFixed(1)} ${y(Math.max(p.spo2, S_MIN)).toFixed(1)}`).join(' ')
  }, [patient, eto2, flow])

  const reference = useMemo(() => {
    const pts = desaturationCurve(patient, 0.21, false, T_MAX, 0.1)
    return pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(p.t).toFixed(1)} ${y(Math.max(p.spo2, S_MIN)).toFixed(1)}`).join(' ')
  }, [patient])

  const t90 = timeToSpo2(patient, eto2, flow, 90, T_MAX)
  const store = lungOxygenStore(patient.frc, eto2)
  const co2 = paco2Rise(t90 ?? T_MAX, flow ? 'hfno' : 'klassisch')
  const fmt = (v: number, d = 1) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

  return (
    <Figure title="Sauerstoffspeicher und Zeit bis zum Abfall der Sättigung" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`${patient.label}: Abfall unter 90 % nach ${t90 ? fmt(t90) : 'über 12'} Minuten`}>
        {[60, 70, 80, 90, 100].map((s) => (
          <g key={s}>
            <line x1={P.l} x2={W - P.r} y1={y(s)} y2={y(s)} className="grid" />
            <text x={P.l - 10} y={y(s) + 4} textAnchor="end" className="tick">
              {s}
            </text>
          </g>
        ))}
        {[0, 2, 4, 6, 8, 10, 12].map((t) => (
          <text key={t} x={x(t)} y={H - P.b + 20} textAnchor="middle" className="tick">
            {t}
          </text>
        ))}
        <line x1={P.l} x2={W - P.r} y1={y(90)} y2={y(90)} className="fig-dash" stroke="var(--warn)" />
        <text x={W - P.r - 4} y={y(90) - 6} textAnchor="end" className="fig-note">
          90 %
        </text>

        <path d={reference} fill="none" className="fig-dash" stroke="var(--fig-line)" />
        <path d={path} fill="none" stroke="var(--fig-art)" strokeWidth={2.4} />

        {t90 !== null && (
          <g>
            <line x1={x(t90)} x2={x(t90)} y1={y(90)} y2={H - P.b} stroke="var(--fig-line)" strokeWidth={0.8} />
            <circle cx={x(t90)} cy={y(90)} r={4} fill="var(--fig-art)" />
            <text x={x(t90) + 6} y={y(90) + 18} className="fig-label">
              {fmt(t90)} min
            </text>
          </g>
        )}

        <text x={(P.l + W - P.r) / 2} y={H - 14} textAnchor="middle" className="axis-label">
          Zeit der Apnoe [min]
        </text>
        <text x={16} y={H / 2} textAnchor="middle" transform={`rotate(-90 16 ${H / 2})`} className="axis-label">
          Sättigung [%]
        </text>

        <g transform={`translate(${W - P.r + 10} ${P.t + 10})`}>
          <text className="fig-label">{patient.label.split(',')[0]}</text>
          <text y={20} className="fig-note">
            FRC {fmt(patient.frc)} l
          </text>
          <text y={38} className="fig-note">
            Verbrauch {patient.vo2} ml/min
          </text>
          <text y={56} className="fig-note">
            Shunt {Math.round(patient.shunt * 100)} %
          </text>
          <line x1={0} x2={28} y1={78} y2={78} stroke="var(--fig-art)" strokeWidth={2.4} />
          <text x={34} y={82} className="fig-note">
            gewählt
          </text>
          <line x1={0} x2={28} y1={98} y2={98} className="fig-dash" stroke="var(--fig-line)" />
          <text x={34} y={102} className="fig-note">
            ohne Präox.
          </text>
        </g>
      </svg>

      <div className="controls">
        <div className="segmented">
          {APNOEA_PATIENTS.map((p) => (
            <button key={p.id} type="button" className={p.id === id ? 'is-active' : ''} onClick={() => setId(p.id)}>
              {p.label}
            </button>
          ))}
        </div>
        <Slider
          label="endexspiratorischer Sauerstoff nach der Präoxygenierung"
          value={eto2Pct}
          min={21}
          max={95}
          step={1}
          unit="%"
          onChange={setEto2Pct}
        />
        <div className="segmented">
          <button type="button" className={flow ? '' : 'is-active'} onClick={() => setFlow(false)}>
            ohne apnoeische Oxygenierung
          </button>
          <button type="button" className={flow ? 'is-active' : ''} onClick={() => setFlow(true)}>
            mit nasalem Sauerstofffluss
          </button>
        </div>
        <div className="readout">
          <div>
            <span className="fig-value">{Math.round(store).toLocaleString('de-DE')} ml</span>
            <span>Sauerstoff in der Lunge bei Apnoebeginn</span>
          </div>
          <div>
            <span className="fig-value">{t90 === null ? 'über 12' : fmt(t90)} min</span>
            <span>bis die Sättigung 90 % unterschreitet</span>
          </div>
          <div>
            <span className="fig-value">+{fmt(co2)} kPa</span>
            <span>Anstieg des Kohlendioxids bis dahin</span>
          </div>
        </div>
        <p className="fig-note">{patient.note}</p>
      </div>
    </Figure>
  )
}
