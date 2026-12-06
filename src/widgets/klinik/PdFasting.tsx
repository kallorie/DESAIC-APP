import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Präoperative Nüchternzeiten bei Kindern als Zeitstrahl: Bis zu welchem
 * Zeitpunkt vor Narkoseeinleitung was erlaubt ist (ESAIC 2022, DGAI).
 */

const ITEMS = [
  { label: 'Klare Flüssigkeit', h: 1, note: 'Wasser, Tee, klarer Saft; ermutigen' },
  { label: 'Muttermilch', h: 3, note: 'ESAIC 2022; in DE teils noch 4 h' },
  { label: 'Formula, Kuhmilch', h: 4, note: 'Flaschennahrung' },
  { label: 'Leichte Mahlzeit', h: 6, note: 'fettreiche Mahlzeiten länger' },
]

const W = 680
const H = 232
const L = 170
const R = 650
const TOP = 28
const x = (h: number) => R - (h / 7) * (R - L)

export default function PdFasting(props: FigureProps) {
  return (
    <Figure title="Nüchternheit vor elektiven Eingriffen bei Kindern" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Zeitstrahl der Nüchternzeiten für Kinder">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((h) => (
          <g key={h}>
            <line x1={x(h)} x2={x(h)} y1={TOP - 10} y2={H - 30} className="grid" />
            <text x={x(h)} y={H - 12} textAnchor="middle" className="tick">
              {h === 0 ? 'Einleitung' : `−${h} h`}
            </text>
          </g>
        ))}
        <line x1={x(0)} x2={x(0)} y1={TOP - 16} y2={H - 30} stroke="var(--fig-art)" strokeWidth="2" />
        {ITEMS.map((it, i) => {
          const y = TOP + i * 42
          return (
            <g key={it.label}>
              <text x={8} y={y + 14} className="fig-label">
                {it.label}
              </text>
              {/* erlaubt bis −h */}
              <rect x={L} y={y} width={x(it.h) - L} height={20} fill="var(--fig-ven)" opacity={0.55} rx={3} />
              {/* Karenz */}
              <rect x={x(it.h)} y={y} width={x(0) - x(it.h)} height={20} fill="var(--fig-fill)" stroke="var(--fig-line)" strokeDasharray="4 3" rx={3} />
              <text x={x(it.h) + 6} y={y + 14} className="fig-value">
                {it.h} h
              </text>
              <text x={L + 4} y={y + 33} className="fig-note">
                {it.note}
              </text>
            </g>
          )
        })}
      </svg>
    </Figure>
  )
}
