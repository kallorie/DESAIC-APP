import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Betablocker im Vergleich: Selektivität auf der Querachse, Wirkdauer auf
 * der Längsachse. Die Lage im Feld erklärt, warum Esmolol und Landiolol
 * perioperativ steuerbar sind und Metoprolol oder Bisoprolol die
 * Dauertherapie tragen.
 */

const W = 640
const H = 380
const PAD = { l: 64, r: 150, t: 28, b: 64 }

interface Beta {
  name: string
  /** 0 = unselektiv (β₁ = β₂), 1 = streng β₁-selektiv. */
  selectivity: number
  /** Halbwertszeit in Stunden, logarithmisch aufgetragen. */
  halfLife: number
  note: string
}

const DRUGS: Beta[] = [
  { name: 'Propranolol', selectivity: 0.05, halfLife: 4, note: 'unselektiv, auch bei Thyreotoxikose' },
  { name: 'Carvedilol', selectivity: 0.1, halfLife: 7, note: 'zusätzlich α₁-blockierend' },
  { name: 'Sotalol', selectivity: 0.08, halfLife: 10, note: 'zusätzlich Klasse III' },
  { name: 'Esmolol', selectivity: 0.8, halfLife: 0.15, note: 'Blutesterasen, 9 min' },
  { name: 'Landiolol', selectivity: 0.95, halfLife: 0.07, note: 'hochselektiv, 4 min' },
  { name: 'Metoprolol', selectivity: 0.75, halfLife: 4, note: 'CYP2D6, i.v. und oral' },
  { name: 'Bisoprolol', selectivity: 0.85, halfLife: 10, note: 'Dauertherapie, einmal täglich' },
  { name: 'Atenolol', selectivity: 0.8, halfLife: 6, note: 'renale Elimination' },
]

export default function BetablockerProfil(props: FigureProps) {
  const x = (s: number) => PAD.l + s * (W - PAD.l - PAD.r)
  // Halbwertszeit logarithmisch von 0,05 h bis 20 h
  const y = (h: number) => {
    const f = (Math.log10(h) - Math.log10(0.05)) / (Math.log10(20) - Math.log10(0.05))
    return H - PAD.b - f * (H - PAD.t - PAD.b)
  }

  return (
    <Figure title="Betablocker: Selektivität und Wirkdauer" {...props}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="chart"
        role="img"
        aria-label="Streudiagramm der Betablocker nach β1-Selektivität und Halbwertszeit"
      >
        {[0.05, 0.15, 0.5, 2, 6, 20].map((h) => (
          <g key={h}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(h)} y2={y(h)} className="grid" />
            <text x={PAD.l - 8} y={y(h) + 4} textAnchor="end" className="tick">
              {h < 1 ? `${Math.round(h * 60)} min` : `${h} h`}
            </text>
          </g>
        ))}
        {[0, 0.5, 1].map((s) => (
          <text key={s} x={x(s)} y={H - PAD.b + 18} textAnchor="middle" className="tick">
            {s === 0 ? 'β₁ = β₂' : s === 0.5 ? 'teilselektiv' : 'β₁-selektiv'}
          </text>
        ))}
        <text className="axis-label" transform={`translate(14 ${PAD.t + (H - PAD.t - PAD.b) / 2}) rotate(-90)`} textAnchor="middle">
          Halbwertszeit
        </text>
        <text x={(PAD.l + W - PAD.r) / 2} y={H - PAD.b + 38} textAnchor="middle" className="axis-label">
          Selektivität
        </text>

        {/* Feld der perioperativ gut steuerbaren Substanzen */}
        <rect x={x(0.6)} y={y(0.5)} width={x(1) - x(0.6)} height={H - PAD.b - y(0.5)} fill="var(--fig-ven)" opacity="0.12" />
        <text x={x(0.62)} y={H - PAD.b - 8} className="fig-note">
          perioperativ gut steuerbar
        </text>

        {DRUGS.map((d) => (
          <g key={d.name}>
            <circle cx={x(d.selectivity)} cy={y(d.halfLife)} r="6" fill={d.selectivity > 0.6 ? 'var(--fig-ven)' : 'var(--fig-art)'} />
            <text x={x(d.selectivity) + 10} y={y(d.halfLife) + 4} className="fig-label">
              {d.name}
            </text>
          </g>
        ))}

        <g>
          <text x={W - PAD.r + 16} y={PAD.t + 14} className="fig-label">
            Wirkung
          </text>
          {['negativ inotrop', 'negativ chronotrop', 'negativ dromotrop', 'negativ lusitrop', 'Automatie ↓'].map((t, i) => (
            <text key={t} x={W - PAD.r + 16} y={PAD.t + 36 + i * 17} className="fig-note">
              {t}
            </text>
          ))}
          <text x={W - PAD.r + 16} y={PAD.t + 146} className="fig-label" style={{ fill: 'var(--fig-art)' }}>
            unselektiv
          </text>
          <text x={W - PAD.r + 16} y={PAD.t + 164} className="fig-note">
            β₂-Blockade: Bronchus-
          </text>
          <text x={W - PAD.r + 16} y={PAD.t + 180} className="fig-note">
            konstriktion, maskierte
          </text>
          <text x={W - PAD.r + 16} y={PAD.t + 196} className="fig-note">
            Hypoglykämie
          </text>
        </g>

        <text x={PAD.l} y={H - 8} className="fig-note">
          Die Selektivität ist dosisabhängig: in hoher Dosis blockieren auch β₁-selektive Substanzen β₂-Rezeptoren.
        </text>
      </svg>
    </Figure>
  )
}
