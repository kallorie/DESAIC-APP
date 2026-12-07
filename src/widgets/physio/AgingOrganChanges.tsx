import Figure, { type FigureProps } from '../../components/Figure'
import { AGING_CHANGES } from './models/lebensphasen'

/**
 * Das Altern verändert jedes Organsystem. Die Übersicht ordnet die wichtigsten
 * Veränderungen ihren anästhesiologischen Konsequenzen zu: labiler Kreislauf,
 * Hypoxämieneigung, verzögerte Elimination und erhöhtes Delirrisiko.
 */

const W = 700
const ROW_H = 46
const TOP = 54

export default function AgingOrganChanges(props: FigureProps) {
  return (
    <Figure title="Organveränderungen im Alter" {...props}>
      <svg viewBox={`0 0 ${W} ${TOP + AGING_CHANGES.length * ROW_H + 10}`} className="chart" role="img" aria-label="Organveränderungen im Alter und ihre Konsequenzen">
        <text x={24} y={34} className="fig-value" style={{ fill: 'var(--text)' }}>
          Organ
        </text>
        <text x={150} y={34} className="fig-value" style={{ fill: 'var(--text)' }}>
          Veränderung
        </text>
        <text x={470} y={34} className="fig-value" style={{ fill: 'var(--text)' }}>
          Konsequenz
        </text>
        <line x1={16} y1={44} x2={W - 16} y2={44} stroke="var(--fig-line)" strokeWidth={0.8} />
        {AGING_CHANGES.map((a, i) => {
          const y = TOP + i * ROW_H
          return (
            <g key={a.organ}>
              <text x={24} y={y + 16} className="fig-value" style={{ fill: 'var(--brand)' }}>
                {a.organ}
              </text>
              <text x={150} y={y + 16} className="fig-note" style={{ fontSize: 11 }}>
                {a.veraenderung}
              </text>
              <text x={470} y={y + 16} className="fig-note" style={{ fontSize: 11 }}>
                {a.folge}
              </text>
              <line x1={16} y1={y + 32} x2={W - 16} y2={y + 32} stroke="var(--fig-line)" strokeWidth={0.3} />
            </g>
          )
        })}
      </svg>
    </Figure>
  )
}
