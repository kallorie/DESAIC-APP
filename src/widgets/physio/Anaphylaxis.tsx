import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { de } from './lib/scale'
import { ANAPHYLAXIS_GRADES, ANAPHYLAXIS_TRIGGERS, tryptaseThreshold } from './models/haemostase'

/**
 * Die perioperative Anaphylaxie: Auslöser nach Häufigkeit, Schweregrade nach
 * Ring und Messner und die Regel, ab wann ein Tryptasewert verwertbar ist.
 */

const W = 700
const H = 380
const PIE_CX = 112
const PIE_CY = 148
const PIE_R = 76
const LIST_X = 226
const GRADE_Y = 262

const COLORS = ['var(--fig-art)', 'var(--fig-ven)', 'var(--violet)', 'var(--fig-cond)', 'var(--fig-tissue)', 'var(--fig-line)']

function arc(cx: number, cy: number, r: number, from: number, to: number) {
  const a0 = (from / 100) * Math.PI * 2 - Math.PI / 2
  const a1 = (to / 100) * Math.PI * 2 - Math.PI / 2
  const large = to - from > 50 ? 1 : 0
  return `M${cx},${cy}L${cx + Math.cos(a0) * r},${cy + Math.sin(a0) * r}A${r},${r} 0 ${large} 1 ${cx + Math.cos(a1) * r},${cy + Math.sin(a1) * r}Z`
}

export default function Anaphylaxis(props: FigureProps) {
  const [baseline, setBaseline] = useState(5)
  const [grade, setGrade] = useState(3)
  const threshold = tryptaseThreshold(baseline)
  const current = ANAPHYLAXIS_GRADES.find((g) => g.grade === grade)!

  const slices = ANAPHYLAXIS_TRIGGERS.map((t, i) => {
    const from = ANAPHYLAXIS_TRIGGERS.slice(0, i).reduce((s, x) => s + x.share, 0)
    return { ...t, from, to: from + t.share, color: COLORS[i % COLORS.length] }
  })

  return (
    <Figure title="Perioperative Anaphylaxie" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Perioperative Anaphylaxie, Schweregrad ${grade}`}>
        <text x={16} y={26} className="fig-label">
          Auslöser der perioperativen Anaphylaxie
        </text>
        <text x={16} y={46} className="fig-note">
          Anteile nach den europäischen Meldesystemen, gerundet.
        </text>

        {slices.map((s) => (
          <path key={s.id} d={arc(PIE_CX, PIE_CY, PIE_R, s.from, s.to)} style={{ fill: s.color }} opacity={0.75} stroke="var(--surface)" strokeWidth={1.4} />
        ))}
        {slices.map((s, i) => (
          <g key={`l${s.id}`}>
            <rect x={LIST_X} y={82 + i * 22} width={12} height={12} style={{ fill: s.color }} opacity={0.75} />
            <text x={LIST_X + 20} y={92 + i * 22} className="fig-note">
              {s.label}
            </text>
            <text x={LIST_X + 196} y={92 + i * 22} textAnchor="end" className="fig-value">
              {de(s.share, 0)} %
            </text>
          </g>
        ))}

        <g transform={`translate(${LIST_X + 236} 68)`}>
          <text className="fig-label">Tryptase</text>
          <text y={22} className="fig-note">
            verwertbar ab
          </text>
          <text y={44} className="fig-value">
            {de(threshold, 1)} µg/l
          </text>
          <text y={64} className="fig-note">
            Regel: 1,2 × Basalwert + 2
          </text>
          <text y={90} className="fig-note">
            Abnahme nach 30 bis 120 Minuten
          </text>
          <text y={108} className="fig-note">
            und Basalwert nach 24 Stunden
          </text>
        </g>

        {/* Schweregrade */}
        <text x={16} y={GRADE_Y - 16} className="fig-label">
          Schweregrade nach Ring und Messner
        </text>
        {ANAPHYLAXIS_GRADES.map((g, i) => {
          const x = 16 + i * 170
          const active = g.grade === grade
          return (
            <g key={g.grade} onClick={() => setGrade(g.grade)} style={{ cursor: 'pointer' }}>
              <rect
                x={x}
                y={GRADE_Y}
                width={160}
                height={62}
                rx={5}
                fill={active ? 'var(--brand-soft)' : 'var(--fig-fill)'}
                stroke={active ? 'var(--brand)' : 'var(--fig-line)'}
                strokeWidth={active ? 1.3 : 0.7}
              />
              <rect x={x} y={GRADE_Y} width={160} height={4} rx={2} style={{ fill: COLORS[Math.min(g.grade - 1, 3)] }} opacity={0.3 + g.grade * 0.17} />
              <text x={x + 12} y={GRADE_Y + 26} className="fig-value">
                Grad {g.grade}
              </text>
              <text x={x + 12} y={GRADE_Y + 44} className="fig-note">
                {g.zeichen.split(',')[0]}
              </text>
            </g>
          )
        })}
        <text x={16} y={H - 14} className="fig-note">
          Grad {current.grade}: {current.zeichen}. {current.therapie}.
        </text>
      </svg>

      <div className="controls">
        <Slider
          label="Basale Tryptase"
          value={baseline}
          min={1}
          max={20}
          step={0.5}
          unit="µg/l"
          format={(v) => de(v, 1)}
          onChange={setBaseline}
        />
        <div className="segmented">
          {ANAPHYLAXIS_GRADES.map((g) => (
            <button key={g.grade} type="button" className={g.grade === grade ? 'is-active' : ''} onClick={() => setGrade(g.grade)}>
              Grad {g.grade}
            </button>
          ))}
        </div>
        <p className="fig-note">
          Entscheidend ist der Vergleich mit dem Basalwert, nicht der absolute Wert: Ein Anstieg über 1,2 × Basalwert
          plus 2 µg/l spricht für eine Mastzellaktivierung, ein Wert im Normbereich schließt eine Anaphylaxie nicht aus.
          Die Allergiediagnostik mit Haut- und Provokationstests folgt vier bis sechs Wochen später.
        </p>
      </div>
    </Figure>
  )
}
