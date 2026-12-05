import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Nephron mit den Hauptorten der Natriumrückresorption und den
 * Angriffspunkten der Diuretika.
 */

const W = 720
const H = 440

interface Site {
  /** Anteil der filtrierten Natriummenge, der hier rückresorbiert wird. */
  share: string
  label: string
  detail: string
  drug: string
  x: number
  y: number
  anchor: 'start' | 'end'
}

const SITES: Site[] = [
  {
    share: '65 %',
    label: 'Proximaler Tubulus',
    detail: 'Na⁺/H⁺-Austauscher, Glukose, Aminosäuren, Bikarbonat',
    drug: 'Acetazolamid, Mannitol',
    x: 18,
    y: 120,
    anchor: 'start',
  },
  {
    share: '25 %',
    label: 'Aufsteigender Teil der Henle-Schleife',
    detail: 'Na⁺-K⁺-2Cl⁻-Cotransporter, wasserundurchlässig',
    drug: 'Schleifendiuretika',
    x: 18,
    y: 268,
    anchor: 'start',
  },
  {
    share: '5 %',
    label: 'Distaler Tubulus',
    detail: 'Na⁺-Cl⁻-Cotransporter, Calciumrückresorption',
    drug: 'Thiazide',
    x: 702,
    y: 150,
    anchor: 'end',
  },
  {
    share: '3 %',
    label: 'Sammelrohr',
    detail: 'ENaC unter Aldosteron, Aquaporine unter ADH',
    drug: 'Amilorid, Spironolacton',
    x: 702,
    y: 300,
    anchor: 'end',
  },
]

export default function NephronMap(props: FigureProps) {
  return (
    <Figure title="Nephron und Angriffspunkte der Diuretika" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Schema des Nephrons mit proximalem Tubulus, Henle-Schleife, distalem Tubulus und Sammelrohr">
        {/* Glomerulus */}
        <circle cx="300" cy="78" r="34" fill="var(--fig-art)" opacity="0.25" />
        <circle cx="300" cy="78" r="34" fill="none" stroke="var(--fig-line)" strokeWidth="1.6" />
        <path d="M268 60 q 16 10 32 0 q 16 -10 32 0 M268 90 q 16 12 32 0 q 16 -12 32 0" fill="none" stroke="var(--fig-art)" strokeWidth="2" />
        <text x="300" y="22" textAnchor="middle" className="fig-label">
          Glomerulus
        </text>
        <text x="300" y="38" textAnchor="middle" className="fig-note">
          GFR 120 ml/min · 180 l/Tag
        </text>

        {/* Tubulusverlauf */}
        <path
          d="M300 112 C300 140 250 140 240 170 C232 196 268 198 268 230 L268 330 C268 360 300 372 318 372 C338 372 360 358 360 330 L360 230 C360 200 396 198 392 172 C388 146 420 146 440 150 L470 150 C500 150 512 176 512 206 L512 330 C512 366 486 390 452 392 L404 392"
          fill="none"
          stroke="var(--fig-ven)"
          strokeWidth="13"
          strokeLinecap="round"
          opacity="0.55"
        />

        {/* Abschnittsmarken */}
        {[
          { x: 240, y: 170, t: 'proximal' },
          { x: 314, y: 268, t: 'absteigend' },
          { x: 314, y: 300, t: 'aufsteigend' },
          { x: 470, y: 150, t: 'distal' },
          { x: 512, y: 300, t: 'Sammelrohr' },
        ].map((m) => (
          <text key={m.t} x={m.x} y={m.y} textAnchor="middle" className="fig-note">
            {m.t}
          </text>
        ))}

        {/* Markzone */}
        <line x1="150" x2="580" y1="228" y2="228" className="fig-dash" />
        <text x="160" y="222" className="fig-note">
          Rinde
        </text>
        <text x="160" y="244" className="fig-note">
          Mark
        </text>

        {/* Harnabfluss */}
        <text x="396" y="396" textAnchor="end" className="fig-note">
          Endharn 1–2 l/Tag
        </text>

        {SITES.map((s) => (
          <g key={s.label}>
            <text x={s.x} y={s.y} textAnchor={s.anchor} className="fig-label">
              {s.label}
            </text>
            <text x={s.x} y={s.y + 15} textAnchor={s.anchor} className="fig-value">
              Na⁺-Rückresorption {s.share}
            </text>
            <text x={s.x} y={s.y + 30} textAnchor={s.anchor} className="fig-note">
              {s.detail}
            </text>
            <text x={s.x} y={s.y + 45} textAnchor={s.anchor} className="fig-note">
              Angriffspunkt: {s.drug}
            </text>
          </g>
        ))}

        <line x1="196" x2="238" y1="128" y2="160" stroke="var(--fig-line)" strokeWidth="1" />
        <line x1="196" x2="282" y1="276" y2="292" stroke="var(--fig-line)" strokeWidth="1" />
        <line x1="524" x2="480" y1="158" y2="152" stroke="var(--fig-line)" strokeWidth="1" />
        <line x1="524" x2="516" y1="308" y2="300" stroke="var(--fig-line)" strokeWidth="1" />
      </svg>
    </Figure>
  )
}
