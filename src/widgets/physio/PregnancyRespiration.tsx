import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Die Atmung der Schwangeren ist umgestellt: Die Minutenventilation steigt um
 * etwa die Hälfte, während die funktionelle Residualkapazität durch den
 * Zwerchfellhochstand fällt. Der hohe Sauerstoffverbrauch und der kleine
 * Speicher führen zur raschen Entsättigung in der Apnoe.
 */

const W = 700

const ROWS = [
  { groesse: 'Minutenventilation', richtung: '+40 bis +50 %', folge: 'respiratorische Alkalose', up: true },
  { groesse: 'Atemzugvolumen', richtung: '+40 %', folge: 'Hauptträger der Mehrventilation', up: true },
  { groesse: 'Sauerstoffverbrauch', richtung: '+20 bis +30 %', folge: 'Fetus und Atemarbeit', up: true },
  { groesse: 'funktionelle Residualkapazität', richtung: '−20 %', folge: 'kleiner O₂-Speicher', up: false },
  { groesse: 'Apnoetoleranz', richtung: 'stark verkürzt', folge: 'rasche Entsättigung in Apnoe', up: false },
]

export default function PregnancyRespiration(props: FigureProps) {
  return (
    <Figure title="Atmung in der Schwangerschaft" {...props}>
      <svg viewBox={`0 0 ${W} ${48 + ROWS.length * 42 + 20}`} className="chart" role="img" aria-label="Respiratorische Anpassung in der Schwangerschaft">
        <text x={24} y={30} className="fig-value" style={{ fill: 'var(--text)' }}>
          Größe
        </text>
        <text x={330} y={30} className="fig-value" style={{ fill: 'var(--text)' }}>
          Änderung
        </text>
        <text x={500} y={30} className="fig-value" style={{ fill: 'var(--text)' }}>
          Folge
        </text>
        <line x1={16} y1={40} x2={W - 16} y2={40} stroke="var(--fig-line)" strokeWidth={0.8} />
        {ROWS.map((r, i) => {
          const y = 48 + i * 42
          const color = r.up ? 'var(--fig-art)' : 'var(--fig-ven)'
          return (
            <g key={r.groesse}>
              <text x={24} y={y + 20} className="fig-note">
                {r.groesse}
              </text>
              <text x={330} y={y + 20} className="fig-value" style={{ fill: color }}>
                {r.up ? '↑ ' : '↓ '}
                {r.richtung}
              </text>
              <text x={500} y={y + 20} className="fig-note">
                {r.folge}
              </text>
              <line x1={16} y1={y + 32} x2={W - 16} y2={y + 32} stroke="var(--fig-line)" strokeWidth={0.3} />
            </g>
          )
        })}
      </svg>
    </Figure>
  )
}
