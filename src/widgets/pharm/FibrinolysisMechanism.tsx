import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Fibrinolytika aktivieren Plasminogen zu Plasmin, das Fibrin zu
 * Spaltprodukten (D-Dimere) abbaut und so den Thrombus auflöst. Tranexamsäure
 * wirkt umgekehrt antifibrinolytisch, indem sie die Lysin-Bindungsstelle des
 * Plasminogens blockiert und dessen Anlagerung an Fibrin verhindert.
 */

const W = 720
const H = 250

export default function FibrinolysisMechanism(props: FigureProps) {
  return (
    <Figure title="Fibrinolyse und ihre Hemmung" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Aktivierung von Plasminogen zu Plasmin und Fibrinabbau">
        <defs>
          <marker id="fib-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="var(--fig-line)" />
          </marker>
        </defs>

        <rect x={40} y={90} width={150} height={48} rx={10} fill="var(--surface)" stroke="var(--fig-ven)" strokeWidth={1.4} />
        <text x={115} y={119} textAnchor="middle" className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          Plasminogen
        </text>

        <line x1={190} y1={114} x2={290} y2={114} stroke="var(--fig-line)" strokeWidth={1.4} markerEnd="url(#fib-arrow)" />
        <text x={240} y={104} textAnchor="middle" className="fig-value" style={{ fill: 'var(--brand)', fontSize: 10.5 }}>
          t-PA
        </text>
        <text x={240} y={136} textAnchor="middle" className="fig-note" style={{ fontSize: 9.5 }}>
          Alteplase
        </text>

        <rect x={290} y={90} width={130} height={48} rx={10} fill="var(--brand-soft)" stroke="var(--brand)" strokeWidth={1.4} />
        <text x={355} y={119} textAnchor="middle" className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          Plasmin
        </text>

        <line x1={420} y1={114} x2={520} y2={114} stroke="var(--fig-line)" strokeWidth={1.4} markerEnd="url(#fib-arrow)" />
        <rect x={520} y={90} width={160} height={48} rx={10} fill="var(--surface)" stroke="var(--fig-cond)" strokeWidth={1.4} />
        <text x={600} y={113} textAnchor="middle" className="fig-value" style={{ fill: 'var(--text)', fontSize: 11.5 }}>
          Fibrin → Spaltprodukte
        </text>
        <text x={600} y={130} textAnchor="middle" className="fig-note" style={{ fontSize: 10 }}>
          D-Dimere
        </text>

        {/* Tranexamsäure-Block */}
        <line x1={95} y1={90} x2={135} y2={70} stroke="var(--bad)" strokeWidth={3} />
        <text x={40} y={56} className="fig-value" style={{ fill: 'var(--bad)', fontSize: 11.5 }}>
          Tranexamsäure
        </text>
        <text x={40} y={198} className="fig-note" style={{ fontSize: 10.5 }}>
          blockiert die Lysin-Bindungsstelle des Plasminogens und hemmt so die Fibrinolyse (antifibrinolytisch).
        </text>
      </svg>
    </Figure>
  )
}
