import Figure, { type FigureProps } from '../../components/Figure'
import { Arrow, Lines } from './intensiv/draw'
import { TONE, type Tone, wrap } from './intensiv/text'

interface FlowStep {
  /** Titel des Kastens. */
  t: string
  /** Erläuterung, optional mehrzeilig. */
  d?: string
  tone?: Tone
  /** Seitenast rechts, z. B. „nein → …“. */
  side?: string
  sideTone?: Tone
  /** Beschriftung am Pfeil zum nächsten Schritt. */
  edge?: string
}

/** Senkrechtes Ablaufschema mit optionalen Seitenästen. */
export default function IcuFlow({ title, steps, ...fig }: FigureProps & { title: string; steps: FlowStep[] }) {
  const W = 560
  const hasSide = steps.some((s) => s.side)
  const mainW = hasSide ? 330 : 460
  const mainX = hasSide ? 16 : (W - mainW) / 2
  const sideX = mainX + mainW + 34
  const sideW = W - sideX - 10
  const gap = 26
  const laid0 = steps.map((s) => {
    const dl = s.d ? wrap(s.d, Math.floor(mainW / 6.4)) : []
    const tl = wrap(s.t, Math.floor(mainW / 7.2))
    const sl = s.side ? wrap(s.side, Math.floor(sideW / 6.3)) : []
    const h = Math.max(14 + tl.length * 16 + dl.length * 14 + 6, s.side ? 16 + sl.length * 14 : 0)
    return { ...s, h, tl, dl, sl }
  })
  const tops = laid0.reduce<number[]>((acc, _b, i) => [...acc, i === 0 ? 12 : acc[i - 1] + laid0[i - 1].h + gap], [])
  const laid = laid0.map((b, i) => ({ ...b, y: tops[i] }))
  const H = (laid.length ? laid[laid.length - 1].y + laid[laid.length - 1].h : 0) + 12
  return (
    <Figure title={title} {...fig}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={title}>
        {laid.map((b, i) => {
          const tone = TONE[b.tone ?? 'neutral']
          const next = laid[i + 1]
          return (
            <g key={i}>
              <rect x={mainX} y={b.y} width={mainW} height={b.h} rx={6} fill={tone.fill} stroke={tone.stroke} strokeWidth={1.3} />
              <Lines x={mainX + 12} y={b.y + 20} lines={b.tl} cls="fig-label" lh={16} />
              {b.dl.length > 0 && <Lines x={mainX + 12} y={b.y + 20 + b.tl.length * 16} lines={b.dl} cls="fig-note fig-note-dark" lh={14} />}
              {next && <Arrow x1={mainX + mainW / 2} y1={b.y + b.h} x2={mainX + mainW / 2} y2={next.y - 1} />}
              {next && b.edge && (
                <text x={mainX + mainW / 2 + 8} y={b.y + b.h + gap / 2 + 4} className="fig-note">
                  {b.edge}
                </text>
              )}
              {b.side && (
                <g>
                  <Arrow x1={mainX + mainW} y1={b.y + b.h / 2} x2={sideX - 1} y2={b.y + b.h / 2} dashed />
                  <rect
                    x={sideX}
                    y={b.y + b.h / 2 - (10 + b.sl.length * 14) / 2}
                    width={sideW}
                    height={10 + b.sl.length * 14}
                    rx={5}
                    fill={TONE[b.sideTone ?? 'neutral'].fill}
                    stroke={TONE[b.sideTone ?? 'neutral'].stroke}
                  />
                  <Lines x={sideX + 8} y={b.y + b.h / 2 - (b.sl.length * 14) / 2 + 11} lines={b.sl} cls="fig-note fig-note-dark" lh={14} />
                </g>
              )}
            </g>
          )
        })}
      </svg>
    </Figure>
  )
}
