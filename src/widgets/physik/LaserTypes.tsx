import Figure, { type FigureProps } from '../../components/Figure'
import { LASERS } from './models/elektro'

/**
 * Medizinische Laser unterscheiden sich in der Wellenlänge und damit im
 * absorbierenden Gewebebestandteil und in der Eindringtiefe. Für die
 * Anästhesie relevant sind Augenschutz und die Gefahr des Atemwegsbrands.
 */

const W = 720
const COL = { wl: 170, tiefe: 300 }
const ROW_H = 48
const TOP = 58

export default function LaserTypes(props: FigureProps) {
  const notesY = TOP + LASERS.length * ROW_H + 14
  return (
    <Figure title="Medizinische Laser" {...props}>
      <svg
        viewBox={`0 0 ${W} ${notesY + 56}`}
        className="chart"
        role="img"
        aria-label="Lasertypen mit Wellenlänge, Eindringtiefe und Einsatz"
      >
        <text x={16} y={34} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          Laser
        </text>
        <text x={COL.wl} y={34} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          Wellenlänge
        </text>
        <text x={COL.tiefe} y={34} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          Eindringtiefe
        </text>
        <line x1={16} y1={44} x2={W - 16} y2={44} stroke="var(--fig-line)" strokeWidth={0.8} />
        {LASERS.map((l, i) => {
          const y = TOP + i * ROW_H
          return (
            <g key={l.name}>
              <text x={16} y={y + 14} className="fig-value" style={{ fill: 'var(--brand)', fontSize: 11.5 }}>
                {l.name}
              </text>
              <text x={COL.wl} y={y + 14} className="fig-value" style={{ fill: 'var(--text)', fontSize: 11 }}>
                {l.wellenlaenge}
              </text>
              <text x={COL.tiefe} y={y + 14} className="fig-note" style={{ fontSize: 10.5 }}>
                {l.eindringtiefe}
              </text>
              <text x={COL.tiefe} y={y + 30} className="fig-note" style={{ fontSize: 10, fontStyle: 'italic' }}>
                {l.einsatz}
              </text>
              <line x1={16} y1={y + 40} x2={W - 16} y2={y + 40} stroke="var(--fig-line)" strokeWidth={0.3} />
            </g>
          )
        })}
        <text x={16} y={notesY + 10} className="fig-value" style={{ fill: 'var(--bad)', fontSize: 11 }}>
          Atemwegsbrand
        </text>
        <text x={140} y={notesY + 10} className="fig-note" style={{ fontSize: 10.5 }}>
          Lasertubus, Cuff mit gefärbter Kochsalzlösung, FiO₂ so niedrig wie möglich, kein Lachgas
        </text>
        <text x={16} y={notesY + 34} className="fig-value" style={{ fill: 'var(--violet)', fontSize: 11 }}>
          Augenschutz
        </text>
        <text x={140} y={notesY + 34} className="fig-note" style={{ fontSize: 10.5 }}>
          wellenlängenspezifische Schutzbrillen für Personal und Patient
        </text>
      </svg>
    </Figure>
  )
}
