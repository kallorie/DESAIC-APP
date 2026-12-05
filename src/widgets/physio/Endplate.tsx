import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Schema der motorischen Endplatte: Nervenendigung mit Vesikeln, synaptischer
 * Spalt, postsynaptische Faltung mit nikotinergen Rezeptoren und
 * Acetylcholinesterase.
 *
 * Die Beschriftungen stehen in zwei Spalten links und rechts der Zeichnung,
 * damit keine Hinweislinie durch das Objekt läuft.
 */

const W = 720
const H = 400

/** Nervenendigung von x0 bis x1. */
const X0 = 220
const X1 = 500

const LEFT = 16
const RIGHT = 566

export default function Endplate(props: FigureProps) {
  const receptors = [252, 292, 332, 372, 412, 452]
  return (
    <Figure title="Motorische Endplatte" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Schema der motorischen Endplatte mit Vesikeln, synaptischem Spalt und nikotinergen Rezeptoren">
        <defs>
          <marker id="ep-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
            <path d="M0,0 L7,3.5 L0,7 Z" fill="var(--fig-art)" />
          </marker>
        </defs>

        {/* Axon mit Endigung */}
        <path
          d={`M${X0} 30 L${X0} 110 C${X0} 150 ${X0 + 30} 168 ${X0 + 70} 168 L${X1 - 70} 168 C${X1 - 30} 168 ${X1} 150 ${X1} 110 L${X1} 30 Z`}
          fill="var(--fig-tissue)"
          stroke="var(--fig-line)"
          strokeWidth="1.6"
        />

        {/* Vesikel */}
        {[
          [262, 86], [304, 70], [346, 94], [388, 72], [430, 90], [462, 66], [320, 128], [396, 130], [286, 120],
        ].map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="11" fill="var(--surface)" stroke="var(--fig-cond)" strokeWidth="2" />
        ))}
        {/* Verschmelzendes Vesikel an der aktiven Zone */}
        <path d="M349 158 a11 11 0 0 1 22 0" fill="var(--surface)" stroke="var(--fig-cond)" strokeWidth="2" />

        {/* Calciumeinstrom */}
        <g stroke="var(--fig-art)" strokeWidth="2.2" markerEnd="url(#ep-arrow)">
          <line x1="262" y1="196" x2="262" y2="170" />
          <line x1="458" y1="196" x2="458" y2="170" />
        </g>
        <text x="262" y="212" textAnchor="middle" className="fig-note">
          Ca²⁺
        </text>
        <text x="458" y="212" textAnchor="middle" className="fig-note">
          Ca²⁺
        </text>

        {/* Transmitter im Spalt */}
        {[[350, 196], [370, 208], [330, 210], [386, 192], [312, 196]].map(([cx, cy]) => (
          <circle key={`t${cx}`} cx={cx} cy={cy} r="4.5" fill="var(--fig-cond)" />
        ))}

        {/* Acetylcholinesterase im Spalt */}
        <path d="M418 214 l-9 -15 l18 0 z" fill="var(--fig-art)" />

        {/* Muskelmembran mit Faltung */}
        <path d={`M${X0 - 40} 228 L${X1 + 16} 228 L${X1 + 16} 318 L${X0 - 40} 318 Z`} fill="var(--fig-muscle)" stroke="var(--fig-line)" strokeWidth="1.6" />
        {receptors.map((cx) => (
          <g key={cx}>
            <path d={`M${cx - 11} 228 L${cx - 6} 282 L${cx + 6} 282 L${cx + 11} 228`} fill="var(--surface)" stroke="var(--fig-line)" strokeWidth="1.4" />
            <circle cx={cx - 11} cy="228" r="5" fill="var(--fig-ven)" />
            <circle cx={cx + 11} cy="228" r="5" fill="var(--fig-ven)" />
          </g>
        ))}
        <text x={X0 - 28} y="308" className="fig-label">
          Muskelfaser
        </text>

        {/* Beschriftungen links */}
        <g>
          <line x1={LEFT + 150} x2={X0} y1="56" y2="70" stroke="var(--fig-line)" strokeWidth="1" />
          <text x={LEFT} y="52" className="fig-label">
            Aktionspotenzial
          </text>
          <text x={LEFT} y="68" className="fig-note">
            öffnet Ca²⁺-Kanäle
          </text>

          <line x1={LEFT + 130} x2="300" y1="192" y2="200" stroke="var(--fig-line)" strokeWidth="1" />
          <text x={LEFT} y="188" className="fig-label">
            synaptischer Spalt
          </text>
          <text x={LEFT} y="204" className="fig-note">
            etwa 50 nm breit
          </text>

          <line x1={LEFT + 150} x2={X0 - 20} y1="286" y2="268" stroke="var(--fig-line)" strokeWidth="1" />
          <text x={LEFT} y="282" className="fig-label">
            postsynaptische Faltung
          </text>
          <text x={LEFT} y="298" className="fig-note">
            vergrößert die Rezeptorfläche
          </text>
        </g>

        {/* Beschriftungen rechts */}
        <g>
          <line x1={RIGHT - 8} x2="462" y1="72" y2="70" stroke="var(--fig-line)" strokeWidth="1" />
          <text x={RIGHT} y="68" className="fig-label">
            Vesikel mit Acetylcholin
          </text>
          <text x={RIGHT} y="84" className="fig-note">
            etwa 10 000 Moleküle je Quant
          </text>

          <line x1={RIGHT - 8} x2="424" y1="196" y2="204" stroke="var(--fig-line)" strokeWidth="1" />
          <text x={RIGHT} y="192" className="fig-label">
            Acetylcholinesterase
          </text>
          <text x={RIGHT} y="208" className="fig-note">
            spaltet ACh in Millisekunden
          </text>

          <line x1={RIGHT - 8} x2="470" y1="266" y2="250" stroke="var(--fig-line)" strokeWidth="1" />
          <text x={RIGHT} y="262" className="fig-label">
            nikotinerger Rezeptor
          </text>
          <text x={RIGHT} y="278" className="fig-note">
            2 α, β, δ, ε
          </text>
          <text x={RIGHT} y="292" className="fig-note">
            öffnet erst bei zwei besetzten α
          </text>
        </g>

        <text x={W / 2} y="366" textAnchor="middle" className="fig-note">
          Ein Aktionspotenzial setzt etwa 200 Quanten frei, ein Vielfaches der zur Auslösung nötigen Menge.
        </text>
      </svg>
    </Figure>
  )
}
