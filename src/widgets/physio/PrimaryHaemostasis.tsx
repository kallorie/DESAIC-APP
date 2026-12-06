import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Die primäre Hämostase in vier Schritten am verletzten Gefäß: Adhäsion,
 * Aktivierung, Sekretion und Aggregation. Die Angriffspunkte der
 * Thrombozytenhemmer liegen in den beiden letzten Schritten.
 */

const W = 700
const H = 360
const VESSEL_TOP = 96
const VESSEL_H = 150
const ENDO = 14

interface Step {
  id: string
  label: string
  detail: string
  /** Mittelpunkt der Thrombozyten dieses Schritts. */
  x: number
  drug?: string
}

const STEPS: Step[] = [
  { id: 'adhaesion', label: 'Adhäsion', detail: 'GPIb bindet über den von-Willebrand-Faktor an freigelegtes Kollagen', x: 150 },
  { id: 'aktivierung', label: 'Aktivierung', detail: 'Formwandel, Ausbildung von Pseudopodien, Umlagerung von Phosphatidylserin', x: 290 },
  { id: 'sekretion', label: 'Sekretion', detail: 'ADP aus den dichten Granula, Thromboxan A₂ aus der Cyclooxygenase', x: 430, drug: 'Acetylsalicylsäure hemmt die Cyclooxygenase, Clopidogrel den ADP-Rezeptor P2Y₁₂' },
  { id: 'aggregation', label: 'Aggregation', detail: 'GPIIb/IIIa bindet Fibrinogen und vernetzt die Thrombozyten zum weißen Thrombus', x: 578, drug: 'Abciximab und Tirofiban blockieren GPIIb/IIIa' },
]

function Platelet({ x, y, r, active }: { x: number; y: number; r: number; active: boolean }) {
  if (!active) return <circle cx={x} cy={y} r={r} fill="var(--fig-cond)" stroke="var(--fig-line)" strokeWidth={0.7} />
  const spikes = Array.from({ length: 8 }, (_, i) => {
    const a = (i / 8) * Math.PI * 2
    return `M${x + Math.cos(a) * r},${y + Math.sin(a) * r}L${x + Math.cos(a) * (r + 5)},${y + Math.sin(a) * (r + 5)}`
  })
  return (
    <g>
      {spikes.map((d) => (
        <path key={d} d={d} stroke="var(--fig-cond)" strokeWidth={1.4} />
      ))}
      <circle cx={x} cy={y} r={r} fill="var(--fig-cond)" stroke="var(--fig-line)" strokeWidth={0.7} />
    </g>
  )
}

export default function PrimaryHaemostasis(props: FigureProps) {
  const [sel, setSel] = useState('adhaesion')
  const current = STEPS.find((s) => s.id === sel)!
  const reached = STEPS.findIndex((s) => s.id === sel)

  return (
    <Figure title="Primäre Hämostase am verletzten Gefäß" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Primäre Hämostase, Schritt ${current.label}`}>
        <text x={16} y={26} className="fig-label">
          Vier Schritte vom freigelegten Kollagen zum weißen Thrombus
        </text>

        {/* Gefäßwand mit Defekt */}
        <rect x={16} y={VESSEL_TOP - ENDO} width={W - 32} height={ENDO} fill="var(--fig-tissue)" />
        <rect x={16} y={VESSEL_TOP} width={W - 32} height={VESSEL_H} fill="var(--fig-art)" opacity={0.07} />
        <rect x={16} y={VESSEL_TOP + VESSEL_H} width={W - 32} height={ENDO} fill="var(--fig-tissue)" />
        <rect x={96} y={VESSEL_TOP - ENDO} width={W - 190} height={ENDO} fill="var(--fig-muscle)" />
        <text x={96} y={VESSEL_TOP - ENDO - 8} className="fig-note">
          freigelegtes Kollagen der Subendothelialschicht
        </text>
        <text x={16} y={VESSEL_TOP + VESSEL_H + ENDO + 18} className="fig-note">
          Endothel
        </text>

        {/* von-Willebrand-Faktor als Brücke */}
        <path
          d={`M${STEPS[0].x - 26},${VESSEL_TOP} C${STEPS[0].x - 14},${VESSEL_TOP + 14} ${STEPS[0].x + 10},${VESSEL_TOP + 6} ${STEPS[0].x + 22},${VESSEL_TOP + 22}`}
          fill="none"
          stroke="var(--violet)"
          strokeWidth={2}
        />
        <text x={STEPS[0].x - 36} y={VESSEL_TOP + 58} className="fig-note" style={{ fill: 'var(--violet)' }}>
          von-Willebrand-Faktor
        </text>

        {STEPS.map((s, i) => {
          const active = i <= reached
          const y = VESSEL_TOP + 30 + (i === 3 ? 0 : 6)
          return (
            <g key={s.id} onClick={() => setSel(s.id)} style={{ cursor: 'pointer' }}>
              {i === 3 ? (
                <g>
                  {[-24, 0, 24].map((dx, j) => (
                    <Platelet key={dx} x={s.x + dx} y={y + (j === 1 ? -12 : 4)} r={13} active={active} />
                  ))}
                  {[-24, 0].map((dx) => (
                    <line key={dx} x1={s.x + dx + 10} x2={s.x + dx + 14} y1={y - 4} y2={y - 4} stroke="var(--fig-line)" strokeWidth={2.4} />
                  ))}
                </g>
              ) : (
                <Platelet x={s.x} y={y} r={15} active={active && i > 0} />
              )}
              <text x={s.x} y={VESSEL_TOP + VESSEL_H - 16} textAnchor="middle" className="fig-label" style={{ fill: s.id === sel ? 'var(--fig-art)' : 'var(--text)' }}>
                {i + 1}. {s.label}
              </text>
            </g>
          )
        })}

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
