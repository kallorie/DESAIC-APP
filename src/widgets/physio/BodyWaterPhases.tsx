import Figure, { type FigureProps } from '../../components/Figure'
import { BODY_WATER } from './models/lebensphasen'

/**
 * Der Anteil des Körperwassers am Gewicht fällt von etwa 75 % beim Neugeborenen
 * auf 60 % beim Erwachsenen und darunter im Alter. Das erklärt den höheren
 * Flüssigkeitsbedarf des Kindes und das größere Verteilungsvolumen hydrophiler
 * Substanzen.
 */

const W = 700
const BAR_X = 180
const BAR_W = 380
const ROW_H = 44
const TOP = 56

export default function BodyWaterPhases(props: FigureProps) {
  return (
    <Figure title="Körperwasser über die Lebensphasen" {...props}>
      <svg viewBox={`0 0 ${W} ${TOP + BODY_WATER.length * ROW_H + 30}`} className="chart" role="img" aria-label="Anteil des Körperwassers nach Lebensphase">
        <text x={16} y={30} className="fig-label">
          Anteil des Körperwassers am Körpergewicht
        </text>
        {BODY_WATER.map((b, i) => {
          const y = TOP + i * ROW_H
          const w = (b.anteil / 100) * BAR_W
          const high = b.anteil >= 70
          return (
            <g key={b.gruppe}>
              <text x={16} y={y + 20} className="fig-value" style={{ fill: 'var(--text)' }}>
                {b.gruppe}
              </text>
              <rect x={BAR_X} y={y + 6} width={BAR_W} height={22} rx={4} fill="var(--surface)" stroke="var(--fig-line)" strokeWidth={0.5} />
              <rect x={BAR_X} y={y + 6} width={w} height={22} rx={4} fill={high ? 'var(--fig-ven)' : 'var(--brand)'} opacity={0.8} />
              <text x={BAR_X + w + 8} y={y + 22} className="fig-value" style={{ fill: high ? 'var(--fig-ven)' : 'var(--brand)' }}>
                {b.anteil} %
              </text>
            </g>
          )
        })}
        <text x={16} y={TOP + BODY_WATER.length * ROW_H + 18} className="fig-note">
          Das hohe Körperwasser des Kindes vergrößert das Verteilungsvolumen hydrophiler Medikamente; im Alter sinkt es.
        </text>
      </svg>
    </Figure>
  )
}
