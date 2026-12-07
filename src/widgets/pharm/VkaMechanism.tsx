import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Vitamin-K-Antagonisten hemmen die Vitamin-K-Epoxid-Reduktase (VKORC1) und
 * unterbrechen damit die Regeneration des reduzierten Vitamin K. Ohne dieses
 * Kofaktor bleibt die γ-Carboxylierung der Faktoren II, VII, IX und X sowie der
 * Proteine C und S aus; die Faktoren werden funktionsunfähig gebildet.
 */

const W = 720
const H = 300

export default function VkaMechanism(props: FigureProps) {
  return (
    <Figure title="Vitamin-K-Zyklus und VKA-Wirkung" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Hemmung des Vitamin-K-Zyklus durch Vitamin-K-Antagonisten">
        <defs>
          <marker id="vka-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="var(--fig-line)" />
          </marker>
        </defs>

        {/* Zyklus */}
        <rect x={60} y={60} width={180} height={50} rx={10} fill="var(--surface)" stroke="var(--fig-ven)" strokeWidth={1.4} />
        <text x={150} y={82} textAnchor="middle" className="fig-value" style={{ fill: 'var(--text)', fontSize: 11.5 }}>
          Vitamin K (reduziert)
        </text>
        <text x={150} y={99} textAnchor="middle" className="fig-note" style={{ fontSize: 10 }}>
          Kofaktor der Carboxylase
        </text>

        <rect x={60} y={200} width={180} height={50} rx={10} fill="var(--surface)" stroke="var(--fig-cond)" strokeWidth={1.4} />
        <text x={150} y={222} textAnchor="middle" className="fig-value" style={{ fill: 'var(--text)', fontSize: 11.5 }}>
          Vitamin-K-Epoxid
        </text>
        <text x={150} y={239} textAnchor="middle" className="fig-note" style={{ fontSize: 10 }}>
          oxidierte Form
        </text>

        {/* Pfeil oben nach rechts: Carboxylierung */}
        <path d={`M240,80 C360,80 360,80 440,80`} fill="none" stroke="var(--fig-line)" strokeWidth={1.4} markerEnd="url(#vka-arrow)" />
        <text x={300} y={70} className="fig-note" style={{ fontSize: 10.5 }}>
          γ-Carboxylierung
        </text>

        {/* Faktoren-Box */}
        <rect x={450} y={55} width={220} height={120} rx={10} fill="var(--brand-soft)" stroke="var(--brand)" strokeWidth={1.4} />
        <text x={560} y={80} textAnchor="middle" className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          funktionsfähige Faktoren
        </text>
        <text x={560} y={104} textAnchor="middle" className="fig-value" style={{ fill: 'var(--brand)', fontSize: 13 }}>
          II · VII · IX · X
        </text>
        <text x={560} y={128} textAnchor="middle" className="fig-note" style={{ fontSize: 10.5 }}>
          Antikoagulanzien
        </text>
        <text x={560} y={146} textAnchor="middle" className="fig-note" style={{ fontSize: 10.5 }}>
          Protein C · Protein S
        </text>

        {/* Rückweg: VKORC1 */}
        <path d={`M150,200 L150,110`} fill="none" stroke="var(--fig-line)" strokeWidth={1.4} markerEnd="url(#vka-arrow)" />
        <text x={168} y={162} className="fig-value" style={{ fill: 'var(--text)', fontSize: 11 }}>
          VKORC1
        </text>

        {/* VKA-Block */}
        <line x1={110} y1={155} x2={190} y2={155} stroke="var(--bad)" strokeWidth={3} />
        <text x={290} y={200} className="fig-value" style={{ fill: 'var(--bad)', fontSize: 12 }}>
          VKA blockiert VKORC1
        </text>
        <text x={290} y={220} className="fig-note" style={{ fontSize: 10.5 }}>
          Phenprocoumon, Warfarin
        </text>
        <text x={290} y={238} className="fig-note" style={{ fontSize: 10.5 }}>
          → reduziertes Vitamin K fehlt
        </text>
      </svg>
    </Figure>
  )
}
