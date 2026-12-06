import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Der NO-cGMP-Weg und die Stellen, an denen die Vasodilatatoren
 * eingreifen: Nitratester und Nitroprussid als NO-Donatoren, Riociguat an
 * der Guanylatzyklase, PDE-5-Hemmer am Abbau des cGMP, Methylenblau als
 * Hemmstoff desselben Wegs.
 */

const W = 720
const H = 360

export default function NitratWirkort(props: FigureProps) {
  const x = 300
  const steps = [
    { y: 48, text: 'L-Arginin', note: 'endotheliale NO-Synthase' },
    { y: 110, text: 'NO', note: 'Halbwertszeit wenige Sekunden' },
    { y: 172, text: 'lösliche Guanylatzyklase', note: 'im Zytosol der Muskelzelle' },
    { y: 234, text: 'cGMP ↑', note: 'Abbau durch Phosphodiesterase 5' },
    { y: 296, text: 'Ca²⁺ ↓ → Relaxation', note: 'Vasodilatation' },
  ]

  return (
    <Figure title="NO-cGMP-Weg und die Angriffspunkte der Vasodilatatoren" {...props}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="chart"
        role="img"
        aria-label="Signalweg von L-Arginin über NO und cGMP zur Relaxation mit den Angriffspunkten der Nitrate, von Riociguat, PDE-5-Hemmern und Methylenblau"
      >
        <defs>
          <marker id="no-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="var(--fig-line)" />
          </marker>
        </defs>

        {steps.map((s, i) => (
          <g key={s.text}>
            <rect x={x - 100} y={s.y - 18} width="200" height="32" rx="6" fill="var(--fig-fill)" stroke="var(--fig-line)" strokeWidth="1.2" />
            <text x={x} y={s.y + 3} textAnchor="middle" className="fig-label">
              {s.text}
            </text>
            <text x={x + 112} y={s.y + 3} className="fig-note">
              {s.note}
            </text>
            {i < steps.length - 1 && (
              <line x1={x} y1={s.y + 16} x2={x} y2={steps[i + 1].y - 22} stroke="var(--fig-line)" strokeWidth="1.6" markerEnd="url(#no-arrow)" />
            )}
          </g>
        ))}

        {/* NO-Donatoren */}
        <g>
          <line x1="196" y1="92" x2={x - 104} y2="104" stroke="var(--fig-art)" strokeWidth="2" markerEnd="url(#no-arrow)" />
          <text x="0" y="92" className="fig-label" style={{ fill: 'var(--fig-art)' }}>
            NO-Donatoren
          </text>
          <text x="0" y="112" className="fig-note">
            Glyceroltrinitrat: überwiegend venös
          </text>
          <text x="0" y="128" className="fig-note">
            Nitroprussid: überwiegend arteriell
          </text>
          <text x="0" y="144" className="fig-note">
            inhaliertes NO: nur pulmonal
          </text>
        </g>

        {/* Riociguat */}
        <g>
          <line x1="150" y1="178" x2={x - 104} y2="176" stroke="var(--violet)" strokeWidth="2" markerEnd="url(#no-arrow)" />
          <text x="0" y="176" className="fig-label" style={{ fill: 'var(--violet)' }}>
            Riociguat
          </text>
          <text x="0" y="192" className="fig-note">
            stimuliert die Guanylatzyklase direkt
          </text>
        </g>

        {/* PDE-5-Hemmer */}
        <g>
          <line x1="150" y1="240" x2={x - 104} y2="238" stroke="var(--fig-ven)" strokeWidth="2" markerEnd="url(#no-arrow)" />
          <text x="0" y="238" className="fig-label" style={{ fill: 'var(--fig-ven)' }}>
            PDE-5-Hemmer
          </text>
          <text x="0" y="254" className="fig-note">
            Sildenafil, Tadalafil: cGMP-Abbau ↓
          </text>
        </g>

        {/* Methylenblau als Gegenspieler */}
        <g>
          <rect x={W - 230} y="276" width="222" height="64" rx="8" fill="var(--fig-fill)" stroke="var(--fig-cond)" strokeWidth="1.4" />
          <text x={W - 218} y="298" className="fig-label" style={{ fill: 'var(--fig-cond)' }}>
            Methylenblau
          </text>
          <text x={W - 218} y="314" className="fig-note">
            hemmt NO-Synthase und Guanylatzyklase
          </text>
          <text x={W - 218} y="330" className="fig-note">
            → Reserve bei vasoplegem Schock
          </text>
        </g>
      </svg>
    </Figure>
  )
}
