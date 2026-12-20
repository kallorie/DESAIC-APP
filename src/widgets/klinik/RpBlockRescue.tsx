import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { BLOCK_FAILURE_CAUSES, rescuePlan } from './models/ra'

const PLAN_LABEL: Record<string, string> = {
  abwarten: 'abwarten und erneut prüfen',
  ergaenzen: 'fehlenden Nerv gezielt ergänzen',
  infiltration: 'Infiltration, Analgosedierung oder Wechsel',
  allgemeinanaesthesie: 'Allgemeinanästhesie',
}

/** Die unvollständige Blockade: Ursachen und das Vorgehen nach Zeit und Restdosis. */
export default function RpBlockRescue(props: FigureProps) {
  const [minutes, setMinutes] = useState(25)
  const [single, setSingle] = useState(true)
  const [doseUsed, setDoseUsed] = useState(0.5)
  const r = rescuePlan({ minutes, singleTerritory: single, doseUsed })
  const colour =
    r.plan === 'abwarten' ? 'var(--fig-ven)' : r.plan === 'ergaenzen' ? 'var(--brand)' : r.plan === 'infiltration' ? 'var(--fig-cond)' : 'var(--bad)'

  return (
    <Figure title="Die unvollständige Blockade" interactive {...props}>
      <svg viewBox="0 0 720 290" className="chart" role="img" aria-label={`Vorgehen: ${PLAN_LABEL[r.plan]}`}>
        <text x={16} y={22} className="fig-label">
          Warum eine Blockade unvollständig bleibt
        </text>
        {BLOCK_FAILURE_CAUSES.map((c, i) => (
          <g key={c.id} transform={`translate(16 ${34 + i * 34})`}>
            <rect width={688} height={28} rx={5} fill="var(--fig-ven)" opacity={0.12} />
            <text x={10} y={19} className="fig-label" style={{ fontSize: 12 }}>
              {c.label}
            </text>
            <text x={262} y={19} className="fig-note">
              {c.sign.length > 84 ? `${c.sign.slice(0, 82)}…` : c.sign}
            </text>
          </g>
        ))}
        <rect x={16} y={216} width={688} height={56} rx={6} fill={colour} opacity={0.18} />
        <text x={28} y={240} className="fig-value" style={{ fontSize: 16, fill: colour }}>
          {PLAN_LABEL[r.plan]}
        </text>
        <text x={28} y={262} className="fig-note">
          {r.advice.length > 128 ? `${r.advice.slice(0, 126)}…` : r.advice}
        </text>
      </svg>

      <div className="controls">
        <Slider label="Zeit seit der Injektion" value={minutes} min={5} max={45} step={1} unit="min" onChange={setMinutes} />
        <Slider
          label="bereits gegebener Anteil der Höchstdosis"
          value={doseUsed}
          min={0.1}
          max={1}
          step={0.05}
          format={(v) => `${Math.round(v * 100)} %`}
          onChange={setDoseUsed}
        />
        <div className="chips row">
          <button type="button" className={`chip ${single ? 'on' : ''}`} onClick={() => setSingle(!single)}>
            nur ein Nervengebiet fehlt
          </button>
        </div>
        <p className="fig-note">{r.advice}</p>
        <ul className="muted small">
          {BLOCK_FAILURE_CAUSES.map((c) => (
            <li key={c.id}>
              <strong>{c.label}:</strong> {c.remedy}
            </li>
          ))}
        </ul>
      </div>
    </Figure>
  )
}
