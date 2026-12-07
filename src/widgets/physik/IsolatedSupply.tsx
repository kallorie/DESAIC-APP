import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Im geerdeten Netz schließt ein Patient, der eine Phase berührt, den
 * Stromkreis über die Erde. Ein Trenntransformator (IT-Netz) speist den OP
 * potenzialfrei: Der erste Isolationsfehler führt nicht zu einem Stromfluss
 * über den Patienten, sondern wird von der Isolationsüberwachung gemeldet.
 */

const W = 720
const H = 290

function Coil({ x, y }: { x: number; y: number }) {
  return <path d={`M${x} ${y} q 10 7 0 14 q 10 7 0 14 q 10 7 0 14 q 10 7 0 14`} fill="none" stroke="var(--fig-line)" strokeWidth={1.6} />
}

export default function IsolatedSupply(props: FigureProps) {
  return (
    <Figure title="Geerdetes Netz und Trenntransformator" {...props}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="chart"
        role="img"
        aria-label="Vergleich des geerdeten Netzes mit dem potenzialfreien IT-Netz"
      >
        <defs>
          <marker id="iso-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="var(--bad)" />
          </marker>
        </defs>

        {/* Links: geerdetes Netz */}
        <text x={30} y={26} className="fig-value" style={{ fill: 'var(--bad)', fontSize: 12 }}>
          geerdetes Netz
        </text>
        <line x1={60} y1={60} x2={250} y2={60} stroke="var(--fig-line)" strokeWidth={1.6} />
        <text x={40} y={64} textAnchor="end" className="fig-note" style={{ fontSize: 10 }}>
          L
        </text>
        <line x1={60} y1={110} x2={250} y2={110} stroke="var(--fig-line)" strokeWidth={1.6} />
        <text x={40} y={114} textAnchor="end" className="fig-note" style={{ fontSize: 10 }}>
          N
        </text>
        <line x1={80} y1={110} x2={80} y2={230} stroke="var(--fig-line)" strokeWidth={1.2} />
        {/* Patient */}
        <circle cx={180} cy={150} r={14} fill="var(--fig-fill)" stroke="var(--fig-line)" strokeWidth={1} />
        <line x1={180} y1={164} x2={180} y2={230} stroke="var(--fig-line)" strokeWidth={1.2} />
        <line x1={180} y1={60} x2={180} y2={136} stroke="var(--bad)" strokeWidth={2} markerEnd="url(#iso-arrow)" />
        <path d="M60 230 L200 230" stroke="var(--fig-line)" strokeWidth={1.2} />
        {[0, 1, 2].map((i) => (
          <line key={i} x1={110 + i * 6} y1={238 + i * 6} x2={150 - i * 6} y2={238 + i * 6} stroke="var(--fig-line)" strokeWidth={1.2} />
        ))}
        <text x={30} y={278} className="fig-note" style={{ fontSize: 10.5 }}>
          Berührung einer Phase: Strom über Patient zur Erde
        </text>

        {/* Rechts: IT-Netz */}
        <text x={380} y={26} className="fig-value" style={{ fill: 'var(--brand)', fontSize: 12 }}>
          Trenntransformator (IT-Netz)
        </text>
        <Coil x={400} y={60} />
        <Coil x={430} y={60} />
        <line x1={420} y1={56} x2={420} y2={124} stroke="var(--fig-line)" strokeWidth={1} />
        <line x1={440} y1={60} x2={640} y2={60} stroke="var(--fig-line)" strokeWidth={1.6} />
        <line x1={440} y1={116} x2={640} y2={116} stroke="var(--fig-line)" strokeWidth={1.6} />
        <text x={650} y={64} className="fig-note" style={{ fontSize: 10 }}>
          L1
        </text>
        <text x={650} y={120} className="fig-note" style={{ fontSize: 10 }}>
          L2
        </text>
        <circle cx={560} cy={170} r={14} fill="var(--fig-fill)" stroke="var(--fig-line)" strokeWidth={1} />
        <line x1={560} y1={60} x2={560} y2={156} stroke="var(--fig-line)" strokeWidth={1.2} strokeDasharray="4 3" />
        <line x1={560} y1={184} x2={560} y2={230} stroke="var(--fig-line)" strokeWidth={1.2} />
        {[0, 1, 2].map((i) => (
          <line key={i} x1={540 + i * 6} y1={238 + i * 6} x2={580 - i * 6} y2={238 + i * 6} stroke="var(--fig-line)" strokeWidth={1.2} />
        ))}
        <rect x={470} y={140} width={56} height={28} rx={4} fill="var(--surface)" stroke="var(--brand)" strokeWidth={1.2} />
        <text x={498} y={158} textAnchor="middle" className="fig-value" style={{ fill: 'var(--brand)', fontSize: 10 }}>
          IÜW
        </text>
        <line x1={498} y1={116} x2={498} y2={140} stroke="var(--brand)" strokeWidth={1} />
        <text x={380} y={262} className="fig-note" style={{ fontSize: 10.5 }}>
          kein geschlossener Kreis über die Erde;
        </text>
        <text x={380} y={278} className="fig-note" style={{ fontSize: 10.5 }}>
          erster Isolationsfehler → Alarm der Isolationsüberwachung (IÜW)
        </text>
      </svg>
    </Figure>
  )
}
