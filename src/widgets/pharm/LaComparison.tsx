import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { de } from './lib/pkScale'
import { LOCAL_ANAESTHETICS, onsetIndex } from './models/lokalanaesthetika'

/**
 * Drei Eigenschaften, drei Spalten: Der pKa bestimmt den Anschlag, die
 * Lipophilie die Wirkstärke, die Proteinbindung die Dauer.
 */

const W = 700
const H = 340
const P = { l: 128, r: 44, t: 64 }
const ROW = 32
const BAR_MAX = 200

type Metric = 'onset' | 'duration' | 'binding' | 'maxDose'

const METRICS: Record<Metric, { label: string; value: (d: (typeof LOCAL_ANAESTHETICS)[number]) => number; format: (v: number) => string; axis: string }> = {
  onset: {
    label: 'Anschlag',
    value: (d) => onsetIndex(d),
    format: (v) => `${de(v, 2)} ×`,
    axis: 'Anteil der ungeladenen Base, Lidocain = 1',
  },
  duration: {
    label: 'Wirkdauer',
    value: (d) => d.duration,
    format: (v) => `${de(v, 0)} min`,
    axis: 'Wirkdauer bei Infiltration [min]',
  },
  binding: {
    label: 'Proteinbindung',
    value: (d) => d.binding,
    format: (v) => `${de(v, 0)} %`,
    axis: 'Proteinbindung [%]',
  },
  maxDose: {
    label: 'Höchstdosis',
    value: (d) => d.maxPlain,
    format: (v) => `${de(v, 1)} mg/kg`,
    axis: 'Höchstdosis ohne Adrenalinzusatz [mg/kg]',
  },
}

export default function LaComparison(props: FigureProps) {
  const [metric, setMetric] = useState<Metric>('duration')
  const m = METRICS[metric]
  const max = Math.max(...LOCAL_ANAESTHETICS.map(m.value))
  const sorted = [...LOCAL_ANAESTHETICS].sort((a, b) => m.value(a) - m.value(b))

  return (
    <Figure title="Die Substanzen im Vergleich" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Vergleich nach ${m.label}`}>
        <text x={P.l} y={26} className="fig-label">
          {m.label}
        </text>
        <text x={P.l} y={46} className="fig-note">
          {m.axis}
        </text>
        {sorted.map((drug, i) => {
          const y = P.t + i * ROW
          const v = m.value(drug)
          return (
            <g key={drug.id}>
              <text x={P.l - 12} y={y + 13} textAnchor="end" className="fig-note">
                {drug.name}
              </text>
              <rect
                x={P.l}
                y={y}
                width={Math.max((v / max) * BAR_MAX, 2)}
                height={18}
                rx={2}
                fill={drug.type === 'Ester' ? 'var(--violet)' : 'var(--fig-art)'}
              />
              <text x={P.l + (v / max) * BAR_MAX + 12} y={y + 13} className="fig-value">
                {m.format(v)}
              </text>
              <text x={W - P.r} y={y + 13} textAnchor="end" className="fig-note">
                {drug.type} · pKa {de(drug.pKa, 1)} · logP {de(drug.logP, 1)}
              </text>
            </g>
          )
        })}
      </svg>

      <div className="controls">
        <div className="segmented">
          {(Object.keys(METRICS) as Metric[]).map((k) => (
            <button key={k} type="button" className={k === metric ? 'is-active' : ''} onClick={() => setMetric(k)}>
              {METRICS[k].label}
            </button>
          ))}
        </div>
        <p className="fig-note">
          Die drei Eigenschaften lassen sich ineinander übersetzen: Ein niedriger pKa bedeutet mehr Base und damit einen
          schnellen Anschlag, ein hoher logP bedeutet eine starke Bindung an die Membran und damit Wirkstärke, und eine
          hohe Proteinbindung hält die Substanz am Rezeptor und verlängert die Wirkung.
        </p>
      </div>
    </Figure>
  )
}
