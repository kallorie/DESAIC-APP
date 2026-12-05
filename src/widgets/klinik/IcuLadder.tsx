import Figure, { type FigureProps } from '../../components/Figure'
import { Arrow, Lines } from './intensiv/draw'
import { wrap } from './intensiv/text'

interface LadderStep {
  t: string
  d?: string
  /** Schwelle oder Auslöser unter der Stufe. */
  at?: string
}

/** Eskalationstreppe von links unten nach rechts oben. */
export default function IcuLadder({ title, steps, axis = 'Eskalation', ...fig }: FigureProps & { title: string; steps: LadderStep[]; axis?: string }) {
  const W = 560
  const n = steps.length
  const stepW = (W - 40) / n
  const rise = 34
  const top = 16
  const maxLines = Math.max(...steps.map((s) => wrap(s.t, Math.floor(stepW / 8.2)).length + (s.d ? wrap(s.d, Math.floor(stepW / 7.0)).length : 0)))
  const boxH = 24 + maxLines * 14
  const baseY = top + 22 + boxH + rise * (n - 1)
  const H = baseY + 52
  return (
    <Figure title={title} {...fig}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={title}>
        {steps.map((s, i) => {
          const x = 20 + i * stepW
          const yTop = baseY - boxH - rise * i
          const share = i / Math.max(1, n - 1)
          const tl = wrap(s.t, Math.floor(stepW / 8.2))
          const dl = s.d ? wrap(s.d, Math.floor(stepW / 7.0)) : []
          return (
            <g key={i}>
              <rect
                x={x + 3}
                y={yTop}
                width={stepW - 6}
                height={baseY - yTop}
                rx={4}
                fill={`color-mix(in srgb, var(--fig-art) ${8 + share * 22}%, var(--surface))`}
                stroke="var(--fig-art)"
                strokeOpacity={0.35 + share * 0.65}
              />
              <Lines x={x + 10} y={yTop + 18} lines={tl} cls="fig-label" lh={14} />
              {dl.length > 0 && <Lines x={x + 10} y={yTop + 18 + tl.length * 14} lines={dl} cls="fig-note fig-note-dark" lh={13} />}
              {s.at && (
                <Lines x={x + stepW / 2} y={baseY + 16} lines={wrap(s.at, Math.floor(stepW / 5.8))} cls="fig-note" anchor="middle" lh={12} />
              )}
            </g>
          )
        })}
        <Arrow x1={24} y1={top + 6} x2={W - 24} y2={top + 6} />
        <text x={W - 24} y={top - 2} textAnchor="end" className="fig-note">
          {axis}
        </text>
      </svg>
    </Figure>
  )
}
