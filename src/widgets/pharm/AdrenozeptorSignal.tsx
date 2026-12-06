import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Signalwege der Adrenozeptoren: Welches G-Protein, welcher Second
 * Messenger und welche Zellantwort an α1, α2, β und den M2-Rezeptor
 * gekoppelt sind.
 */

const W = 760
const H = 390

interface Lane {
  x: number
  receptor: string
  gProtein: string
  enzyme: string
  messenger: string
  effect: string
  color: string
}

const LANES: Lane[] = [
  {
    x: 95,
    receptor: 'α₁',
    gProtein: 'Gq',
    enzyme: 'Phospholipase C ↑',
    messenger: 'IP₃ + DAG',
    effect: 'Ca²⁺ aus dem\nendoplasmatischen Retikulum\n→ Vasokonstriktion',
    color: 'var(--fig-art)',
  },
  {
    x: 300,
    receptor: 'α₂',
    gProtein: 'Gi',
    enzyme: 'Adenylatzyklase ↓',
    messenger: 'cAMP ↓',
    effect: 'präsynaptisch weniger\nNoradrenalin\n→ Sympathikolyse',
    color: 'var(--fig-ven)',
  },
  {
    x: 505,
    receptor: 'β₁ / β₂',
    gProtein: 'Gs',
    enzyme: 'Adenylatzyklase ↑',
    messenger: 'cAMP ↑',
    effect: 'Proteinkinase A\n→ Inotropie, Chronotropie,\nβ₂: Vasodilatation',
    color: 'var(--fig-cond)',
  },
  {
    x: 680,
    receptor: 'M₂',
    gProtein: 'Gi',
    enzyme: 'Adenylatzyklase ↓',
    messenger: 'cAMP ↓, K⁺-Kanal ↑',
    effect: 'Hyperpolarisation\n→ negative Chronotropie\nund Dromotropie',
    color: 'var(--violet)',
  },
]

export default function AdrenozeptorSignal(props: FigureProps) {
  const memTop = 48
  const memBottom = 86
  return (
    <Figure title="Adrenozeptoren, G-Proteine und Second Messenger" {...props}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="chart"
        role="img"
        aria-label="Signalwege von α1-, α2-, β- und M2-Rezeptoren über G-Proteine und Second Messenger"
      >
        <defs>
          <marker id="ars-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="var(--fig-line)" />
          </marker>
        </defs>

        {/* Zellmembran */}
        <rect x="0" y={memTop} width={W} height={memBottom - memTop} fill="var(--fig-tissue)" stroke="var(--fig-line)" strokeWidth="1.2" />
        <text x="8" y={memTop - 34} className="fig-note">
          extrazellulär: Agonist
        </text>
        <text x="8" y={memBottom + 20} className="fig-note">
          intrazellulär
        </text>

        {LANES.map((l) => (
          <g key={l.receptor}>
            {/* Agonist und Rezeptor */}
            <circle cx={l.x} cy={memTop - 22} r="9" fill={l.color} />
            <rect x={l.x - 26} y={memTop - 4} width="52" height={memBottom - memTop + 8} rx="6" fill="var(--surface)" stroke={l.color} strokeWidth="2" />
            <text x={l.x} y={memTop + 26} textAnchor="middle" className="fig-value" style={{ fill: l.color }}>
              {l.receptor}
            </text>

            {/* Kette nach unten */}
            <line x1={l.x} y1={memBottom + 10} x2={l.x} y2={memBottom + 34} stroke="var(--fig-line)" strokeWidth="1.6" markerEnd="url(#ars-arrow)" />
            <text x={l.x} y={memBottom + 54} textAnchor="middle" className="fig-label">
              {l.gProtein}
            </text>
            <line x1={l.x} y1={memBottom + 64} x2={l.x} y2={memBottom + 88} stroke="var(--fig-line)" strokeWidth="1.6" markerEnd="url(#ars-arrow)" />
            <text x={l.x} y={memBottom + 106} textAnchor="middle" className="fig-note">
              {l.enzyme}
            </text>
            <line x1={l.x} y1={memBottom + 116} x2={l.x} y2={memBottom + 140} stroke="var(--fig-line)" strokeWidth="1.6" markerEnd="url(#ars-arrow)" />
            <text x={l.x} y={memBottom + 158} textAnchor="middle" className="fig-value" style={{ fill: l.color }}>
              {l.messenger}
            </text>
            {l.effect.split('\n').map((line, i) => (
              <text key={line} x={l.x} y={memBottom + 184 + i * 15} textAnchor="middle" className="fig-note">
                {line}
              </text>
            ))}
          </g>
        ))}

        <text x={W / 2} y={H - 8} textAnchor="middle" className="fig-note">
          Gq und Gs steigern die Zellantwort, Gi dämpft sie; der gemeinsame Endpunkt am Herzen ist die zytosolische Ca²⁺-Konzentration.
        </text>
      </svg>
    </Figure>
  )
}
