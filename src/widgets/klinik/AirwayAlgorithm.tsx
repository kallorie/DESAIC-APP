import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { AIRWAY_PLANS } from './models/airway'

/**
 * Der lineare Algorithmus für den unerwartet schwierigen Atemweg. Jeder Plan
 * hat eine feste Obergrenze an Versuchen; der Übergang wird laut ausgesprochen.
 */

const W = 720
const H = 600
const BOX_X = 24
const BOX_W = 310
const GAP = 20
const TOP = 60
const PANEL_X = 376

/** Bricht einen Satz an Wortgrenzen in Zeilen fester Länge um. */
function wrap(text: string, max: number): string[] {
  const lines: string[] = []
  let line = ''
  for (const word of text.split(' ')) {
    if (line && (line + ' ' + word).length > max) {
      lines.push(line)
      line = word
    } else {
      line = line ? `${line} ${word}` : word
    }
  }
  if (line) lines.push(line)
  return lines
}

function Lines({ text, max, x, y, dy = 17 }: { text: string; max: number; x: number; y: number; dy?: number }) {
  return (
    <>
      {wrap(text, max).map((l, i) => (
        <text key={l} x={x} y={y + i * dy} className="fig-note">
          {l}
        </text>
      ))}
    </>
  )
}

/** Kästen wachsen mit ihrem Text; einmal beim Laden berechnet. */
const BOXES = AIRWAY_PLANS.reduce<{ p: (typeof AIRWAY_PLANS)[number]; limit: string[]; exit: string[]; y: number; height: number }[]>(
  (acc, p) => {
    const limit = wrap(p.limit, 40)
    const exit = wrap(`danach: ${p.exit}`, 40)
    const height = 36 + limit.length * 17 + 10 + exit.length * 17 + 10
    const y = acc.length ? acc[acc.length - 1].y + acc[acc.length - 1].height + GAP : TOP
    acc.push({ p, limit, exit, y, height })
    return acc
  },
  [],
)

/** Zeilen der rechten Spalte mit ihren Höhen. */
function panelRows(steps: string[], start: number) {
  return steps.reduce<{ s: string; lines: string[]; y: number }[]>((acc, s) => {
    const lines = wrap(s, 44)
    const y = acc.length ? acc[acc.length - 1].y + acc[acc.length - 1].lines.length * 17 + 14 : start
    acc.push({ s, lines, y })
    return acc
  }, [])
}

export default function AirwayAlgorithm(props: FigureProps) {
  const [id, setId] = useState(AIRWAY_PLANS[0].id)
  const index = AIRWAY_PLANS.findIndex((p) => p.id === id)
  const plan = AIRWAY_PLANS[index] ?? AIRWAY_PLANS[0]

  const boxes = BOXES
  const planLimit = wrap(plan.limit, 44)
  const rows = panelRows(plan.steps, TOP + 32 + planLimit.length * 17 + 16)

  return (
    <Figure title="Plan A bis D beim unerwartet schwierigen Atemweg" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`${plan.plan}: ${plan.title}`}>
        <text x={BOX_X} y={26} className="fig-label">
          Hilfe rufen, Zeit mitlaufen lassen,
        </text>
        <text x={BOX_X} y={44} className="fig-label">
          Notfallset für den Halszugang öffnen
        </text>

        {boxes.map((b, i) => {
          const active = b.p.id === id
          const passed = i < index
          return (
            <g key={b.p.id} onClick={() => setId(b.p.id)} style={{ cursor: 'pointer' }}>
              <rect
                x={BOX_X}
                y={b.y}
                width={BOX_W}
                height={b.height}
                rx={8}
                fill={active ? 'var(--brand-soft)' : 'var(--fig-fill)'}
                stroke={active ? 'var(--brand)' : 'var(--fig-line)'}
                strokeWidth={active ? 2.4 : 1}
                opacity={passed ? 0.55 : 1}
              />
              <text x={BOX_X + 16} y={b.y + 24} className="fig-label">
                {b.p.plan}: {b.p.title}
              </text>
              {b.limit.map((l, j) => (
                <text key={l} x={BOX_X + 16} y={b.y + 46 + j * 17} className="fig-note">
                  {l}
                </text>
              ))}
              {b.exit.map((l, j) => (
                <text key={l} x={BOX_X + 16} y={b.y + 56 + b.limit.length * 17 + j * 17} className="fig-note">
                  {l}
                </text>
              ))}
              {i < boxes.length - 1 && (
                <path
                  d={`M${BOX_X + BOX_W / 2} ${b.y + b.height} L${BOX_X + BOX_W / 2} ${b.y + b.height + GAP - 7}`}
                  stroke="var(--fig-line)"
                  strokeWidth={2}
                  markerEnd="url(#dsa-airway-arrow)"
                />
              )}
            </g>
          )
        })}

        <defs>
          <marker id="dsa-airway-arrow" markerWidth="9" markerHeight="9" refX="5" refY="4.5" orient="auto">
            <path d="M0 0 L9 4.5 L0 9 Z" fill="var(--fig-line)" />
          </marker>
        </defs>

        {/* Rückweg: nach Plan B ist der Normalfall das Aufwachenlassen */}
        <path
          d={`M${BOX_X + BOX_W + 6} ${boxes[1].y + boxes[1].height / 2} C${BOX_X + BOX_W + 34} ${boxes[1].y} ${BOX_X + BOX_W + 34} ${TOP + 24} ${BOX_X + BOX_W + 6} ${TOP + 20}`}
          fill="none"
          stroke="var(--fig-cond)"
          strokeWidth={1.8}
          strokeDasharray="5 4"
        />
        <text x={BOX_X + BOX_W + 4} y={TOP - 10} textAnchor="middle" className="fig-note">
          Narkose beenden
        </text>

        {/* Rechte Spalte: der gewählte Plan im Einzelnen */}
        <line x1={PANEL_X - 24} y1={TOP} x2={PANEL_X - 24} y2={H - 30} stroke="var(--fig-line)" strokeWidth={1} />
        <text x={PANEL_X} y={TOP + 4} className="fig-label">
          {plan.plan}: {plan.title}
        </text>
        <Lines text={plan.limit} max={44} x={PANEL_X} y={TOP + 32} />
        {rows.map((row) => (
          <g key={row.s}>
            <circle cx={PANEL_X + 5} cy={row.y - 5} r={4} fill="var(--fig-art)" />
            {row.lines.map((l, i) => (
              <text key={l} x={PANEL_X + 20} y={row.y + i * 17} className="fig-note">
                {l}
              </text>
            ))}
          </g>
        ))}
      </svg>

      <div className="controls">
        <div className="segmented">
          {AIRWAY_PLANS.map((p) => (
            <button key={p.id} type="button" className={p.id === id ? 'is-active' : ''} onClick={() => setId(p.id)}>
              {p.plan}
            </button>
          ))}
        </div>
        <p className="fig-note">
          Der Übergang zwischen zwei Plänen wird ausgesprochen, damit das ganze Team denselben Stand hat.
        </p>
      </div>
    </Figure>
  )
}
