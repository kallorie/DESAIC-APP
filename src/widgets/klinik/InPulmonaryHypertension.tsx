import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { PH_DEFINITION, PH_GROUPS, PVR_RAISERS, type PhRiskInput, phRisk } from './models/innere'

const W = 720
const ROW = 46

const SURGERY: { id: PhRiskInput['surgery']; label: string }[] = [
  { id: 'klein', label: 'kleiner Eingriff' },
  { id: 'mittel', label: 'mittlerer Eingriff' },
  { id: 'gross', label: 'großer Eingriff' },
]

/** Einteilung der pulmonalen Hypertonie und das perioperative Risiko. */
export default function InPulmonaryHypertension(props: FigureProps) {
  const [whoClass, setWhoClass] = useState<1 | 2 | 3 | 4>(3)
  const [rvFailure, setRvFailure] = useState(false)
  const [surgery, setSurgery] = useState<PhRiskInput['surgery']>('mittel')
  const [emergency, setEmergency] = useState(false)
  const r = phRisk({ whoClass, rvFailure, surgery, emergency })
  const colour = r.band === 'sehr hoch' ? 'var(--bad)' : r.band === 'hoch' ? 'var(--fig-cond)' : 'var(--fig-ven)'
  const H = 108 + PH_GROUPS.length * ROW

  return (
    <Figure title="Pulmonale Hypertonie" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Perioperatives Risiko ${r.band}`}>
        <text x={16} y={22} className="fig-label">
          Definition: mittlerer Pulmonalisdruck über {PH_DEFINITION.mpap} mmHg und Gefäßwiderstand über{' '}
          {PH_DEFINITION.pvrWoodUnits} Wood-Einheiten
        </text>
        <text x={16} y={42} className="fig-note">
          Verschlussdruck über {PH_DEFINITION.wedge} mmHg spricht für eine Beteiligung des linken Herzens.
        </text>
        {PH_GROUPS.map((g, i) => {
          const y = 56 + i * ROW
          return (
            <g key={g.group}>
              <rect x={10} y={y} width={W - 20} height={ROW - 4} rx={5} fill="var(--fig-ven)" opacity={i % 2 ? 0.08 : 0.14} />
              <text x={22} y={y + 18} className="fig-value" style={{ fontSize: 13 }}>
                {g.group}
              </text>
              <text x={42} y={y + 18} className="fig-label" style={{ fontSize: 11.5 }}>
                {g.label}
              </text>
              <text x={260} y={y + 18} className="fig-note">
                {g.examples.length > 76 ? `${g.examples.slice(0, 74)}…` : g.examples}
              </text>
              <text x={42} y={y + 34} className="fig-note">
                Therapie: {g.treatment.length > 104 ? `${g.treatment.slice(0, 102)}…` : g.treatment}
              </text>
            </g>
          )
        })}
        <g transform={`translate(16 ${62 + PH_GROUPS.length * ROW})`}>
          <rect width={W - 32} height={40} rx={6} fill={colour} opacity={0.18} />
          <text x={14} y={25} className="fig-value" style={{ fontSize: 15, fill: colour }}>
            Perioperatives Risiko: {r.band}
          </text>
        </g>
      </svg>

      <div className="controls">
        <div className="segmented">
          {([1, 2, 3, 4] as const).map((c) => (
            <button key={c} type="button" className={whoClass === c ? 'on' : ''} onClick={() => setWhoClass(c)}>
              WHO {c}
            </button>
          ))}
        </div>
        <div className="segmented">
          {SURGERY.map((s) => (
            <button key={s.id} type="button" className={surgery === s.id ? 'on' : ''} onClick={() => setSurgery(s.id)}>
              {s.label}
            </button>
          ))}
        </div>
        <div className="chips row">
          <button type="button" className={`chip ${rvFailure ? 'on' : ''}`} onClick={() => setRvFailure(!rvFailure)}>
            Zeichen der Rechtsherzinsuffizienz
          </button>
          <button type="button" className={`chip ${emergency ? 'on' : ''}`} onClick={() => setEmergency(!emergency)}>
            Notfall
          </button>
        </div>
        <p className="fig-note">{r.advice}</p>
        <ul className="muted small">
          {PVR_RAISERS.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </div>
    </Figure>
  )
}
