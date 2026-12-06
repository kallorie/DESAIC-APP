import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { de } from './lib/pkScale'
import { LAST_AVOID, LAST_STEPS, lipidDose } from './models/lokalanaesthetika'

/**
 * Die Behandlung der systemischen Toxizität ist eine Checkliste, keine
 * Überlegung. Entscheidend sind Reihenfolge und die Dinge, die man nicht tut.
 */

const W = 700
const BOX_H = 62
const GAP = 8
const P = { l: 54, r: 40, t: 56 }
const H = P.t + LAST_STEPS.length * (BOX_H + GAP) + 54

/** Text auf Zeilen umbrechen, ohne Wörter zu zerschneiden. */
function wrap(text: string, max: number): string[] {
  const lines: string[] = []
  let line = ''
  for (const word of text.split(' ')) {
    if (line && (line + ' ' + word).length > max) {
      lines.push(line)
      line = word
    } else {
      line = line ? line + ' ' + word : word
    }
  }
  if (line) lines.push(line)
  return lines
}

export default function LaLipidRescue(props: FigureProps) {
  const [weight, setWeight] = useState(70)
  const dose = lipidDose(weight)

  return (
    <Figure title="Behandlung der systemischen Toxizität" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Checkliste zur Behandlung der systemischen Toxizität von Lokalanästhetika">
        <text x={P.l} y={28} className="fig-label">
          Reihenfolge nach der Checkliste der ASRA
        </text>
        {LAST_STEPS.map((step, i) => {
          const y = P.t + i * (BOX_H + GAP)
          const highlight = step.id === 'lipid'
          return (
            <g key={step.id}>
              <rect
                x={P.l}
                y={y}
                width={W - P.l - P.r}
                height={BOX_H}
                rx={5}
                fill={highlight ? 'var(--brand-soft)' : 'var(--fig-fill)'}
                stroke="var(--fig-line)"
                strokeWidth={0.8}
              />
              <circle cx={P.l - 22} cy={y + BOX_H / 2} r={13} fill={highlight ? 'var(--fig-art)' : 'var(--fig-ven)'} />
              <text
                x={P.l - 22}
                y={y + BOX_H / 2 + 5}
                textAnchor="middle"
                className="fig-value"
                style={{ fill: 'var(--surface)' }}
              >
                {i + 1}
              </text>
              <text x={P.l + 14} y={y + 22} className="fig-label">
                {step.title}
              </text>
              {wrap(step.detail, 92).map((line, j) => (
                <text key={line} x={P.l + 14} y={y + 40 + j * 15} className="fig-note">
                  {line}
                </text>
              ))}
            </g>
          )
        })}
        <text x={P.l} y={H - 26} className="fig-note">
          Nicht geben: {LAST_AVOID.join(', ')}.
        </text>
      </svg>

      <div className="controls">
        <Slider label="Körpergewicht" value={weight} min={10} max={120} step={5} unit="kg" format={(v) => de(v, 0)} onChange={setWeight} />
        <div className="readout">
          <div>
            <span className="fig-value">{de(dose.bolusMl, 0)} ml</span>
            <span>Bolus der 20-prozentigen Lipidemulsion über 2 bis 3 Minuten</span>
          </div>
          <div>
            <span className="fig-value">{de(dose.infusionMlPerMin, 1)} ml/min</span>
            <span>anschließende Infusion</span>
          </div>
          <div>
            <span className="fig-value">{de(dose.maxMl, 0)} ml</span>
            <span>Obergrenze in der ersten halben Stunde</span>
          </div>
        </div>
        <p className="fig-note">{dose.text} Bei anhaltendem Kreislaufversagen bis zu drei Boli und doppelte Infusionsrate; nach Erreichen der Stabilität noch mindestens zehn Minuten weiterlaufen lassen.</p>
      </div>
    </Figure>
  )
}
