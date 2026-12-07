import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Die PONV-Prophylaxe folgt dem Risiko: Je mehr Apfel-Faktoren, desto mehr
 * Wirkstoffe mit unterschiedlichem Angriffspunkt werden kombiniert. Hinzu kommen
 * risikosenkende Maßnahmen wie die Vermeidung volatiler Anästhetika zugunsten
 * einer total intravenösen Anästhesie und die Reduktion von Opioiden.
 */

const W = 720
const H = 270

const TIERS = [
  { risk: 'niedrig (0–1)', color: 'var(--fig-ven)', measures: 'Basismaßnahmen; ggf. ein Antiemetikum' },
  { risk: 'mittel (2)', color: 'var(--fig-cond)', measures: 'zwei Antiemetika (z. B. Dexamethason + 5-HT₃-Antagonist)' },
  { risk: 'hoch (3–4)', color: 'var(--bad)', measures: 'drei und mehr Wirkstoffe + TIVA, Opioidreduktion' },
]

export default function MultimodalPonv(props: FigureProps) {
  return (
    <Figure title="Risikoadaptierte PONV-Prophylaxe" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Stufenschema der risikoadaptierten PONV-Prophylaxe">
        {TIERS.map((t, i) => {
          const y = 40 + i * 70
          return (
            <g key={t.risk}>
              <rect x={24} y={y} width={180} height={54} rx={10} fill="var(--surface)" stroke={t.color} strokeWidth={1.8} />
              <text x={114} y={y + 24} textAnchor="middle" className="fig-value" style={{ fill: t.color, fontSize: 12 }}>
                Risiko {t.risk}
              </text>
              <text x={114} y={y + 42} textAnchor="middle" className="fig-note" style={{ fontSize: 9.5 }}>
                Apfel-Score
              </text>
              <text x={230} y={y + 32} className="fig-note" style={{ fontSize: 11.5 }}>
                {t.measures}
              </text>
            </g>
          )
        })}
        <text x={24} y={H - 12} className="fig-note" style={{ fontSize: 10.5, fontStyle: 'italic' }}>
          Angriffspunkte kombinieren: verschiedene Rezeptoren wirken additiv, derselbe Rezeptor nicht.
        </text>
      </svg>
    </Figure>
  )
}
