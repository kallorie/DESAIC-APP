import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { ENZYME_INDUCERS, inducedRelaxantNeed, SEIZURE_DRUGS, type SeizureEffect } from './models/innere'

const W = 720
const ROW = 30

const COLUMNS: { effect: SeizureEffect; head: string; colour: string }[] = [
  { effect: 'senkt die Schwelle', head: 'senkt die Krampfschwelle', colour: 'var(--fig-art)' },
  { effect: 'neutral', head: 'neutral', colour: 'var(--fig-tissue)' },
  { effect: 'hebt die Schwelle', head: 'hebt die Krampfschwelle', colour: 'var(--fig-ven)' },
]

/** Anästhetika und die Krampfschwelle, dazu die Enzyminduktion. */
export default function InSeizureThreshold(props: FigureProps) {
  const [id, setId] = useState('sevofluran')
  const [inducers, setInducers] = useState(1)
  const drug = SEIZURE_DRUGS.find((d) => d.id === id) ?? SEIZURE_DRUGS[0]
  const rows = Math.max(...COLUMNS.map((c) => SEIZURE_DRUGS.filter((d) => d.effect === c.effect).length))
  const H = 56 + rows * ROW

  return (
    <Figure title="Anästhetika und die Krampfschwelle" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`${drug.label}: ${drug.effect}`}>
        {COLUMNS.map((col, j) => {
          const x = 10 + j * ((W - 20) / 3)
          const w = (W - 20) / 3 - 10
          const list = SEIZURE_DRUGS.filter((d) => d.effect === col.effect)
          return (
            <g key={col.effect}>
              <rect x={x} y={10} width={w} height={26} rx={5} fill={col.colour} opacity={0.2} />
              <text x={x + w / 2} y={28} textAnchor="middle" className="fig-value" style={{ fontSize: 12 }}>
                {col.head}
              </text>
              {list.map((d, i) => {
                const y = 44 + i * ROW
                const active = d.id === drug.id
                return (
                  <g key={d.id}>
                    <rect
                      x={x}
                      y={y}
                      width={w}
                      height={ROW - 6}
                      rx={4}
                      fill={active ? 'var(--brand)' : col.colour}
                      opacity={active ? 0.26 : 0.08}
                    />
                    <text x={x + 10} y={y + 16} className={active ? 'fig-value' : 'fig-label'} style={{ fontSize: 11.5 }}>
                      {d.label}
                    </text>
                  </g>
                )
              })}
            </g>
          )
        })}
      </svg>

      <div className="controls">
        <div className="chips row">
          {SEIZURE_DRUGS.map((d) => (
            <button key={d.id} type="button" className={`chip ${d.id === drug.id ? 'on' : ''}`} onClick={() => setId(d.id)}>
              {d.label}
            </button>
          ))}
        </div>
        <p className="fig-note">
          {drug.label}: {drug.note}
        </p>
        <Slider
          label="enzyminduzierende Antiepileptika"
          min={0}
          max={3}
          step={1}
          value={inducers}
          onChange={setInducers}
          format={(v) => `${v} Substanz${v === 1 ? '' : 'en'}`}
        />
        <div className="readout">
          <div>
            <span>Rocuroniumbedarf, geschätzt</span>
            <strong>{inducedRelaxantNeed(0.6, inducers)} mg/kg</strong>
          </div>
          <div>
            <span>Enzyminduktoren</span>
            <strong>{ENZYME_INDUCERS.join(', ')}</strong>
          </div>
        </div>
        <p className="fig-note">
          Die Schätzung zeigt die Richtung: Unter Enzyminduktion wirken aminosteroidale Relaxanzien kürzer, und der Bedarf
          steigt. Gesteuert wird nach Relaxometrie, nicht nach einer Formel.
        </p>
      </div>
    </Figure>
  )
}
