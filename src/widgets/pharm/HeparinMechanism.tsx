import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Heparin wirkt indirekt: Es bindet an Antithrombin und beschleunigt dessen
 * Hemmung der Gerinnungsfaktoren um ein Vielfaches. Langes unfraktioniertes
 * Heparin umschließt Antithrombin und Thrombin (IIa) gemeinsam und hemmt beide;
 * die kurzen niedermolekularen Heparine und Fondaparinux erreichen nur die
 * Hemmung von Faktor Xa.
 */

const W = 720
const H = 300

export default function HeparinMechanism(props: FigureProps) {
  return (
    <Figure title="Heparin: Antithrombin-vermittelte Hemmung" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Wirkmechanismus von unfraktioniertem und niedermolekularem Heparin über Antithrombin">
        {/* UFH-Panel */}
        <text x={16} y={28} className="fig-value" style={{ fill: 'var(--text)', fontSize: 13 }}>
          Unfraktioniertes Heparin (lang)
        </text>
        <text x={16} y={48} className="fig-note" style={{ fontSize: 11 }}>
          hemmt IIa und Xa gleich stark
        </text>
        <rect x={40} y={70} width={340} height={30} rx={15} fill="none" stroke="var(--fig-cond)" strokeWidth={3} />
        <text x={210} y={90} textAnchor="middle" className="fig-value" style={{ fill: 'var(--fig-cond)', fontSize: 11 }}>
          lange Heparinkette
        </text>
        <circle cx={120} cy={85} r={26} fill="var(--brand-soft)" stroke="var(--brand)" strokeWidth={1.4} />
        <text x={120} y={89} textAnchor="middle" className="fig-value" style={{ fill: 'var(--text)', fontSize: 11 }}>
          AT
        </text>
        <circle cx={300} cy={85} r={26} fill="var(--surface)" stroke="var(--bad)" strokeWidth={1.4} />
        <text x={300} y={89} textAnchor="middle" className="fig-value" style={{ fill: 'var(--bad)', fontSize: 11 }}>
          IIa
        </text>
        <text x={430} y={82} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          Ternärkomplex
        </text>
        <text x={430} y={100} className="fig-note" style={{ fontSize: 11 }}>
          AT + Heparin + Thrombin → IIa gehemmt
        </text>

        {/* NMH-Panel */}
        <line x1={16} y1={140} x2={W - 16} y2={140} stroke="var(--fig-line)" strokeWidth={0.4} />
        <text x={16} y={172} className="fig-value" style={{ fill: 'var(--text)', fontSize: 13 }}>
          NMH / Fondaparinux (kurz)
        </text>
        <text x={16} y={192} className="fig-note" style={{ fontSize: 11 }}>
          hemmen vorwiegend bzw. nur Xa
        </text>
        <rect x={40} y={214} width={170} height={28} rx={14} fill="none" stroke="var(--fig-cond)" strokeWidth={3} />
        <text x={150} y={233} textAnchor="middle" className="fig-value" style={{ fill: 'var(--fig-cond)', fontSize: 10.5 }}>
          kurze Kette
        </text>
        <circle cx={78} cy={228} r={24} fill="var(--brand-soft)" stroke="var(--brand)" strokeWidth={1.4} />
        <text x={78} y={232} textAnchor="middle" className="fig-value" style={{ fill: 'var(--text)', fontSize: 11 }}>
          AT
        </text>
        <circle cx={300} cy={228} r={24} fill="var(--surface)" stroke="var(--fig-ven)" strokeWidth={1.4} />
        <text x={300} y={232} textAnchor="middle" className="fig-value" style={{ fill: 'var(--fig-ven)', fontSize: 11 }}>
          Xa
        </text>
        <text x={430} y={224} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          nur Xa erreichbar
        </text>
        <text x={430} y={242} className="fig-note" style={{ fontSize: 11 }}>
          Kette zu kurz, um IIa zu überbrücken
        </text>
      </svg>
    </Figure>
  )
}
