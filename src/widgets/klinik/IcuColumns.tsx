import Figure, { type FigureProps } from '../../components/Figure'
import { Lines } from './intensiv/draw'
import { TONE, type Tone, wrap } from './intensiv/text'

interface Column {
  head: string
  tone?: Tone
  items: string[]
}

/** Gegenüberstellung in Spalten, z. B. Typ-I- gegen Typ-II-Versagen. */
export default function IcuColumns({ title, cols, footer, ...fig }: FigureProps & { title: string; cols: Column[]; footer?: string }) {
  const W = 560
  const n = cols.length
  const gap = 12
  const cw = (W - 20 - gap * (n - 1)) / n
  const chars = Math.floor(cw / 6.3) - 2
  const laid = cols.map((c) => ({
    ...c,
    hl: wrap(c.head, Math.floor(cw / 7.4)),
    il: c.items.map((it) => wrap(it, chars)),
  }))
  const headH = Math.max(...laid.map((c) => c.hl.length)) * 16 + 14
  const bodyH = Math.max(...laid.map((c) => c.il.reduce((a, l) => a + l.length * 14 + 6, 0))) + 12
  const fl = footer ? wrap(footer, 88) : []
  const H = 10 + headH + bodyH + (fl.length ? fl.length * 14 + 14 : 0) + 8
  return (
    <Figure title={title} {...fig}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={title}>
        {laid.map((c, i) => {
          const x = 10 + i * (cw + gap)
          const tone = TONE[c.tone ?? 'neutral']
          const offs = c.il.reduce<number[]>((acc, _l, j) => [...acc, j === 0 ? 10 + headH + 18 : acc[j - 1] + c.il[j - 1].length * 14 + 6], [])
          return (
            <g key={i}>
              <rect x={x} y={10} width={cw} height={headH + bodyH} rx={6} fill="var(--surface)" stroke={tone.stroke} strokeWidth={1.2} />
              <rect x={x} y={10} width={cw} height={headH} rx={6} fill={tone.fill} stroke={tone.stroke} strokeWidth={1.2} />
              <Lines x={x + cw / 2} y={10 + 20} lines={c.hl} cls="fig-label" anchor="middle" lh={16} />
              {c.il.map((lines, j) => (
                <g key={j}>
                  <circle cx={x + 10} cy={offs[j] - 4} r={2.4} fill={tone.stroke} />
                  <Lines x={x + 18} y={offs[j]} lines={lines} cls="fig-note fig-note-dark" lh={14} />
                </g>
              ))}
            </g>
          )
        })}
        {fl.length > 0 && <Lines x={W / 2} y={10 + headH + bodyH + 22} lines={fl} cls="fig-note" anchor="middle" lh={14} />}
      </svg>
    </Figure>
  )
}
