import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Zeitfenster der wichtigsten unerwünschten Transfusionsreaktionen auf einer
 * logarithmischen Zeitachse ab Transfusionsbeginn.
 */

const W = 680
const H = 384
const L = 210
const R = 660
const TOP = 36
const ROW = 30

const MIN = 1
const MAX = 60 * 24 * 42

type Kind = 'haem' | 'pulm' | 'other'
const REACTIONS: { name: string; from: number; to: number; kind: Kind; note: string }[] = [
  { name: 'akut hämolytisch', from: 1, to: 60, kind: 'haem', note: 'AB0-Verwechslung' },
  { name: 'anaphylaktisch', from: 1, to: 30, kind: 'other', note: 'IgA-Mangel, Anti-IgA' },
  { name: 'bakteriell (v. a. TK)', from: 5, to: 360, kind: 'other', note: 'Fieber, Schock' },
  { name: 'febril nicht hämolytisch', from: 30, to: 240, kind: 'other', note: 'Zytokine, Leukozyten-AK' },
  { name: 'TRALI', from: 30, to: 360, kind: 'pulm', note: '≤ 6 h, Spender-AK' },
  { name: 'TACO', from: 30, to: 720, kind: 'pulm', note: '≤ 12 h, Volumen' },
  { name: 'verzögert hämolytisch', from: 60 * 24 * 3, to: 60 * 24 * 14, kind: 'haem', note: '3–14 d, Boosterung' },
  { name: 'Posttransfusionspurpura', from: 60 * 24 * 5, to: 60 * 24 * 12, kind: 'other', note: 'Anti-HPA-1a' },
  { name: 'TA-GvHD', from: 60 * 24 * 4, to: 60 * 24 * 30, kind: 'other', note: 'Bestrahlung schützt' },
]

const COLOR: Record<Kind, string> = { haem: 'var(--fig-art)', pulm: 'var(--fig-ven)', other: 'var(--fig-cond)' }

const x = (min: number) => L + ((Math.log10(min) - Math.log10(MIN)) / (Math.log10(MAX) - Math.log10(MIN))) * (R - L)

export default function FlTransfusionReactions(props: FigureProps) {
  const bottom = TOP + REACTIONS.length * ROW
  const ticks: [number, string][] = [
    [1, '1 min'],
    [10, '10 min'],
    [60, '1 h'],
    [360, '6 h'],
    [1440, '1 d'],
    [10080, '1 Wo'],
    [MAX, '6 Wo'],
  ]
  return (
    <Figure title="Zeitliches Auftreten von Transfusionsreaktionen" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Zeitfenster der Transfusionsreaktionen von Minuten bis Wochen">
        {ticks.map(([t, label]) => (
          <g key={t}>
            <line x1={x(t)} x2={x(t)} y1={TOP - 6} y2={bottom} className="grid" />
            <text x={x(t)} y={bottom + 18} textAnchor="middle" className="tick">
              {label}
            </text>
          </g>
        ))}
        <text x={(L + R) / 2} y={bottom + 38} textAnchor="middle" className="axis-label">
          Zeit nach Transfusionsbeginn (logarithmisch)
        </text>
        {REACTIONS.map((r, i) => {
          const yy = TOP + i * ROW
          const x1 = x(r.from)
          const x2 = x(r.to)
          const noteRight = x2 + 6 + r.note.length * 5.4 < W
          return (
            <g key={r.name}>
              <text x={L - 10} y={yy + 15} textAnchor="end" className="fig-label">
                {r.name}
              </text>
              <rect x={x1} y={yy + 4} width={Math.max(4, x2 - x1)} height={16} rx={3} fill={COLOR[r.kind]} opacity={0.8} />
              <text x={noteRight ? x2 + 6 : x1 - 6} y={yy + 16} textAnchor={noteRight ? 'start' : 'end'} className="fig-note">
                {r.note}
              </text>
            </g>
          )
        })}
        {(
          [
            ['haem', 'hämolytisch'],
            ['pulm', 'pulmonal'],
            ['other', 'andere'],
          ] as [Kind, string][]
        ).map(([k, label], i) => (
          <g key={k} transform={`translate(${L + i * 120} ${H - 10})`}>
            <rect x={0} y={-9} width={12} height={10} fill={COLOR[k]} opacity={0.8} />
            <text x={18} y={0} className="fig-note">
              {label}
            </text>
          </g>
        ))}
      </svg>
    </Figure>
  )
}
