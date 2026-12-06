import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Bilirubin entsteht aus dem Häm abgebauter Erythrozyten. Unkonjugiert ist es
 * lipophil und albumingebunden, nach der Glucuronidierung wasserlöslich und
 * mit der Galle ausscheidbar. Der Weg erklärt, an welcher Stelle ein Ikterus
 * seinen Ursprung hat.
 */

const W = 700
const H = 300

const STEPS = [
  { x: 20, label: 'Häm', sub: 'aus Erythrozyten', fill: 'var(--fig-art)' },
  { x: 160, label: 'unkonjugiert', sub: 'indirekt, lipophil, an Albumin', fill: 'var(--warn)' },
  { x: 320, label: 'konjugiert', sub: 'direkt, wasserlöslich (Glucuronid)', fill: 'var(--fig-cond)' },
  { x: 480, label: 'Urobilinogen', sub: 'im Darm durch Bakterien', fill: 'var(--fig-ven)' },
]

export default function BilirubinPathway(props: FigureProps) {
  return (
    <Figure title="Bilirubinstoffwechsel" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Weg des Bilirubins vom Häm bis zur Ausscheidung">
        <text x={16} y={26} className="fig-label">
          Vom Häm zum Gallenfarbstoff und zur Ausscheidung
        </text>

        <defs>
          <marker id="biliArrow" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="var(--fig-line)" />
          </marker>
        </defs>

        {STEPS.map((s, i) => (
          <g key={s.label} transform={`translate(${s.x} 70)`}>
            <rect x={0} y={0} width={140} height={64} rx={8} style={{ fill: s.fill }} opacity={0.18} stroke="var(--fig-line)" />
            <text x={70} y={28} textAnchor="middle" className="fig-value">
              {s.label}
            </text>
            <text x={70} y={48} textAnchor="middle" className="fig-note">
              {s.sub}
            </text>
            {i < STEPS.length - 1 && (
              <line x1={140} y1={32} x2={STEPS[i + 1].x - s.x} y2={32} stroke="var(--fig-line)" strokeWidth={1.4} markerEnd="url(#biliArrow)" />
            )}
          </g>
        ))}

        {/* Leber-Marker über der Konjugation */}
        <text x={390} y={56} textAnchor="middle" className="fig-note" style={{ fill: 'var(--fig-art)' }}>
          Leber: UDP-Glucuronyltransferase
        </text>

        {/* Verzweigung am Urobilinogen */}
        <line x1={550} y1={134} x2={550} y2={170} stroke="var(--fig-line)" strokeWidth={1} />
        <line x1={420} y1={170} x2={660} y2={170} stroke="var(--fig-line)" strokeWidth={1} />

        <g transform="translate(360 180)">
          <rect x={0} y={0} width={150} height={56} rx={8} style={{ fill: 'var(--fig-ven)' }} opacity={0.12} stroke="var(--fig-line)" />
          <text x={75} y={24} textAnchor="middle" className="fig-value">
            Stercobilin
          </text>
          <text x={75} y={42} textAnchor="middle" className="fig-note">
            Stuhl, braune Farbe
          </text>
          <line x1={75} y1={-10} x2={75} y2={0} stroke="var(--fig-line)" strokeWidth={1} markerEnd="url(#biliArrow)" />
        </g>
        <g transform="translate(540 180)">
          <rect x={0} y={0} width={150} height={56} rx={8} style={{ fill: 'var(--fig-cond)' }} opacity={0.18} stroke="var(--fig-line)" />
          <text x={75} y={24} textAnchor="middle" className="fig-value">
            Urobilin
          </text>
          <text x={75} y={42} textAnchor="middle" className="fig-note">
            Urin, nach Rückresorption
          </text>
          <line x1={75} y1={-10} x2={75} y2={0} stroke="var(--fig-line)" strokeWidth={1} markerEnd="url(#biliArrow)" />
        </g>

        <text x={16} y={270} className="fig-note">
          Ein kleiner Teil des Urobilinogens wird enterohepatisch rückresorbiert und renal ausgeschieden.
        </text>
        <text x={16} y={288} className="fig-note">
          Sichtbarer Ikterus ab etwa 2 mg/dl an den Skleren, ab 3 mg/dl an der Haut.
        </text>
      </svg>
    </Figure>
  )
}
