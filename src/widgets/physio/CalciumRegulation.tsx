import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Drei Hormone halten das Serumkalzium konstant. Parathormon und Calcitriol
 * heben es, Calcitonin senkt es. Ein Abfall des ionisierten Kalziums ist der
 * Reiz, der die Nebenschilddrüse in Minuten aktiviert.
 */

const W = 700
const H = 310

export default function CalciumRegulation(props: FigureProps) {
  return (
    <Figure title="Regulation des Serumkalziums" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Hormone der Kalziumregulation">
        <text x={16} y={26} className="fig-label">
          Zwei Hormone heben, eines senkt das Kalzium
        </text>

        <defs>
          <marker id="caUp" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="var(--fig-art)" />
          </marker>
          <marker id="caDown" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="var(--fig-ven)" />
          </marker>
        </defs>

        {/* Zentraler Kalzium-Knoten */}
        <circle cx={350} cy={160} r={56} style={{ fill: 'var(--brand-soft)' }} stroke="var(--brand)" strokeWidth={1.5} />
        <text x={350} y={154} textAnchor="middle" className="fig-value">
          Serum-
        </text>
        <text x={350} y={172} textAnchor="middle" className="fig-value">
          Kalzium
        </text>
        <text x={350} y={190} textAnchor="middle" className="fig-note">
          2,2–2,6 mmol/l
        </text>

        {/* PTH links, hebt */}
        <g transform="translate(40 70)">
          <rect x={0} y={0} width={210} height={56} rx={8} style={{ fill: 'var(--fig-art)' }} opacity={0.12} stroke="var(--fig-art)" />
          <text x={12} y={24} className="fig-value" style={{ fill: 'var(--fig-art)' }}>
            Parathormon (PTH)
          </text>
          <text x={12} y={44} className="fig-note">
            Knochen, Niere, aktiviert Vitamin D
          </text>
        </g>
        <path d="M250 104 q50 20 56 46" fill="none" stroke="var(--fig-art)" strokeWidth={1.6} markerEnd="url(#caUp)" />

        {/* Vitamin D links unten, hebt */}
        <g transform="translate(40 190)">
          <rect x={0} y={0} width={210} height={56} rx={8} style={{ fill: 'var(--fig-cond)' }} opacity={0.18} stroke="var(--fig-line)" />
          <text x={12} y={24} className="fig-value" style={{ fill: 'var(--warn)' }}>
            Calcitriol (Vitamin D)
          </text>
          <text x={12} y={44} className="fig-note">
            enterale Kalziumresorption
          </text>
        </g>
        <path d="M250 218 q50 -20 54 -40" fill="none" stroke="var(--fig-art)" strokeWidth={1.6} markerEnd="url(#caUp)" />

        {/* Calcitonin rechts, senkt */}
        <g transform="translate(450 130)">
          <rect x={0} y={0} width={210} height={56} rx={8} style={{ fill: 'var(--fig-ven)' }} opacity={0.14} stroke="var(--fig-line)" />
          <text x={12} y={24} className="fig-value" style={{ fill: 'var(--fig-ven)' }}>
            Calcitonin
          </text>
          <text x={12} y={44} className="fig-note">
            hemmt Osteoklasten, senkt Kalzium
          </text>
        </g>
        <path d="M450 158 q-30 2 -42 2" fill="none" stroke="var(--fig-ven)" strokeWidth={1.6} markerEnd="url(#caDown)" />

        <text x={16} y={H - 10} className="fig-note">
          Perioperativ zählt das ionisierte Kalzium: Zitrat in Massivtransfusionen bindet es und kann eine akute
          Hypokalzämie auslösen.
        </text>
      </svg>
    </Figure>
  )
}
