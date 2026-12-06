import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Die primäre Hämostase in vier Schritten am verletzten Gefäß: Adhäsion,
 * Aktivierung, Sekretion und Aggregation. Die Angriffspunkte der
 * Thrombozytenhemmer liegen in den beiden letzten Schritten.
 */

const W = 700
const H = 330
const WALL_Y = 70
const WALL_H = 16
const LUMEN_H = 140
const R = 14

interface Step {
  id: string
  label: string
  detail: string
  x: number
  drug?: string
}

const STEPS: Step[] = [
  { id: 'adhaesion', label: 'Adhäsion', detail: 'GPIb bindet über den von-Willebrand-Faktor an freigelegtes Kollagen', x: 150 },
  { id: 'aktivierung', label: 'Aktivierung', detail: 'Formwandel, Pseudopodien, Phosphatidylserin wird nach außen gekehrt', x: 284 },
  {
    id: 'sekretion',
    label: 'Sekretion',
    detail: 'ADP aus den dichten Granula, Thromboxan A₂ über die Cyclooxygenase',
    x: 418,
    drug: 'Acetylsalicylsäure hemmt die Cyclooxygenase, Clopidogrel den ADP-Rezeptor P2Y₁₂',
  },
  {
    id: 'aggregation',
    label: 'Aggregation',
    detail: 'GPIIb/IIIa bindet Fibrinogen und vernetzt die Thrombozyten zum weißen Thrombus',
    x: 560,
    drug: 'Abciximab und Tirofiban blockieren GPIIb/IIIa',
  },
]

function Spiky({ x, y }: { x: number; y: number }) {
  const spikes = Array.from({ length: 9 }, (_, i) => {
    const a = (i / 9) * Math.PI * 2
    return `M${x + Math.cos(a) * R},${y + Math.sin(a) * R}L${x + Math.cos(a) * (R + 6)},${y + Math.sin(a) * (R + 6)}`
  })
  return (
    <g>
      {spikes.map((d) => (
        <path key={d} d={d} stroke="var(--fig-cond)" strokeWidth={1.6} strokeLinecap="round" />
      ))}
      <circle cx={x} cy={y} r={R} fill="var(--fig-cond)" stroke="var(--fig-line)" strokeWidth={0.7} />
    </g>
  )
}

