import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { de } from '../physio/lib/scale'
import { nutritionFraction, nutritionPlan } from './models/icuweitere'

/**
 * Energie- und Proteinziel der Ernährung kritisch Kranker mit
 * Aufbau in der Akutphase und bei Refeeding-Risiko.
 */

const DAYS = [1, 2, 3, 4, 5, 6, 7]

export default function IeNutrition(props: FigureProps) {
  const [weight, setWeight] = useState(80)
  const [height, setHeight] = useState(175)
  const [day, setDay] = useState(2)
  const [refeeding, setRefeeding] = useState(false)
  const p = nutritionPlan({ weightKg: weight, heightCm: height, day, refeeding })
  const x0 = 40
  const bw = 46
  const gap = 12
  const top = 30
  const h = 150
  return (
    <Figure title="Ernährung: Energie- und Proteinziel" interactive {...props}>
      <div className="chips row">
        <button type="button" className={`chip ${refeeding ? 'on' : ''}`} onClick={() => setRefeeding(!refeeding)}>
          Refeeding-Risiko
        </button>
      </div>
      <svg
        viewBox="0 0 720 230"
        className="chart"
        role="img"
        aria-label={`Tag ${day}: ${Math.round(p.kcal)} kcal, ${Math.round(p.protein)} g Protein`}
      >
        <line x1={x0 - 6} x2={x0 + DAYS.length * (bw + gap)} y1={top} y2={top} stroke="var(--fig-grid)" strokeDasharray="4 4" />
        <text x={x0 - 10} y={top + 4} textAnchor="end" className="fig-note">
          100 %
        </text>
        <line x1={x0 - 6} x2={x0 + DAYS.length * (bw + gap)} y1={top + h} y2={top + h} stroke="var(--fig-line)" />
        {DAYS.map((d, i) => {
          const f = nutritionFraction(d, refeeding)
          const bx = x0 + i * (bw + gap)
          const on = d === Math.min(day, 7)
          return (
            <g key={d}>
              <rect
                x={bx}
                y={top + h - f * h}
                width={bw}
                height={f * h}
                rx={4}
                fill={refeeding ? 'var(--fig-cond)' : 'var(--brand)'}
                opacity={on ? 0.9 : 0.3}
              />
              <text x={bx + bw / 2} y={top + h + 18} textAnchor="middle" className="fig-note">
                Tag {d}
                {d === 7 ? '+' : ''}
              </text>
            </g>
          )
        })}
        <g transform="translate(470,40)">
          <text x={0} y={0} className="fig-note">
            Energie an Tag {day}
          </text>
          <text x={0} y={24} className="fig-value" style={{ fontSize: 18 }}>
            {de(Math.round(p.kcal / 10) * 10, 0)} kcal/d
          </text>
          <text x={0} y={44} className="fig-note">
            Ziel {de(Math.round(p.fullKcal / 10) * 10, 0)} kcal/d ({de(p.fraction * 100, 0)} %)
          </text>
          <text x={0} y={76} className="fig-note">
            Protein (Ziel)
          </text>
          <text x={0} y={100} className="fig-value" style={{ fontSize: 18 }}>
            {de(Math.round(p.protein), 0)} g/d
          </text>
          <text x={0} y={132} className="fig-note">
            BMI {de(p.bmi, 1)} · Bezugsgewicht {de(p.refWeight, 0)} kg
          </text>
        </g>
        <text x={10} y={222} className="fig-note" style={{ fontSize: 11 }}>
          {p.note}
        </text>
      </svg>
      <div className="controls">
        <Slider label="Körpergewicht" min={40} max={180} step={1} value={weight} onChange={setWeight} format={(v) => `${v} kg`} />
        <Slider label="Körpergröße" min={150} max={200} step={1} value={height} onChange={setHeight} format={(v) => `${v} cm`} />
        <Slider label="Behandlungstag" min={1} max={10} step={1} value={day} onChange={setDay} format={(v) => `Tag ${v}`} />
        <p className="muted small">
          Richtwerte: 20–25 kcal/kg/d und 1,2–1,5 g/kg/d Protein. Bei Adipositas dient das Sollgewicht plus ein Drittel des Übergewichts als
          Bezug. Die indirekte Kalorimetrie ersetzt Schätzformeln, wo verfügbar.
        </p>
      </div>
    </Figure>
  )
}
