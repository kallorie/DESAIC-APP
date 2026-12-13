import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { SE_STAGES, seStage } from './models/neurointensiv'

/**
 * Stufentherapie des generalisierten konvulsiven Status epilepticus:
 * Jede Stufe beginnt, wenn die vorherige den Anfall nicht beendet hat.
 */

export default function NiStatus(props: FigureProps) {
  const [min, setMin] = useState(12)
  const cur = seStage(min)
  const n = SE_STAGES.length
  const stepW = 136
  return (
    <Figure title="Status epilepticus: Stufentherapie" interactive {...props}>
      <svg viewBox="0 0 720 280" className="chart" role="img" aria-label={`${min} min: ${cur.label}`}>
        {SE_STAGES.map((s, i) => {
          const on = s.stage === cur.stage
          const past = s.stage < cur.stage
          const x0 = 14 + i * (stepW + 6)
          const y0 = 150 - i * 26
          return (
            <g key={s.stage}>
              <rect
                x={x0}
                y={y0}
                width={stepW}
                height={250 - y0 - 20}
                rx={8}
                fill={
                  on
                    ? 'color-mix(in srgb, var(--bad) 18%, var(--surface))'
                    : past
                      ? 'color-mix(in srgb, var(--fig-line) 14%, var(--surface))'
                      : 'var(--surface)'
                }
                stroke={on ? 'var(--bad)' : 'var(--fig-line)'}
                strokeWidth={on ? 2.5 : 1}
              />
              <text x={x0 + 10} y={y0 + 22} className="fig-label" style={{ fontSize: 12 }}>
                {s.stage === 0 ? 'Anfall' : `Stufe ${s.stage}`}
              </text>
              <text x={x0 + 10} y={y0 + 40} className="fig-note" style={{ fontSize: 10.5 }}>
                {s.stage === 4 ? 'ab 24 h' : `ab ${s.from} min`}
              </text>
              <text x={x0 + 10} y={y0 + 58} className="fig-note" style={{ fontSize: 10.5 }}>
                {s.label}
              </text>
            </g>
          )
        })}
        <text x={14} y={272} className="fig-label" style={{ fill: cur.stage >= 3 ? 'var(--bad)' : 'var(--text)' }}>
          {cur.drugs}
        </text>
        <text x={706} y={24} textAnchor="end" className="fig-value" style={{ fontSize: 17, fill: 'var(--bad)' }}>
          {min >= 24 * 60 ? '> 24 h' : `${min} min`}
        </text>
        <text x={706} y={44} textAnchor="end" className="fig-note">
          {n} Stufen, Zeitangaben Richtwerte
        </text>
      </svg>
      <div className="controls">
        <Slider
          label="Anfallsdauer"
          min={0}
          max={100}
          step={1}
          value={Math.min(min, 100)}
          onChange={(v) => setMin(v === 100 ? 24 * 60 : v)}
          format={(v) => (v === 100 ? 'über 24 h' : `${v} min`)}
        />
        <p className="muted small">
          Ein Anfall über 5 min oder Anfälle ohne zwischenzeitliche Erholung gelten als Status epilepticus. Benzodiazepine werden
          ausreichend hoch dosiert und früh gegeben; die häufigste Ursache eines Therapieversagens ist eine zu niedrige oder zu späte erste
          Dosis. Parallel: Atemweg, Glukose, Thiamin bei Verdacht auf Alkoholabusus, Ursachensuche.
        </p>
      </div>
    </Figure>
  )
}
