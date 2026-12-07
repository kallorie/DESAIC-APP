import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { de } from './lib/scale'
import { desaturationTime } from './models/lebensphasen'

/**
 * Das Kind entsättigt in der Apnoe deutlich rascher als der Erwachsene: hoher
 * Sauerstoffverbrauch je Kilogramm und kleine funktionelle Residualkapazität.
 * Die Umschaltung zeigt die Apnoetoleranz nach Präoxygenierung je Altersgruppe.
 */

const W = 700
const GROUPS = ['Neugeborenes', 'Säugling', 'Kind', 'Erwachsener'] as const
const BAR_X = 140
const BAR_W = 460
const MAX = 300

export default function PediatricDesaturation(props: FigureProps) {
  const [group, setGroup] = useState<(typeof GROUPS)[number]>('Säugling')
  const t = desaturationTime(group)

  return (
    <Figure title="Apnoetoleranz nach Alter" interactive {...props}>
      <svg viewBox={`0 0 ${W} 250`} className="chart" role="img" aria-label={`Apnoetoleranz ${de(t, 0)} Sekunden beim ${group}`}>
        <text x={16} y={30} className="fig-label">
          Zeit bis zur Entsättigung nach Präoxygenierung
        </text>
        {GROUPS.map((g, i) => {
          const y = 56 + i * 40
          const val = desaturationTime(g)
          const w = (val / MAX) * BAR_W
          const active = g === group
          return (
            <g key={g}>
              <text x={16} y={y + 18} className="fig-note" style={{ fontSize: 11 }}>
                {g}
              </text>
              <rect x={BAR_X} y={y + 4} width={BAR_W} height={22} rx={4} fill="var(--surface)" stroke="var(--fig-line)" strokeWidth={0.5} />
              <rect x={BAR_X} y={y + 4} width={w} height={22} rx={4} fill={active ? 'var(--fig-art)' : 'var(--brand)'} opacity={active ? 0.9 : 0.5} />
              <text x={BAR_X + w + 8} y={y + 20} className="fig-value" style={{ fill: active ? 'var(--fig-art)' : 'var(--muted)' }}>
                {de(val, 0)} s
              </text>
            </g>
          )
        })}
        <text x={16} y={238} className="fig-note">
          Richtwerte. Die kurze Toleranz des Neugeborenen lässt für Intubationsversuche nur Sekunden.
        </text>
      </svg>

      <div className="controls">
        <div className="segmented">
          {GROUPS.map((g) => (
            <button key={g} type="button" className={g === group ? 'is-active' : ''} onClick={() => setGroup(g)}>
              {g}
            </button>
          ))}
        </div>
        <p className="fig-note">
          Der Sauerstoffverbrauch des Neugeborenen liegt bei etwa 6 ml/kg/min gegenüber 3 ml/kg/min beim Erwachsenen, die
          funktionelle Residualkapazität je Kilogramm ist kleiner. Beides zusammen verkürzt die Zeit bis zur Entsättigung
          auf einen Bruchteil.
        </p>
      </div>
    </Figure>
  )
}
