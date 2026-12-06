import Figure, { type FigureProps } from '../../components/Figure'
import { de } from './lib/scale'
import { ENTEROHEPATIC } from './models/leber'

/**
 * Gallensäuren werden in der Leber gebildet, mit der Galle in den Darm
 * abgegeben und im terminalen Ileum zu 95 % rückresorbiert. Dieser Kreislauf
 * erhält einen kleinen Pool und erklärt, warum eine Ileumresektion oder ein
 * Gallensäurenbinder die Fettverdauung stört.
 */

const W = 700
const H = 300

export default function Enterohepatic(props: FigureProps) {
  const loss = Math.round((1 - ENTEROHEPATIC.reabsorption) * 100)
  return (
    <Figure title="Enterohepatischer Kreislauf der Gallensäuren" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Kreislauf der Gallensäuren zwischen Leber und Darm">
        <text x={16} y={26} className="fig-label">
          Bildung, Ausscheidung und Rückresorption der Gallensäuren
        </text>

        <defs>
          <marker id="ehArrow" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="var(--fig-cond)" />
          </marker>
          <marker id="ehLoss" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="var(--fig-note)" />
          </marker>
        </defs>

        {/* Leber */}
        <g transform="translate(90 90)">
          <path d="M0 20 q90 -30 150 0 q-10 60 -150 50 q-40 -10 0 -50 Z" style={{ fill: 'var(--fig-tissue)' }} opacity={0.3} stroke="var(--fig-line)" />
          <text x={75} y={40} textAnchor="middle" className="fig-value">
            Leber
          </text>
          <text x={75} y={58} textAnchor="middle" className="fig-note">
            Synthese aus Cholesterin
          </text>
        </g>

        {/* Darm */}
        <g transform="translate(440 90)">
          <rect x={0} y={10} width={170} height={64} rx={30} style={{ fill: 'var(--warn)' }} opacity={0.14} stroke="var(--fig-line)" />
          <text x={85} y={38} textAnchor="middle" className="fig-value">
            Dünndarm
          </text>
          <text x={85} y={56} textAnchor="middle" className="fig-note">
            Fettverdauung, Mizellen
          </text>
        </g>

        {/* Galle hin (oben) */}
        <path d="M250 110 q130 -40 200 0" fill="none" stroke="var(--fig-cond)" strokeWidth={6} markerEnd="url(#ehArrow)" opacity={0.8} />
        <text x={350} y={74} textAnchor="middle" className="fig-note" style={{ fill: 'var(--warn)' }}>
          Galle · {de(ENTEROHEPATIC.dailySecretion, 0)} g/Tag
        </text>

        {/* Rückresorption zurück (unten) via Pfortader */}
        <path d="M450 150 q-130 60 -200 0" fill="none" stroke="var(--fig-ven)" strokeWidth={6} markerEnd="url(#ehArrow)" opacity={0.7} />
        <text x={350} y={210} textAnchor="middle" className="fig-note" style={{ fill: 'var(--fig-ven)' }}>
          Pfortader · {de(ENTEROHEPATIC.reabsorption * 100, 0)} % rückresorbiert (terminales Ileum)
        </text>

        {/* Verlust im Stuhl */}
        <line x1={610} y1={74} x2={660} y2={74} stroke="var(--fig-note)" strokeWidth={1.4} markerEnd="url(#ehLoss)" />
        <text x={636} y={64} textAnchor="middle" className="fig-note">
          {loss} % Stuhl
        </text>

        {/* Kennzahlen */}
        <g transform="translate(16 250)">
          <text x={0} y={0} className="fig-note">
            Pool etwa {de(ENTEROHEPATIC.pool, 0)} g · {de(ENTEROHEPATIC.cyclesPerMeal, 0)} Kreisläufe je Mahlzeit · der
            Leberverlust von {loss} % wird durch Neusynthese ersetzt.
          </text>
          <text x={0} y={22} className="fig-note">
            Ileumresektion oder Colestyramin unterbrechen den Kreislauf und führen zu Fettmalabsorption.
          </text>
        </g>
      </svg>
    </Figure>
  )
}
