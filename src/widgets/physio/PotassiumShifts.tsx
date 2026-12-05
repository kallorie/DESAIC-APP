import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Kaliumverteilung zwischen Intra- und Extrazellulärraum: die Faktoren, die
 * Kalium in die Zelle treiben oder aus ihr herausholen, dazu Zufuhr und
 * renale Ausscheidung.
 */

const W = 700
const H = 430
const CELL = { x: 250, y: 120, w: 200, h: 190 }

/** Nach innen: senkt das Serumkalium. */
const IN = ['Insulin (mit Glukose)', 'β₂-Mimetika', 'Alkalose', 'Aldosteron', 'Hypothermie']
/** Nach außen: hebt das Serumkalium. */
const OUT = ['Azidose', 'Succinylcholin', 'Zellzerfall, Rhabdomyolyse', 'Hyperosmolalität', 'β-Blocker, Digitalis']

export default function PotassiumShifts(props: FigureProps) {
  return (
    <Figure title="Kaliumverteilung und ihre Störgrößen" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Kaliumverschiebung zwischen Zelle und Extrazellulärraum mit den wichtigsten Einflussgrößen">
        <defs>
          <marker id="k-in" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
            <path d="M0,0 L7,3.5 L0,7 Z" fill="var(--fig-ven)" />
          </marker>
          <marker id="k-out" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
            <path d="M0,0 L7,3.5 L0,7 Z" fill="var(--fig-art)" />
          </marker>
        </defs>

        {/* Extrazellulärraum als Hintergrund */}
        <rect x="14" y="96" width={W - 28} height="240" rx="10" fill="var(--fig-fill)" stroke="var(--border)" strokeWidth="1" />
        <text x={W / 2} y="26" textAnchor="middle" className="fig-label">
          Nur 2 % des Körperkaliums liegen extrazellulär
        </text>
        <text x={W / 2} y="46" textAnchor="middle" className="fig-note">
          Gesamtbestand etwa 3500 mmol · Serum 3,5–5,0 mmol/l
        </text>

        {/* Zelle */}
        <rect x={CELL.x} y={CELL.y} width={CELL.w} height={CELL.h} rx="26" fill="var(--fig-muscle)" opacity="0.28" stroke="var(--fig-line)" strokeWidth="2.4" />
        <text x={CELL.x + CELL.w / 2} y={CELL.y + 64} textAnchor="middle" className="fig-label">
          Zelle
        </text>
        <text x={CELL.x + CELL.w / 2} y={CELL.y + 92} textAnchor="middle" className="fig-value">
          K⁺ 140 mmol/l
        </text>
        <text x={CELL.x + CELL.w / 2} y={CELL.y + 118} textAnchor="middle" className="fig-note">
          98 % des Bestands
        </text>
        <text x={CELL.x + CELL.w / 2} y={CELL.y + 142} textAnchor="middle" className="fig-note">
          Na⁺/K⁺-ATPase hält den Gradienten
        </text>

        {/* Pfeile nach innen, von links */}
        <line x1="196" y1="170" x2={CELL.x - 6} y2="170" stroke="var(--fig-ven)" strokeWidth="2.6" markerEnd="url(#k-in)" />
        <text x="190" y="152" textAnchor="end" className="fig-label">
          K⁺ in die Zelle
        </text>
        {IN.map((t, i) => (
          <text key={t} x="190" y={192 + i * 19} textAnchor="end" className="fig-note">
            {t}
          </text>
        ))}

        {/* Pfeile nach außen, nach rechts */}
        <line x1={CELL.x + CELL.w + 6} y1="170" x2="504" y2="170" stroke="var(--fig-art)" strokeWidth="2.6" markerEnd="url(#k-out)" />
        <text x="510" y="152" className="fig-label">
          K⁺ aus der Zelle
        </text>
        {OUT.map((t, i) => (
          <text key={t} x="510" y={192 + i * 19} className="fig-note">
            {t}
          </text>
        ))}

        {/* Zufuhr und Ausscheidung */}
        <text x="24" y="368" className="fig-note">
          Zufuhr 60–100 mmol/Tag
        </text>
        <line x1="24" y1="352" x2="24" y2="330" stroke="var(--fig-cond)" strokeWidth="2.4" />
        <text x={W - 24} y="368" textAnchor="end" className="fig-note">
          renale Ausscheidung 90 % · Stuhl 10 %
        </text>
        <line x1={W - 24} y1="330" x2={W - 24} y2="352" stroke="var(--fig-cond)" strokeWidth="2.4" />
        <text x={W / 2} y="404" textAnchor="middle" className="fig-note">
          Die Verteilung ändert sich in Minuten, die Bilanz über Stunden bis Tage: Verschiebung behandeln heißt nicht Bestand ausgleichen.
        </text>
      </svg>
    </Figure>
  )
}
