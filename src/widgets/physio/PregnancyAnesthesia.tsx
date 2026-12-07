import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Die Anpassungen der Schwangerschaft haben unmittelbare Konsequenzen für die
 * Anästhesie: ein erhöhtes Aspirationsrisiko, ein verringerter Anästhetikabedarf,
 * die rasche Entsättigung und die Rücksicht auf die uteroplazentare Durchblutung
 * und den Plazentatransfer.
 */

const W = 700
const ROW_H = 50
const TOP = 54

const ITEMS = [
  { punkt: 'Aspirationsrisiko ↑', grund: 'Magenentleerung verzögert, Sphinktertonus gesenkt; Rapid Sequence Induction' },
  { punkt: 'Anästhetikabedarf ↓', grund: 'MAC um 30 bis 40 % gesenkt, Lokalanästhetikabedarf geringer' },
  { punkt: 'rasche Entsättigung', grund: 'kleine FRC, hoher Verbrauch; sorgfältige Präoxygenierung' },
  { punkt: 'uteroplazentare Perfusion', grund: 'druckpassiv, nicht autoreguliert; Hypotonie und Hypokapnie meiden' },
  { punkt: 'Plazentatransfer', grund: 'lipophile Substanzen passieren; Muskelrelaxanzien kaum' },
]

export default function PregnancyAnesthesia(props: FigureProps) {
  return (
    <Figure title="Konsequenzen für die Anästhesie in der Schwangerschaft" {...props}>
      <svg viewBox={`0 0 ${W} ${TOP + ITEMS.length * ROW_H + 10}`} className="chart" role="img" aria-label="Anästhesiologische Konsequenzen der Schwangerschaft">
        <text x={16} y={30} className="fig-label">
          Was perioperativ zu beachten ist
        </text>
        {ITEMS.map((it, i) => {
          const y = TOP + i * ROW_H
          return (
            <g key={it.punkt}>
              <circle cx={24} cy={y + 8} r={4} fill="var(--fig-art)" />
              <text x={40} y={y + 12} className="fig-value" style={{ fill: 'var(--text)' }}>
                {it.punkt}
              </text>
              <text x={40} y={y + 30} className="fig-note">
                {it.grund}
              </text>
            </g>
          )
        })}
      </svg>
    </Figure>
  )
}
