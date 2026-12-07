import Figure, { type FigureProps } from '../../components/Figure'
import { ANTIBIOTIC_CHOICE } from './models/weitere'

/**
 * Die Wahl des prophylaktischen Antibiotikums richtet sich nach den zu
 * erwartenden Erregern des Eingriffs. Cefazolin deckt die typische Hautflora der
 * meisten sauberen Eingriffe ab; bei kolorektalen Eingriffen wird gegen
 * Anaerobier ergänzt, bei Allergie oder MRSA-Risiko auf Clindamycin oder
 * Vancomycin ausgewichen.
 */

const W = 720
const COL = { erreger: 290, wahl: 490 }
const ROW_H = 58
const TOP = 58

export default function AntibioticChoice(props: FigureProps) {
  return (
    <Figure title="Auswahl des Prophylaxe-Antibiotikums" {...props}>
      <svg viewBox={`0 0 ${W} ${TOP + ANTIBIOTIC_CHOICE.length * ROW_H + 10}`} className="chart" role="img" aria-label="Antibiotikaauswahl nach Eingriff und erwarteten Erregern">
        <text x={16} y={34} className="fig-value" style={{ fill: 'var(--text)' }}>
          Eingriff / Situation
        </text>
        <text x={COL.erreger} y={34} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          Erreger
        </text>
        <text x={COL.wahl} y={34} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          Wahl
        </text>
        <line x1={16} y1={44} x2={W - 16} y2={44} stroke="var(--fig-line)" strokeWidth={0.8} />
        {ANTIBIOTIC_CHOICE.map((a, i) => {
          const y = TOP + i * ROW_H
          return (
            <g key={a.eingriff}>
              <text x={16} y={y + 16} className="fig-value" style={{ fill: 'var(--brand)', fontSize: 11 }}>
                {a.eingriff}
              </text>
              <text x={COL.erreger} y={y + 16} className="fig-note" style={{ fontSize: 10.5 }}>
                {a.erreger}
              </text>
              <text x={COL.wahl} y={y + 16} className="fig-value" style={{ fill: 'var(--text)', fontSize: 10.5 }}>
                {a.wahl}
              </text>
              <line x1={16} y1={y + 44} x2={W - 16} y2={y + 44} stroke="var(--fig-line)" strokeWidth={0.3} />
            </g>
          )
        })}
      </svg>
    </Figure>
  )
}
