import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Die Reynolds-Zahl Re = ρ·v·d/η ist dimensionslos und schätzt ab, ob eine
 * Strömung laminar oder turbulent ist. Unterhalb etwa 2000 bleibt sie laminar,
 * oberhalb etwa 4000 wird sie turbulent, dazwischen liegt der Übergangsbereich.
 * Hohe Geschwindigkeit, großer Durchmesser und hohe Dichte fördern Turbulenz.
 */

const W = 720
const AX_X = 60
const AX_W = 600
const AX_Y = 150
const RE_MAX = 6000

function pos(re: number) {
  return AX_X + (Math.min(re, RE_MAX) / RE_MAX) * AX_W
}

export default function ReynoldsNumber(props: FigureProps) {
  return (
    <Figure title="Die Reynolds-Zahl" {...props}>
      <svg
        viewBox={`0 0 ${W} 240`}
        className="chart"
        role="img"
        aria-label="Übergang von laminarer zu turbulenter Strömung nach der Reynolds-Zahl"
      >
        <text x={AX_X} y={46} className="fig-value" style={{ fill: 'var(--text)', fontSize: 13 }}>
          Re = ρ · v · d / η
        </text>
        <text x={AX_X} y={68} className="fig-note" style={{ fontSize: 11 }}>
          ρ Dichte · v Geschwindigkeit · d Durchmesser · η Viskosität
        </text>

        {/* Balken */}
        <rect x={AX_X} y={AX_Y - 16} width={pos(2000) - AX_X} height={32} fill="var(--fig-ven)" opacity={0.75} />
        <rect x={pos(2000)} y={AX_Y - 16} width={pos(4000) - pos(2000)} height={32} fill="var(--fig-cond)" opacity={0.75} />
        <rect x={pos(4000)} y={AX_Y - 16} width={AX_X + AX_W - pos(4000)} height={32} fill="var(--bad)" opacity={0.75} />

        {/* Marker */}
        {[0, 2000, 4000, 6000].map((re) => (
          <g key={re}>
            <line x1={pos(re)} y1={AX_Y + 16} x2={pos(re)} y2={AX_Y + 24} stroke="var(--muted)" strokeWidth={1} />
            <text x={pos(re)} y={AX_Y + 40} textAnchor="middle" className="fig-note" style={{ fontSize: 10.5 }}>
              {re === 6000 ? '≥ 6000' : re}
            </text>
          </g>
        ))}

        <text
          x={(AX_X + pos(2000)) / 2}
          y={AX_Y + 5}
          textAnchor="middle"
          className="fig-value"
          style={{ fill: 'var(--surface)', fontSize: 12 }}
        >
          laminar
        </text>
        <text
          x={(pos(2000) + pos(4000)) / 2}
          y={AX_Y + 5}
          textAnchor="middle"
          className="fig-value"
          style={{ fill: 'var(--surface)', fontSize: 11 }}
        >
          Übergang
        </text>
        <text
          x={(pos(4000) + AX_X + AX_W) / 2}
          y={AX_Y + 5}
          textAnchor="middle"
          className="fig-value"
          style={{ fill: 'var(--surface)', fontSize: 12 }}
        >
          turbulent
        </text>

        <text x={AX_X} y={210} className="fig-note" style={{ fontSize: 10.5, fontStyle: 'italic' }}>
          Ein niedrigdichtes Gasgemisch wie Heliox senkt Re und hält die Strömung bei Atemwegsobstruktion laminar.
        </text>
      </svg>
    </Figure>
  )
}
