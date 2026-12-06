import Figure, { type FigureProps } from '../../components/Figure'
import { BIOTRANSFORMATION } from './models/leber'

/**
 * Biotransformation macht lipophile Stoffe ausscheidbar. Phase I führt eine
 * reaktive Gruppe ein, Phase II koppelt einen wasserlöslichen Rest an. Nicht
 * jeder Stoff durchläuft beide Phasen, und Phase I kann aktive Metaboliten
 * erzeugen.
 */

const W = 700
const H = 310

export default function Biotransformation(props: FigureProps) {
  return (
    <Figure title="Biotransformation in zwei Phasen" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Phase I und Phase II der Biotransformation">
        <text x={16} y={26} className="fig-label">
          Vom lipophilen Molekül zum ausscheidbaren Konjugat
        </text>

        {/* Ausgangsstoff */}
        <g transform="translate(20 70)">
          <rect x={0} y={0} width={120} height={70} rx={8} style={{ fill: 'var(--fig-tissue)' }} opacity={0.3} stroke="var(--fig-line)" />
          <text x={60} y={30} textAnchor="middle" className="fig-value">
            lipophiler
          </text>
          <text x={60} y={48} textAnchor="middle" className="fig-value">
            Stoff
          </text>
        </g>

        {/* Phase I */}
        <g transform="translate(180 50)">
          <rect x={0} y={0} width={150} height={190} rx={8} style={{ fill: 'var(--fig-art)' }} opacity={0.12} stroke="var(--fig-art)" />
          <text x={75} y={26} textAnchor="middle" className="fig-value" style={{ fill: 'var(--fig-art)' }}>
            Phase I
          </text>
          <text x={75} y={44} textAnchor="middle" className="fig-note">
            Funktionalisierung
          </text>
          {BIOTRANSFORMATION.phase1.reaktionen.map((r, i) => (
            <text key={r} x={14} y={74 + i * 22} className="fig-note">
              · {r}
            </text>
          ))}
          <text x={14} y={152} className="fig-note">
            reaktive Gruppe (–OH, –NH₂)
          </text>
          <text x={14} y={172} className="fig-note">
            oft aktiver Metabolit
          </text>
        </g>

        {/* Phase II */}
        <g transform="translate(372 50)">
          <rect x={0} y={0} width={150} height={190} rx={8} style={{ fill: 'var(--fig-cond)' }} opacity={0.18} stroke="var(--fig-line)" />
          <text x={75} y={26} textAnchor="middle" className="fig-value" style={{ fill: 'var(--warn)' }}>
            Phase II
          </text>
          <text x={75} y={44} textAnchor="middle" className="fig-note">
            Konjugation
          </text>
          {BIOTRANSFORMATION.phase2.reaktionen.map((r, i) => (
            <text key={r} x={14} y={74 + i * 22} className="fig-note">
              · {r}
            </text>
          ))}
          <text x={14} y={172} className="fig-note">
            wasserlöslich, inaktiv
          </text>
        </g>

        {/* Ausscheidung */}
        <g transform="translate(560 70)">
          <rect x={0} y={0} width={120} height={70} rx={8} style={{ fill: 'var(--fig-ven)' }} opacity={0.18} stroke="var(--fig-line)" />
          <text x={60} y={30} textAnchor="middle" className="fig-value">
            Galle und
          </text>
          <text x={60} y={48} textAnchor="middle" className="fig-value">
            Niere
          </text>
        </g>

        {/* Pfeile */}
        <defs>
          <marker id="btArrow" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="var(--fig-line)" />
          </marker>
        </defs>
        {[150, 342, 534].map((x) => (
          <line key={x} x1={x} y1={105} x2={x + 26} y2={105} stroke="var(--fig-line)" strokeWidth={1.4} markerEnd="url(#btArrow)" />
        ))}

        {/* Bypass-Pfeil: direkt Phase II */}
        <path d="M240 240 q130 40 220 0" fill="none" stroke="var(--fig-line)" strokeWidth={1} strokeDasharray="4 4" markerEnd="url(#btArrow)" />
        <text x={350} y={286} textAnchor="middle" className="fig-note">
          manche Stoffe gehen direkt in Phase II
        </text>
      </svg>
    </Figure>
  )
}
