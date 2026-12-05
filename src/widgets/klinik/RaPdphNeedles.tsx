import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Häufigkeit des postpunktionellen Kopfschmerzes nach Kanülentyp und
 * -durchmesser (gerundete Spannweiten aus der Literatur) und Form der
 * Kanülenspitzen.
 */

const W = 680
const H = 330

const DATA: { label: string; lo: number; hi: number; kind: 'cut' | 'pencil' | 'tuohy' }[] = [
  { label: 'Tuohy 16–18 G (akzidentell)', lo: 50, hi: 80, kind: 'tuohy' },
  { label: 'Quincke 22 G', lo: 10, hi: 25, kind: 'cut' },
  { label: 'Quincke 25 G', lo: 3, hi: 10, kind: 'cut' },
  { label: 'Pencil-Point 25 G', lo: 1, hi: 3, kind: 'pencil' },
  { label: 'Pencil-Point 27 G', lo: 0.5, hi: 1.5, kind: 'pencil' },
]

const L = 200
const R = 470
const TOP = 40
const ROW = 40
const x = (p: number) => L + (p / 80) * (R - L)

export default function RaPdphNeedles(props: FigureProps) {
  return (
    <Figure title="Kanüle und postpunktioneller Kopfschmerz" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Inzidenz postpunktioneller Kopfschmerzen nach Kanülentyp">
        {[0, 20, 40, 60, 80].map((p) => (
          <g key={p}>
            <line x1={x(p)} x2={x(p)} y1={TOP - 6} y2={TOP + ROW * DATA.length} className="grid" />
            <text x={x(p)} y={TOP + ROW * DATA.length + 16} textAnchor="middle" className="tick">
              {p}
            </text>
          </g>
        ))}
        <text x={(L + R) / 2} y={TOP + ROW * DATA.length + 34} textAnchor="middle" className="axis-label">
          Inzidenz [%]
        </text>
        {DATA.map((d, i) => {
          const yy = TOP + i * ROW
          const color = d.kind === 'pencil' ? 'var(--fig-ven)' : 'var(--fig-art)'
          return (
            <g key={d.label}>
              <text x={L - 10} y={yy + 18} textAnchor="end" className="fig-label">
                {d.label}
              </text>
              <rect x={x(d.lo)} y={yy + 8} width={Math.max(3, x(d.hi) - x(d.lo))} height={14} fill={color} opacity="0.8" />
              <text x={x(d.hi) + 6} y={yy + 19} className="fig-value">
                {d.lo.toLocaleString('de-DE')}–{d.hi.toLocaleString('de-DE')} %
              </text>
            </g>
          )
        })}

        {/* Kanülenspitzen */}
        <g transform="translate(540 50)">
          <text x={50} y={-12} textAnchor="middle" className="fig-label">
            schneidend (Quincke)
          </text>
          <path d="M30 0 L30 80 L70 110 L70 0" fill="var(--fig-fill)" stroke="var(--fig-art)" strokeWidth="2" />
          <line x1={30} y1={80} x2={70} y2={110} stroke="var(--fig-art)" strokeWidth="2.5" />
        </g>
        <g transform="translate(540 190)">
          <text x={50} y={-12} textAnchor="middle" className="fig-label">
            atraumatisch
          </text>
          <text x={50} y={2} textAnchor="middle" className="fig-note">
            (Sprotte, Whitacre)
          </text>
          <path d="M30 12 L30 82 Q50 118 70 82 L70 12" fill="var(--fig-fill)" stroke="var(--fig-ven)" strokeWidth="2" />
          <rect x={64} y={66} width={6} height={14} fill="var(--surface)" stroke="var(--fig-ven)" strokeWidth="1.5" />
          <text x={78} y={78} className="fig-note">
            seitliche Öffnung
          </text>
        </g>
        <text x={16} y={H - 6} className="fig-note">
          Gerundete Spannweiten aus Übersichtsarbeiten; die Häufigkeit sinkt mit kleinerem Durchmesser und nicht schneidender Spitze.
        </text>
      </svg>
    </Figure>
  )
}
