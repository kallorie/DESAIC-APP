import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Segmentleiter: Landmarken der Dermatome und die für typische Eingriffe
 * erforderliche obere Blockadegrenze.
 */

const W = 680
const H = 430
const TOP = 30
const ROW = 14.4
/** Segmente von C4 (−4) bis S5 (22). */
const SEGS = Array.from({ length: 27 }, (_, i) => i - 4)

const name = (i: number) => (i <= 0 ? `C${8 + i}` : i <= 12 ? `Th${i}` : i <= 17 ? `L${i - 12}` : `S${i - 17}`)
const y = (i: number) => TOP + (i + 4) * ROW

const LANDMARKS: [number, string][] = [
  [-4, 'Zwerchfell (C3–C5)'],
  [0, 'Kleinfinger'],
  [4, 'Mamillen'],
  [6, 'Processus xiphoideus'],
  [10, 'Nabel'],
  [13, 'Leiste'],
  [16, 'Knie medial'],
  [17, 'Großzehe'],
  [18, 'lateraler Fußrand, Ferse'],
  [20, 'perianal, Damm'],
]

const OPS: [number, string][] = [
  [4, 'Sectio caesarea'],
  [6, 'Oberbauch (nur kombiniert)'],
  [10, 'TUR-P, Hüfte, Hernie'],
  [12, 'Knie, Unterschenkel'],
  [18, 'Fuß'],
  [19, 'perianal (Sattelblock)'],
]

export default function RaDermatomes(props: FigureProps) {
  const ladderX = 250
  return (
    <Figure title="Dermatome und erforderliche Blockadehöhe" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Segmentleiter von C4 bis S5 mit Landmarken und erforderlicher Blockadehöhe für typische Eingriffe">
        <text x={ladderX - 14} y={16} textAnchor="end" className="fig-label">
          Landmarke
        </text>
        <text x={ladderX + 4} y={16} textAnchor="middle" className="fig-label">
          Segment
        </text>
        <text x={ladderX + 60} y={16} className="fig-label">
          erforderliche obere Grenze der sensiblen Blockade
        </text>
        {/* Sympathikusbereiche */}
        <rect x={ladderX - 10} y={y(1) - ROW / 2} width={28} height={ROW * 4} fill="var(--fig-art)" opacity="0.15" />
        <rect x={ladderX - 10} y={y(1) - ROW / 2} width={28} height={ROW * 16} fill="none" stroke="var(--fig-art)" strokeDasharray="3 3" />
        {SEGS.map((s) => (
          <g key={s}>
            <line x1={ladderX - 10} x2={ladderX + 18} y1={y(s) + ROW / 2} y2={y(s) + ROW / 2} stroke="var(--border)" />
            <text x={ladderX + 4} y={y(s) + 4} textAnchor="middle" className="tick" style={{ fontSize: 10.5 }}>
              {name(s)}
            </text>
          </g>
        ))}
        {LANDMARKS.map(([s, t]) => (
          <g key={t}>
            <line x1={ladderX - 92} x2={ladderX - 12} y1={y(s)} y2={y(s)} className="fig-dash" />
            <text x={ladderX - 96} y={y(s) + 4} textAnchor="end" className="fig-note" style={{ fontSize: 11 }}>
              {t}
            </text>
          </g>
        ))}
        {OPS.map(([s, t], i) => {
          const x = ladderX + 40 + i * 40
          return (
            <g key={t}>
              <rect x={x} y={y(s) - ROW / 2} width={22} height={y(22) + ROW / 2 - (y(s) - ROW / 2)} fill="var(--fig-ven)" opacity="0.28" />
              <line x1={x - 2} x2={x + 24} y1={y(s) - ROW / 2} y2={y(s) - ROW / 2} stroke="var(--fig-ven)" strokeWidth="2.4" />
              <text x={x + 28} y={y(s) + 4} className="fig-note" style={{ fontSize: 11 }}>
                {t}
              </text>
            </g>
          )
        })}
        <text x={16} y={H - 18} className="fig-note">
          Rot: präganglionäre Sympathikusfasern Th1–L2, kräftig hinterlegt die Nn. accelerantes Th1–Th4.
        </text>
        <text x={16} y={H - 5} className="fig-note">
          Viszerale Afferenzen (Peritoneum, Uterus) reichen höher als das Hautareal: Daher Th4 für die Sectio.
        </text>
      </svg>
    </Figure>
  )
}