export default function PrimaryHaemostasis(props: FigureProps) {
  const [sel, setSel] = useState('adhaesion')
  const current = STEPS.find((s) => s.id === sel)!
  const surface = WALL_Y + WALL_H

  return (
    <Figure title="Primäre Hämostase am verletzten Gefäß" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Primäre Hämostase, Schritt ${current.label}`}>
        <text x={16} y={26} className="fig-label">
          Vier Schritte vom freigelegten Kollagen zum weißen Thrombus
        </text>

        <rect x={current.x - 62} y={WALL_Y - 6} width={124} height={WALL_H + LUMEN_H + 12} rx={6} fill="var(--brand-soft)" stroke="var(--brand)" strokeWidth={1.2} />

        <rect x={16} y={WALL_Y} width={W - 32} height={WALL_H} fill="var(--fig-tissue)" />
        <rect x={84} y={WALL_Y} width={W - 168} height={WALL_H} fill="var(--fig-muscle)" />
        <rect x={16} y={surface} width={W - 32} height={LUMEN_H} fill="var(--fig-art)" opacity={0.06} />
        <text x={84} y={WALL_Y - 12} className="fig-note">
          freigelegtes Kollagen
        </text>
        <text x={16} y={WALL_Y - 12} className="fig-note">
          Endothel
        </text>

        {/* 1 Adhäsion: flache Scheibe am von-Willebrand-Faktor */}
        <path
          d={`M${STEPS[0].x - 8},${surface} C${STEPS[0].x - 2},${surface + 10} ${STEPS[0].x + 4},${surface + 6} ${STEPS[0].x},${surface + 20}`}
          fill="none"
          stroke="var(--violet)"
          strokeWidth={2.2}
        />
        <ellipse cx={STEPS[0].x} cy={surface + 30} rx={R * 1.3} ry={R * 0.6} fill="var(--fig-cond)" stroke="var(--fig-line)" strokeWidth={0.7} />
        <text x={STEPS[0].x + 22} y={surface + 16} className="fig-note" style={{ fill: 'var(--violet)' }}>
          vWF
        </text>

        {/* 2 Aktivierung */}
        <Spiky x={STEPS[1].x} y={surface + R + 6} />

        {/* 3 Sekretion: Granulainhalt */}
        <Spiky x={STEPS[2].x} y={surface + R + 6} />
        {[
          [-26, 46],
          [-10, 58],
          [12, 52],
          [28, 44],
          [2, 70],
        ].map(([dx, dy]) => (
          <circle key={`${dx}${dy}`} cx={STEPS[2].x + dx} cy={surface + dy} r={2.6} fill="var(--fig-art)" />
        ))}
        <text x={STEPS[2].x} y={surface + 92} textAnchor="middle" className="fig-note" style={{ fill: 'var(--fig-art)' }}>
          ADP, TXA₂
        </text>

        {/* 4 Aggregation */}
        {[
          [-22, R + 6],
          [22, R + 6],
          [0, R + 40],
        ].map(([dx, dy]) => (
          <Spiky key={`${dx}${dy}`} x={STEPS[3].x + dx} y={surface + dy} />
        ))}
        <line x1={STEPS[3].x - 10} x2={STEPS[3].x + 10} y1={surface + R + 6} y2={surface + R + 6} stroke="var(--fig-ven)" strokeWidth={2.6} />
        <line x1={STEPS[3].x - 14} x2={STEPS[3].x - 6} y1={surface + R + 18} y2={surface + R + 28} stroke="var(--fig-ven)" strokeWidth={2.6} />
        <line x1={STEPS[3].x + 14} x2={STEPS[3].x + 6} y1={surface + R + 18} y2={surface + R + 28} stroke="var(--fig-ven)" strokeWidth={2.6} />
        <text x={STEPS[3].x} y={surface + 92} textAnchor="middle" className="fig-note" style={{ fill: 'var(--fig-ven)' }}>
          Fibrinogenbrücken
        </text>

        {STEPS.map((s, i) => (
          <text
            key={s.id}
            x={s.x}
            y={surface + LUMEN_H - 14}
            textAnchor="middle"
            className="fig-label"
            style={{ fill: s.id === sel ? 'var(--fig-art)' : 'var(--text)', cursor: 'pointer' }}
            onClick={() => setSel(s.id)}
          >
            {i + 1}. {s.label}
          </text>
        ))}

        <text x={16} y={H - 46} className="fig-label">
          {current.label}
        </text>
        <text x={16} y={H - 28} className="fig-note">
          {current.detail}
        </text>
        <text x={16} y={H - 10} className="fig-note" style={{ fill: 'var(--fig-art)' }}>
          {current.drug ?? 'Thrombozytenhemmer greifen erst in den Schritten 3 und 4 an'}
        </text>
      </svg>

      <div className="controls">
        <div className="segmented">
          {STEPS.map((s) => (
            <button key={s.id} type="button" className={s.id === sel ? 'is-active' : ''} onClick={() => setSel(s.id)}>
              {s.label}
            </button>
          ))}
        </div>
        <p className="fig-note">
          Der von-Willebrand-Faktor hat zwei Aufgaben: Er vermittelt die Adhäsion an das Kollagen und trägt den Faktor
          VIII im Plasma. Deshalb geht ein schwerer von-Willebrand-Mangel mit einer verlängerten aPTT einher, obwohl die
          Störung zur primären Hämostase gehört.
        </p>
      </div>
    </Figure>
  )
}
