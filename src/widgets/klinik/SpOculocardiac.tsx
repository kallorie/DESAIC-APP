import Figure, { type FigureProps } from '../../components/Figure'

/** Reflexbogen des okulokardialen Reflexes: trigeminaler Afferenzschenkel, vagaler Efferenzschenkel. */

const W = 700
const H = 280

const NODES: { x: number; y: number; t: string[]; kind: 'aff' | 'center' | 'eff' }[] = [
  { x: 70, y: 80, t: ['Zug an äußeren', 'Augenmuskeln, Druck'], kind: 'aff' },
  { x: 220, y: 80, t: ['Nn. ciliares,', 'Ganglion ciliare'], kind: 'aff' },
  { x: 370, y: 80, t: ['N. ophthalmicus (V1),', 'Ganglion trigeminale'], kind: 'aff' },
  { x: 540, y: 80, t: ['sensibler', 'Trigeminuskern'], kind: 'center' },
  { x: 540, y: 210, t: ['Nucleus dorsalis', 'n. vagi'], kind: 'center' },
  { x: 370, y: 210, t: ['N. vagus'], kind: 'eff' },
  { x: 200, y: 210, t: ['Sinusknoten,', 'AV-Knoten'], kind: 'eff' },
]

const color = (k: string) => (k === 'aff' ? 'var(--fig-cond)' : k === 'eff' ? 'var(--fig-ven)' : 'var(--fig-line)')

export default function SpOculocardiac(props: FigureProps) {
  return (
    <Figure title="Okulokardialer Reflex" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Reflexbogen vom Auge über den N. trigeminus zum Hirnstamm und über den N. vagus zum Herzen">
        <defs>
          <marker id="sp-ocr-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="var(--fig-line)" />
          </marker>
        </defs>
        {NODES.slice(0, -1).map((n, i) => {
          const m = NODES[i + 1]
          const dx = m.x - n.x
          const dy = m.y - n.y
          const len = Math.hypot(dx, dy)
          const ox = (dx / len) * 66
          const oy = (dy / len) * 28
          return <line key={i} x1={n.x + ox} y1={n.y + oy} x2={m.x - ox} y2={m.y - oy} stroke="var(--fig-line)" strokeWidth={1.6} markerEnd="url(#sp-ocr-arrow)" />
        })}
        {NODES.map((n) => (
          <g key={n.t[0]}>
            <rect x={n.x - 64} y={n.y - 24} width={128} height={48} rx={8} fill="var(--fig-fill)" stroke={color(n.kind)} strokeWidth={2} />
            {n.t.map((l, j) => (
              <text key={l} x={n.x} y={n.y - (n.t.length - 1) * 7 + j * 15 + 4} textAnchor="middle" className="fig-note" style={{ fill: 'var(--text)' }}>
                {l}
              </text>
            ))}
          </g>
        ))}
        <text x={20} y={30} className="fig-label" style={{ fill: 'var(--fig-cond)' }}>
          Afferenz: N. trigeminus
        </text>
        <text x={20} y={262} className="fig-label" style={{ fill: 'var(--fig-ven)' }}>
          Efferenz: N. vagus → Bradykardie, AV-Blockierung, Asystolie
        </text>
        <text x={620} y={150} textAnchor="middle" className="fig-note">
          Hirnstamm
        </text>
      </svg>
    </Figure>
  )
}
