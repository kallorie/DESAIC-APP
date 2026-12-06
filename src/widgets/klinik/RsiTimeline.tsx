import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { APNOEA_PATIENTS, RSI_DRUGS, blockFraction, desaturationCurve, timeToSpo2 } from './models/airway'

/**
 * Das Wettrennen der Rapid Sequence Induction: Anschlag des Relaxans gegen
 * den Verbrauch des Sauerstoffspeichers. Beide Achsen teilen sich die Zeit.
 */

const W = 700
const H = 366
const P = { l: 54, r: 60, t: 22, b: 84 }
const T_MAX = 180

export default function RsiTimeline(props: FigureProps) {
  const [patientId, setPatientId] = useState(APNOEA_PATIENTS[1].id)
  const patient = APNOEA_PATIENTS.find((p) => p.id === patientId) ?? APNOEA_PATIENTS[1]

  const x = (s: number) => P.l + (s / T_MAX) * (W - P.l - P.r)
  const yBlock = (f: number) => P.t + (1 - f) * (H - P.t - P.b)
  const ySat = (s: number) => P.t + (1 - (s - 70) / 30) * (H - P.t - P.b)

  const curve = (drug: (typeof RSI_DRUGS)[number]) =>
    Array.from({ length: 91 }, (_, i) => i * 2)
      .map((s, i) => `${i === 0 ? 'M' : 'L'}${x(s).toFixed(1)} ${yBlock(blockFraction(drug, s)).toFixed(1)}`)
      .join(' ')

  const satPath = desaturationCurve(patient, 0.9, false, T_MAX / 60, 1 / 60)
    .map((p, i) => `${i === 0 ? 'M' : 'L'}${x(p.t * 60).toFixed(1)} ${ySat(Math.min(Math.max(p.spo2, 70), 100)).toFixed(1)}`)
    .join(' ')

  const t90 = timeToSpo2(patient, 0.9, false, 90, T_MAX / 60)
  const colors: Record<string, string> = { sux: 'var(--fig-art)', roc: 'var(--fig-ven)', roc06: 'var(--fig-cond)' }

  return (
    <Figure title="Anschlagzeit des Relaxans gegen die Apnoetoleranz" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Zeitverlauf von Muskelblockade und Sättigung nach der Einleitung">
        {[0, 0.25, 0.5, 0.75, 1].map((f) => (
          <g key={f}>
            <line x1={P.l} x2={W - P.r} y1={yBlock(f)} y2={yBlock(f)} className="grid" />
            <text x={P.l - 10} y={yBlock(f) + 4} textAnchor="end" className="tick">
              {Math.round(f * 100)}
            </text>
          </g>
        ))}
        {[70, 80, 90, 100].map((s) => (
          <text key={s} x={W - P.r + 10} y={ySat(s) + 4} className="tick">
            {s}
          </text>
        ))}
        {[0, 30, 60, 90, 120, 150, 180].map((s) => (
          <text key={s} x={x(s)} y={H - P.b + 20} textAnchor="middle" className="tick">
            {s}
          </text>
        ))}

        <line x1={P.l} x2={W - P.r} y1={yBlock(0.95)} y2={yBlock(0.95)} className="fig-dash" stroke="var(--fig-line)" />
        <text x={x(76)} y={yBlock(0.58)} className="fig-note">
          95 % Blockade: Intubationsbedingungen
        </text>

        {RSI_DRUGS.map((d) => (
          <path key={d.id} d={curve(d)} fill="none" stroke={colors[d.id]} strokeWidth={2.2} />
        ))}
        <path d={satPath} fill="none" stroke="var(--violet)" strokeWidth={2.4} strokeDasharray="6 4" />

        {t90 !== null && t90 * 60 <= T_MAX && (
          <g>
            <circle cx={x(t90 * 60)} cy={ySat(90)} r={4} fill="var(--violet)" />
            <text
              x={t90 * 60 > T_MAX / 2 ? x(t90 * 60) - 8 : x(t90 * 60) + 8}
              y={ySat(90) + 18}
              textAnchor={t90 * 60 > T_MAX / 2 ? 'end' : 'start'}
              className="fig-label"
            >
              Sättigung 90 % nach {Math.round(t90 * 60)} s
            </text>
          </g>
        )}

        <text x={(P.l + W - P.r) / 2} y={H - P.b + 44} textAnchor="middle" className="axis-label">
          Zeit nach der Injektion [s]
        </text>
        <text x={14} y={H / 2} textAnchor="middle" transform={`rotate(-90 14 ${H / 2})`} className="axis-label">
          Blockade [%]
        </text>
        <text x={W - 12} y={H / 2} textAnchor="middle" transform={`rotate(90 ${W - 12} ${H / 2})`} className="axis-label">
          Sättigung [%]
        </text>

        <g transform={`translate(${P.l} ${H - 10})`}>
          {RSI_DRUGS.map((d, i) => (
            <g key={d.id} transform={`translate(${i * 200} 0)`}>
              <line x1={0} x2={22} y1={-4} y2={-4} stroke={colors[d.id]} strokeWidth={2.2} />
              <text x={28} className="fig-note">
                {d.label}
              </text>
            </g>
          ))}
        </g>
      </svg>

      <div className="controls">
        <div className="segmented">
          {APNOEA_PATIENTS.map((p) => (
            <button key={p.id} type="button" className={p.id === patientId ? 'is-active' : ''} onClick={() => setPatientId(p.id)}>
              {p.label}
            </button>
          ))}
        </div>
        <div className="readout">
          {RSI_DRUGS.map((d) => (
            <div key={d.id}>
              <span className="fig-value">{d.onset} s</span>
              <span>{d.label}</span>
            </div>
          ))}
        </div>
        <p className="fig-note">
          Violett gestrichelt die Sättigung desselben Patienten nach vollständiger Präoxygenierung, ohne apnoeische Oxygenierung.
        </p>
      </div>
    </Figure>
  )
}
