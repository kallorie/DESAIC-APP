import Figure, { type FigureProps } from '../../components/Figure'
import { PITUITARY_HORMONES } from './models/endokrin'

/**
 * Die Hypophyse hat zwei funktionell getrennte Lappen. Der Vorderlappen bildet
 * eigene Hormone auf Befehl hypothalamischer Releasing-Hormone; der
 * Hinterlappen speichert und sezerniert nur zwei im Hypothalamus gebildete
 * Peptide. Das erklärt, warum ADH bei Hinterlappenschäden ausfällt.
 */

const W = 700
const H = 320

export default function PituitaryAxes(props: FigureProps) {
  return (
    <Figure title="Hypophysenvorder- und -hinterlappen" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Hormone des Hypophysenvorder- und -hinterlappens">
        <text x={16} y={26} className="fig-label">
          Zwei Lappen, zwei Prinzipien
        </text>

        {/* Hypothalamus */}
        <rect x={270} y={46} width={160} height={40} rx={8} style={{ fill: 'var(--fig-tissue)' }} opacity={0.4} stroke="var(--fig-line)" />
        <text x={350} y={71} textAnchor="middle" className="fig-value">
          Hypothalamus
        </text>

        <defs>
          <marker id="pitArrow" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="var(--fig-line)" />
          </marker>
        </defs>

        {/* Verbindungen */}
        <line x1={300} y1={86} x2={210} y2={118} stroke="var(--fig-line)" strokeWidth={1.4} markerEnd="url(#pitArrow)" />
        <text x={212} y={108} textAnchor="middle" className="fig-note">
          Releasing-Hormone
        </text>
        <line x1={400} y1={86} x2={500} y2={118} stroke="var(--fig-line)" strokeWidth={1.4} markerEnd="url(#pitArrow)" />
        <text x={520} y={108} textAnchor="middle" className="fig-note">
          axonaler Transport
        </text>

        {/* Vorderlappen */}
        <g transform="translate(40 122)">
          <rect x={0} y={0} width={300} height={170} rx={10} style={{ fill: 'var(--fig-art)' }} opacity={0.1} stroke="var(--fig-art)" />
          <text x={150} y={24} textAnchor="middle" className="fig-value" style={{ fill: 'var(--fig-art)' }}>
            Vorderlappen (Adenohypophyse)
          </text>
          <text x={150} y={42} textAnchor="middle" className="fig-note">
            bildet eigene Hormone
          </text>
          {PITUITARY_HORMONES.anterior.map((h, i) => (
            <text key={h} x={20 + (i % 2) * 150} y={74 + Math.floor(i / 2) * 28} className="fig-value">
              · {h}
            </text>
          ))}
        </g>

        {/* Hinterlappen */}
        <g transform="translate(400 122)">
          <rect x={0} y={0} width={260} height={170} rx={10} style={{ fill: 'var(--fig-ven)' }} opacity={0.12} stroke="var(--fig-line)" />
          <text x={130} y={24} textAnchor="middle" className="fig-value" style={{ fill: 'var(--fig-ven)' }}>
            Hinterlappen (Neurohypophyse)
          </text>
          <text x={130} y={42} textAnchor="middle" className="fig-note">
            speichert nur, bildet nicht
          </text>
          {PITUITARY_HORMONES.posterior.map((h, i) => (
            <text key={h} x={20} y={74 + i * 28} className="fig-value">
              · {h}
            </text>
          ))}
          <text x={20} y={146} className="fig-note">
            im Hypothalamus gebildet
          </text>
        </g>
      </svg>
    </Figure>
  )
}
