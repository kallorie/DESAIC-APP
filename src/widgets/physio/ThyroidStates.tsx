import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Hyper- und Hypothyreose stehen einander in fast allen Organsystemen gegenüber.
 * Die Gegenüberstellung macht die Muster und ihre perioperativen Gefahren
 * sichtbar: die thyreotoxische Krise und das Myxödemkoma.
 */

const W = 700
const H = 330

const ROWS = [
  { feld: 'TSH / freies T4', hyper: 'TSH ↓, fT4 ↑', hypo: 'TSH ↑, fT4 ↓' },
  { feld: 'Herzfrequenz', hyper: 'Tachykardie, Vorhofflimmern', hypo: 'Bradykardie' },
  { feld: 'Temperatur', hyper: 'Wärmeintoleranz, Schwitzen', hypo: 'Kälteintoleranz' },
  { feld: 'Gewicht', hyper: 'Verlust trotz Appetit', hypo: 'Zunahme' },
  { feld: 'Neuro', hyper: 'Tremor, Unruhe', hypo: 'Müdigkeit, Verlangsamung' },
  { feld: 'Krise', hyper: 'thyreotoxische Krise', hypo: 'Myxödemkoma' },
]

export default function ThyroidStates(props: FigureProps) {
  return (
    <Figure title="Hyperthyreose und Hypothyreose im Vergleich" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Gegenüberstellung von Hyper- und Hypothyreose">
        <text x={16} y={24} className="fig-label">
          Zwei gegenläufige Muster
        </text>

        <text x={250} y={50} textAnchor="middle" className="fig-value" style={{ fill: 'var(--bad)' }}>
          Hyperthyreose
        </text>
        <text x={510} y={50} textAnchor="middle" className="fig-value" style={{ fill: 'var(--fig-ven)' }}>
          Hypothyreose
        </text>

        {ROWS.map((r, i) => {
          const y = 76 + i * 40
          const krise = r.feld === 'Krise'
          return (
            <g key={r.feld}>
              <rect x={16} y={y - 20} width={W - 32} height={36} rx={5} fill={krise ? 'var(--warn)' : 'transparent'} opacity={krise ? 0.14 : 1} stroke="var(--fig-line)" strokeWidth={0.4} />
              <text x={24} y={y + 4} className="fig-note">
                {r.feld}
              </text>
              <text x={250} y={y + 4} textAnchor="middle" className="fig-value" style={{ fill: krise ? 'var(--bad)' : undefined }}>
                {r.hyper}
              </text>
              <text x={510} y={y + 4} textAnchor="middle" className="fig-value" style={{ fill: krise ? 'var(--warn)' : undefined }}>
                {r.hypo}
              </text>
            </g>
          )
        })}

        <text x={16} y={H - 8} className="fig-note">
          Elektive Eingriffe erst in euthyreoter Stoffwechsellage; beide Krisen sind perioperative Notfälle.
        </text>
      </svg>
    </Figure>
  )
}
