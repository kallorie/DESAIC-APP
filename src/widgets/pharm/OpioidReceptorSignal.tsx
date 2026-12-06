import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Zelluläre Wirkung des Opioidrezeptors: präsynaptische Hemmung des
 * Calciumeinstroms mit verminderter Transmitterfreisetzung, postsynaptische
 * Hyperpolarisation über Kaliumkanäle, dazu die Hemmung der Adenylatzyklase.
 */

const W = 720
const H = 400

export default function OpioidReceptorSignal(props: FigureProps) {
  return (
    <Figure title="Opioidrezeptor und Signalweg" {...props}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="chart"
        role="img"
        aria-label="Schema des Opioidrezeptors mit Hemmung des Calciumeinstroms, Aktivierung von Kaliumkanälen und Hemmung der Adenylatzyklase"
      >
        <defs>
          <marker id="or-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
            <path d="M0,0 L7,3.5 L0,7 Z" fill="var(--fig-line)" />
          </marker>
          <marker id="or-block" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
            <line x1="4" y1="0.5" x2="4" y2="7.5" stroke="var(--fig-art)" strokeWidth="2" />
          </marker>
        </defs>

        {/* Präsynaptische Endigung */}
        <path
          d="M60 36 L60 120 C60 158 92 176 134 176 L286 176 C328 176 360 158 360 120 L360 36 Z"
          fill="var(--fig-tissue)"
          stroke="var(--fig-line)"
          strokeWidth="1.6"
        />
        <text x="76" y="58" className="fig-label">
          präsynaptisch
        </text>
        <text x="76" y="74" className="fig-note">
          nozizeptive Afferenz
        </text>

        {/* Vesikel mit Glutamat und Substanz P */}
        {[[150, 120], [196, 104], [242, 122], [284, 102]].map(([cx, cy]) => (
          <circle key={cx} cx={cx} cy={cy} r="12" fill="var(--surface)" stroke="var(--fig-cond)" strokeWidth="2" />
        ))}
        <text x="150" y="88" textAnchor="middle" className="fig-note">
          Glutamat, Substanz P
        </text>

        {/* Präsynaptischer Opioidrezeptor */}
        <g>
          <rect x="96" y="166" width="34" height="20" rx="5" fill="var(--fig-ven)" />
          <text x="113" y="158" textAnchor="middle" className="fig-label">
            μ
          </text>
        </g>

        {/* Calciumkanal mit Blockade */}
        <rect x="248" y="166" width="30" height="20" rx="5" fill="var(--surface)" stroke="var(--fig-line)" strokeWidth="1.6" />
        <text x="263" y="152" textAnchor="middle" className="fig-note">
          Ca²⁺
        </text>
        <line x1="150" y1="186" x2="246" y2="186" stroke="var(--fig-art)" strokeWidth="2.2" markerEnd="url(#or-block)" />
        <text x="196" y="204" textAnchor="middle" className="fig-value">
          Ca²⁺-Einstrom ↓
        </text>

        {/* Synaptischer Spalt */}
        <text x="420" y="196" className="fig-note">
          verminderte Transmitterfreisetzung
        </text>
        <g stroke="var(--fig-line)" strokeWidth="1.6" markerEnd="url(#or-arrow)">
          <line x1="300" y1="188" x2="320" y2="226" />
        </g>
        {[[318, 212], [340, 220]].map(([cx, cy]) => (
          <circle key={cx} cx={cx} cy={cy} r="4.5" fill="var(--fig-cond)" />
        ))}

        {/* Postsynaptisches Neuron */}
        <path d="M60 240 L660 240 L660 352 L60 352 Z" fill="var(--fig-muscle)" stroke="var(--fig-line)" strokeWidth="1.6" />
        <text x="76" y="266" className="fig-label">
          postsynaptisches Neuron
        </text>
        <text x="76" y="282" className="fig-note">
          Hinterhorn des Rückenmarks
        </text>

        {/* Postsynaptischer Rezeptor */}
        <rect x="300" y="230" width="34" height="20" rx="5" fill="var(--fig-ven)" />
        <text x="317" y="222" textAnchor="middle" className="fig-label">
          μ
        </text>

        {/* Kaliumkanal */}
        <rect x="420" y="230" width="30" height="20" rx="5" fill="var(--surface)" stroke="var(--fig-line)" strokeWidth="1.6" />
        <text x="435" y="222" textAnchor="middle" className="fig-note">
          K⁺
        </text>
        <g stroke="var(--fig-ven)" strokeWidth="2.2" markerEnd="url(#or-arrow)">
          <line x1="435" y1="256" x2="435" y2="228" />
        </g>
        <text x="470" y="238" className="fig-value">
          K⁺-Ausstrom ↑ · Hyperpolarisation
        </text>

        {/* G-Protein und Adenylatzyklase */}
        <g>
          <ellipse cx="317" cy="276" rx="30" ry="15" fill="var(--surface)" stroke="var(--fig-line)" strokeWidth="1.4" />
          <text x="317" y="281" textAnchor="middle" className="fig-note">
            Gα i/o
          </text>
          <line x1="317" y1="252" x2="317" y2="260" stroke="var(--fig-line)" strokeWidth="1.4" markerEnd="url(#or-arrow)" />
          <line x1="347" y1="282" x2="404" y2="300" stroke="var(--fig-art)" strokeWidth="2.2" markerEnd="url(#or-block)" />
          <rect x="408" y="288" width="104" height="24" rx="6" fill="var(--surface)" stroke="var(--fig-line)" strokeWidth="1.4" />
          <text x="460" y="304" textAnchor="middle" className="fig-note">
            Adenylatzyklase
          </text>
          <text x="530" y="304" className="fig-value">
            cAMP ↓
          </text>
        </g>

        <text x="76" y="334" className="fig-note">
          Netto: weniger Transmitter präsynaptisch, geringere Erregbarkeit postsynaptisch, damit Hemmung der nozizeptiven Fortleitung.
        </text>
        <text x={W - 10} y={H - 10} textAnchor="end" className="fig-note">
          μ, κ, δ und NOP sind G-Protein-gekoppelte Rezeptoren mit sieben Transmembrandomänen.
        </text>
      </svg>
    </Figure>
  )
}
