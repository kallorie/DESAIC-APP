import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Nach dem Bernoulli-Prinzip sinkt der statische Druck einer Strömung dort, wo
 * ihre Geschwindigkeit steigt. In einer Engstelle (Venturi) beschleunigt das
 * Fluid, und der Druckabfall kann ein zweites Fluid ansaugen (Venturi-Effekt) —
 * das Prinzip der Sauerstoffmasken mit fester Inspirationskonzentration und der
 * Jet-Ventilation.
 */

const W = 720
const H = 280

export default function BernoulliVenturi(props: FigureProps) {
  return (
    <Figure title="Bernoulli-Prinzip und Venturi-Effekt" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Druckabfall in der Engstelle eines Venturi-Rohrs">
        <defs>
          <marker id="ven-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="var(--fig-ven)" />
          </marker>
        </defs>

        {/* Venturi-Rohr: weit – eng – weit */}
        <path
          d="M40 90 L250 90 L330 125 L390 125 L470 90 L680 90 L680 190 L470 190 L390 155 L330 155 L250 190 L40 190 Z"
          fill="var(--surface)"
          stroke="var(--fig-line)"
          strokeWidth={1.4}
        />

        {/* Strömungspfeile */}
        <line x1={70} y1={140} x2={230} y2={140} stroke="var(--fig-ven)" strokeWidth={2} markerEnd="url(#ven-arrow)" />
        <line x1={338} y1={140} x2={382} y2={140} stroke="var(--fig-ven)" strokeWidth={3} markerEnd="url(#ven-arrow)" />
        <line x1={490} y1={140} x2={650} y2={140} stroke="var(--fig-ven)" strokeWidth={2} markerEnd="url(#ven-arrow)" />

        <text x={150} y={78} textAnchor="middle" className="fig-note" style={{ fontSize: 10.5 }}>
          v niedrig
        </text>
        <text x={150} y={214} textAnchor="middle" className="fig-value" style={{ fill: 'var(--text)', fontSize: 11 }}>
          Druck hoch
        </text>
        <text x={360} y={112} textAnchor="middle" className="fig-note" style={{ fontSize: 10.5 }}>
          v hoch
        </text>
        <text x={360} y={214} textAnchor="middle" className="fig-value" style={{ fill: 'var(--bad)', fontSize: 11 }}>
          Druck niedrig
        </text>
        <text x={580} y={78} textAnchor="middle" className="fig-note" style={{ fontSize: 10.5 }}>
          v niedrig
        </text>

        {/* Ansaugung */}
        <line x1={360} y1={200} x2={360} y2={158} stroke="var(--violet)" strokeWidth={2} markerEnd="url(#ven-arrow)" />
        <text x={360} y={238} textAnchor="middle" className="fig-value" style={{ fill: 'var(--violet)', fontSize: 11 }}>
          zweites Fluid angesaugt
        </text>

        <text x={40} y={30} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          p + ½ρv² = konstant (Bernoulli)
        </text>
      </svg>
    </Figure>
  )
}
