import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { TRAUMA_CAUSES, type TraumaMechanism, thoracotomyIndication } from './models/rea'

const MECHANISMS: { id: TraumaMechanism; label: string }[] = [
  { id: 'penetrierend-thorakal', label: 'penetrierend, Thorax' },
  { id: 'penetrierend-extrathorakal', label: 'penetrierend, sonst' },
  { id: 'stumpf', label: 'stumpf' },
]

const W = 720
const X0 = 150
const BAR = 520
const MAX = 25

/**
 * Traumatischer Kreislaufstillstand: die vier behandelbaren Ursachen nach HOTT
 * und das Zeitfenster der Notfallthorakotomie.
 */
export default function ReaTraumaArrest(props: FigureProps) {
  const [mechanism, setMechanism] = useState<TraumaMechanism>('penetrierend-thorakal')
  const [downtime, setDowntime] = useState(6)
  const [signsOfLife, setSignsOfLife] = useState(true)
  const r = thoracotomyIndication({ mechanism, downtime, signsOfLife })
  const colour = r.verdict === 'indiziert' ? 'var(--brand)' : r.verdict === 'erwägen' ? 'var(--fig-cond)' : 'var(--bad)'
  const x = (min: number) => X0 + (Math.min(min, MAX) / MAX) * BAR

  return (
    <Figure title="Traumatischer Kreislaufstillstand" interactive {...props}>
      <svg
        viewBox={`0 0 ${W} 300`}
        className="chart"
        role="img"
        aria-label={`Notfallthorakotomie ${r.verdict} nach ${downtime} Minuten, Zeitgrenze ${r.limit} Minuten`}
      >
        <text x={16} y={22} className="fig-label">
          Vier behandelbare Ursachen, gleichzeitig statt nacheinander
        </text>
        {TRAUMA_CAUSES.map((c, i) => (
          <g key={c.id} transform={`translate(${16 + i * 176} 34)`}>
            <rect width={168} height={88} rx={8} fill="var(--fig-ven)" opacity={0.14} />
            <text x={12} y={26} className="fig-value" style={{ fontSize: 15 }}>
              {c.letter}
            </text>
            <text x={32} y={26} className="fig-label" style={{ fontSize: 12 }}>
              {c.label}
            </text>
            <text x={12} y={48} className="fig-note">
              {c.action.split(',')[0]}
            </text>
            <text x={12} y={64} className="fig-note">
              {c.action.split(',')[1] ?? ''}
            </text>
            <text x={12} y={80} className="fig-note">
              {c.action.split(',')[2] ?? ''}
            </text>
          </g>
        ))}

        <text x={16} y={156} className="fig-label">
          Zeitfenster der Notfallthorakotomie
        </text>
        <text x={16} y={192} className="fig-note">
          seit Pulsverlust
        </text>
        <rect x={X0} y={176} width={BAR} height={20} rx={4} fill="var(--fig-fill)" />
        <rect x={X0} y={176} width={x(r.limit) - X0} height={20} rx={4} fill="var(--brand)" opacity={0.25} />
        <line x1={x(r.limit)} y1={170} x2={x(r.limit)} y2={202} stroke="var(--fig-cond)" strokeWidth={1.6} strokeDasharray="4 3" />
        <text x={x(r.limit) + 6} y={168} className="fig-note">
          {r.limit} min
        </text>
        <line x1={x(downtime)} y1={172} x2={x(downtime)} y2={206} stroke={colour} strokeWidth={2.4} />
        <circle cx={x(downtime)} cy={186} r={5} fill={colour} />
        {[0, 5, 10, 15, 20, 25].map((t) => (
          <text key={t} x={x(t)} y={216} className="tick" textAnchor="middle">
            {t}
          </text>
        ))}
        <text x={16} y={248} className="fig-value" style={{ fontSize: 17, fill: colour }}>
          Thorakotomie: {r.verdict}
        </text>
        <text x={16} y={274} className="fig-note">
          {r.reason.length > 110 ? `${r.reason.slice(0, 108)}…` : r.reason}
        </text>
      </svg>

      <div className="controls">
        <div className="segmented">
          {MECHANISMS.map((m) => (
            <button key={m.id} type="button" className={mechanism === m.id ? 'on' : ''} onClick={() => setMechanism(m.id)}>
              {m.label}
            </button>
          ))}
        </div>
        <Slider label="Zeit seit Pulsverlust" value={downtime} min={0} max={MAX} step={1} unit="min" onChange={setDowntime} />
        <div className="chips row">
          <button type="button" className={`chip ${signsOfLife ? 'on' : ''}`} onClick={() => setSignsOfLife(!signsOfLife)}>
            Lebenszeichen vorhanden
          </button>
        </div>
        <p className="fig-note">{r.reason}</p>
        <ul className="muted small">
          {TRAUMA_CAUSES.map((c) => (
            <li key={c.id}>
              <strong>{c.label}:</strong> {c.sign} – {c.action}
            </li>
          ))}
        </ul>
      </div>
    </Figure>
  )
}
