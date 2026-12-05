import Figure, { type FigureProps } from '../../components/Figure'
import { Lines } from './intensiv/draw'
import { TONE, type Tone, wrap } from './intensiv/text'

interface ScaleBand {
  from: number
  to: number
  label: string
  tone?: Tone
}

/** Waagerechte Skala mit farbigen Kategorien, z. B. Horovitz-Quotient oder Schockindex. */
export default function IcuScale({
  title,
  min,
  max,
  bands,
  ticks,
  unit,
  marks = [],
  ...fig
}: FigureProps & { title: string; min: number; max: number; bands: ScaleBand[]; ticks: number[]; unit: string; marks?: { at: number; label: string }[] }) {
  const W = 560
  const L = 24
  const R = 24
  const x = (v: number) => L + ((v - min) / (max - min)) * (W - L - R)
  const y0 = 46
  const bh = 46
  const H = y0 + bh + 60
  return (
    <Figure title={title} {...fig}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={title}>
        {bands.map((b, i) => {
          const tone = TONE[b.tone ?? 'neutral']
          const w = x(b.to) - x(b.from)
          return (
            <g key={i}>
              <rect x={x(b.from)} y={y0} width={w} height={bh} fill={tone.fill} stroke={tone.stroke} strokeWidth={1.2} />
              <Lines x={x(b.from) + w / 2} y={y0 + bh / 2 - (wrap(b.label, Math.max(6, Math.floor(w / 6.6))).length - 1) * 7 + 4} lines={wrap(b.label, Math.max(6, Math.floor(w / 6.6)))} cls="fig-label" anchor="middle" lh={14} />
            </g>
          )
        })}
        {ticks.map((t) => (
          <g key={t}>
            <line x1={x(t)} x2={x(t)} y1={y0 + bh} y2={y0 + bh + 6} className="fig-line" />
            <text x={x(t)} y={y0 + bh + 20} textAnchor="middle" className="tick">
              {t.toLocaleString('de-DE')}
            </text>
          </g>
        ))}
        <text x={W / 2} y={y0 + bh + 42} textAnchor="middle" className="axis-label">
          {unit}
        </text>
        {marks.map((m, i) => (
          <g key={i}>
            <line x1={x(m.at)} x2={x(m.at)} y1={y0 - 14} y2={y0 + bh} className="fig-dash" />
            <text x={x(m.at)} y={y0 - 20} textAnchor="middle" className="fig-note">
              {m.label}
            </text>
          </g>
        ))}
      </svg>
    </Figure>
  )
}
