import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { leventhal, type LeventhalInput } from './models/innere'

/** Leventhal-Score: Vorhersage der postoperativen Nachbeatmung bei Myasthenia gravis. */

const ITEMS: { key: keyof LeventhalInput; label: string; pts: number }[] = [
  { key: 'dauer', label: 'Krankheitsdauer über 6 Jahre', pts: 12 },
  { key: 'copd', label: 'Chronische Lungenerkrankung', pts: 10 },
  { key: 'pyridostigmin', label: 'Pyridostigmin über 750 mg/Tag', pts: 8 },
  { key: 'vk', label: 'Vitalkapazität unter 2,9 l', pts: 4 },
]

export default function InLeventhal(props: FigureProps) {
  const [v, setV] = useState<LeventhalInput>({ dauer: true, copd: false, pyridostigmin: true, vk: true })
  const r = leventhal(v)
  const W = 640
  const sx = (p: number) => 30 + (p / 34) * 580
  return (
    <Figure title="Myasthenia gravis: Risiko der Nachbeatmung (Leventhal-Score)" interactive {...props}>
      <div className="chips row">
        {ITEMS.map((it) => (
          <button key={it.key} type="button" className={`chip ${v[it.key] ? 'on' : ''}`} onClick={() => setV({ ...v, [it.key]: !v[it.key] })}>
            {it.label} ({it.pts})
          </button>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} 80`} className="chart" role="img" aria-label={`${r.points} Punkte`}>
        <rect x={sx(0)} y={20} width={sx(34) - sx(0)} height={22} rx={4} fill="var(--fig-fill)" stroke="var(--fig-line)" />
        <rect x={sx(0)} y={20} width={sx(r.points) - sx(0)} height={22} rx={4} fill={r.highRisk ? 'var(--fig-art)' : 'var(--fig-ven)'} opacity={0.75} />
        <line x1={sx(34)} x2={sx(34)} y1={12} y2={50} className="fig-dash" />
        <text x={sx(34)} y={66} textAnchor="end" className="fig-note">
          Schwelle 34 Punkte
        </text>
        <text x={sx(0)} y={66} className="fig-note">
          {r.points} Punkte
        </text>
      </svg>
      <p className="muted small">
        Ab 34 Punkten war in der Originalarbeit (transsternale Thymektomie, 1980) eine Nachbeatmung wahrscheinlich. Der Score gilt nur für die
        Myasthenie und überschätzt das Risiko bei minimalinvasiver Thymektomie und moderner Immuntherapie; er ordnet die Risikofaktoren, ersetzt
        aber nicht die Messung der neuromuskulären Funktion.
      </p>
    </Figure>
  )
}
