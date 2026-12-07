import Figure, { type FigureProps } from '../../components/Figure'
import { ANTIBIOTIC_REDOSING } from './models/weitere'

/**
 * Bei langen Eingriffen wird das prophylaktische Antibiotikum nachdosiert, um den
 * Gewebespiegel über der minimalen Hemmkonzentration zu halten. Als Faustregel
 * gilt ein Intervall von etwa zwei Halbwertszeiten; zusätzlich wird bei großem
 * Blutverlust nachgegeben.
 */

const W = 720
const COL = { intervall: 280, hwz: 560 }
const ROW_H = 46
const TOP = 60

export default function AntibioticRedosing(props: FigureProps) {
  return (
    <Figure title="Nachdosierung der Antibiotikaprophylaxe" {...props}>
      <svg viewBox={`0 0 ${W} ${TOP + ANTIBIOTIC_REDOSING.length * ROW_H + 10}`} className="chart" role="img" aria-label="Nachdosierungsintervalle der Prophylaxe-Antibiotika">
        <text x={16} y={34} className="fig-value" style={{ fill: 'var(--text)' }}>
          Antibiotikum
        </text>
        <text x={COL.intervall} y={34} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          Nachdosierung
        </text>
        <text x={COL.hwz} y={34} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          Halbwertszeit
        </text>
        <line x1={16} y1={46} x2={W - 16} y2={46} stroke="var(--fig-line)" strokeWidth={0.8} />
        {ANTIBIOTIC_REDOSING.map((a, i) => {
          const y = TOP + i * ROW_H
          const none = a.intervall.startsWith('keine')
          return (
            <g key={a.antibiotikum}>
              <text x={16} y={y + 16} className="fig-value" style={{ fill: 'var(--brand)', fontSize: 12 }}>
                {a.antibiotikum}
              </text>
              <text x={COL.intervall} y={y + 16} className="fig-value" style={{ fill: none ? 'var(--muted)' : 'var(--text)', fontSize: 11 }}>
                {a.intervall}
              </text>
              <text x={COL.hwz} y={y + 16} className="fig-note" style={{ fontSize: 11 }}>
                {a.halbwertszeit}
              </text>
              <line x1={16} y1={y + 30} x2={W - 16} y2={y + 30} stroke="var(--fig-line)" strokeWidth={0.3} />
            </g>
          )
        })}
      </svg>
    </Figure>
  )
}
