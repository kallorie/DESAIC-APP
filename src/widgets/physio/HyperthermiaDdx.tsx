import Figure, { type FigureProps } from '../../components/Figure'
import { HYPERTHERMIA_DDX } from './models/thermoreg'

/**
 * Fieber und Hyperthermie sind zu trennen: beim Fieber ist der hypothalamische
 * Sollwert angehoben, bei der Hyperthermie überschreitet die Wärmelast die
 * Abgabe bei normalem Sollwert. Die drei medikamentös oder genetisch bedingten
 * Hyperthermien lassen sich an Auslöser, Tempo und Leitbefund unterscheiden.
 */

const W = 700
const ROW_H = 54
const TOP = 60

export default function HyperthermiaDdx(props: FigureProps) {
  return (
    <Figure title="Fieber und die Hyperthermie-Syndrome im Vergleich" {...props}>
      <svg viewBox={`0 0 ${W} ${TOP + HYPERTHERMIA_DDX.length * ROW_H + 24}`} className="chart" role="img" aria-label="Differenzialdiagnose der Hyperthermie">
        <text x={24} y={30} className="fig-value" style={{ fill: 'var(--text)' }}>
          Bild
        </text>
        <text x={240} y={30} className="fig-value" style={{ fill: 'var(--text)' }}>
          Mechanismus
        </text>
        <text x={470} y={30} className="fig-value" style={{ fill: 'var(--text)' }}>
          Schlüssel
        </text>
        <line x1={16} y1={42} x2={W - 16} y2={42} stroke="var(--fig-line)" strokeWidth={0.8} />
        {HYPERTHERMIA_DDX.map((d, i) => {
          const y = TOP + i * ROW_H
          const mh = d.bild === 'Maligne Hyperthermie'
          return (
            <g key={d.bild}>
              <rect x={16} y={y - 18} width={W - 32} height={ROW_H - 10} rx={5} fill={mh ? 'var(--bad)' : 'transparent'} opacity={mh ? 0.1 : 1} stroke="var(--fig-line)" strokeWidth={0.4} />
              <text x={24} y={y + 2} className="fig-value" style={{ fill: mh ? 'var(--bad)' : 'var(--text)' }}>
                {d.bild}
              </text>
              <text x={240} y={y + 2} className="fig-note">
                {d.mechanismus}
              </text>
              <text x={470} y={y + 2} className="fig-note">
                {d.schluessel}
              </text>
            </g>
          )
        })}
      </svg>
    </Figure>
  )
}
