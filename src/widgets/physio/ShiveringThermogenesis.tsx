import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Der Körper erzeugt Wärme auf zwei Wegen: zitternd durch rhythmische
 * Muskelkontraktion und nicht-zitternd durch Stoffwechsel, beim Erwachsenen
 * gering, beim Neugeborenen über das braune Fettgewebe wesentlich.
 */

const W = 700
const COL = { x1: 250, x2: 500 }

const ROWS = [
  { feld: 'Mechanismus', z: 'rhythmische Muskelkontraktion', nz: 'Stoffwechsel, braunes Fett (UCP-1)' },
  { feld: 'O₂-Verbrauch', z: 'bis 3-fach erhöht', nz: 'moderat erhöht' },
  { feld: 'Beim Erwachsenen', z: 'wirksamste Wärmequelle', nz: 'gering, braunes Fett rückgebildet' },
  { feld: 'Beim Neugeborenen', z: 'kaum, Muskulatur unreif', nz: 'Hauptmechanismus' },
  { feld: 'Unter Narkose', z: 'unterdrückt', nz: 'teils erhalten' },
]

export default function ShiveringThermogenesis(props: FigureProps) {
  return (
    <Figure title="Zitternde und nicht-zitternde Wärmebildung" {...props}>
      <svg viewBox={`0 0 ${W} ${56 + ROWS.length * 42 + 36}`} className="chart" role="img" aria-label="Vergleich zitternde und nicht-zitternde Thermogenese">
        <text x={COL.x1} y={36} textAnchor="middle" className="fig-value" style={{ fill: 'var(--fig-art)' }}>
          zitternd
        </text>
        <text x={COL.x2} y={36} textAnchor="middle" className="fig-value" style={{ fill: 'var(--brand)' }}>
          nicht-zitternd
        </text>
        {ROWS.map((r, i) => {
          const y = 56 + i * 42
          return (
            <g key={r.feld}>
              <rect x={16} y={y} width={W - 32} height={36} rx={5} fill="transparent" stroke="var(--fig-line)" strokeWidth={0.4} />
              <text x={28} y={y + 23} className="fig-note">
                {r.feld}
              </text>
              <text x={COL.x1} y={y + 23} textAnchor="middle" className="fig-value" style={{ fill: 'var(--text)' }}>
                {r.z}
              </text>
              <text x={COL.x2} y={y + 23} textAnchor="middle" className="fig-value" style={{ fill: 'var(--text)' }}>
                {r.nz}
              </text>
            </g>
          )
        })}
        <text x={16} y={56 + ROWS.length * 42 + 24} className="fig-note">
          Neugeborene können nicht zittern und sind auf das braune Fett und auf aktive externe Erwärmung angewiesen.
        </text>
      </svg>
    </Figure>
  )
}
