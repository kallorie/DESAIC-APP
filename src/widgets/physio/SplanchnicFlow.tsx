import Figure, { type FigureProps } from '../../components/Figure'
import { de } from './lib/scale'
import { SPLANCHNIC } from './models/leber'

/**
 * Der Splanchnikuskreislauf nimmt ein Viertel des Herzzeitvolumens auf und
 * dient zugleich als Blutreservoir. Bei Sympathikusaktivierung oder im Schock
 * verlagert sich das Blut nach zentral, was die Darmbarriere gefährdet.
 */

const W = 700
const H = 280
const BARS = [
  { label: 'Anteil am Herzzeitvolumen', value: SPLANCHNIC.flowShare, color: 'var(--fig-art)' },
  { label: 'Anteil am Sauerstoffverbrauch', value: SPLANCHNIC.oxygenShare, color: 'var(--fig-ven)' },
  { label: 'mobilisierbares Blutreservoir', value: SPLANCHNIC.volumeReservoir, color: 'var(--violet)' },
]
const BAR_X = 300
const BAR_W = 340

export default function SplanchnicFlow(props: FigureProps) {
  return (
    <Figure title="Splanchnikuskreislauf als Reservoir" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Anteile des Splanchnikuskreislaufs am Kreislauf">
        <text x={16} y={26} className="fig-label">
          Das Stromgebiet von Magen, Darm, Milz und Leber
        </text>

        {BARS.map((b, i) => (
          <g key={b.label} transform={`translate(0 ${70 + i * 54})`}>
            <text x={16} y={20} className="fig-value">
              {b.label}
            </text>
            <rect x={BAR_X} y={4} width={BAR_W} height={22} rx={4} fill="var(--fig-line)" opacity={0.15} />
            <rect x={BAR_X} y={4} width={BAR_W * b.value} height={22} rx={4} style={{ fill: b.color }} opacity={0.8} />
            <text x={BAR_X + BAR_W * b.value + 8} y={21} className="fig-value">
              {de(b.value * 100, 0)} %
            </text>
          </g>
        ))}

        {/* Skala */}
        {[0, 0.25, 0.5].map((v) => (
          <text key={v} x={BAR_X + BAR_W * (v / 0.5)} y={60} textAnchor="middle" className="tick">
            {de(v * 100, 0)}
          </text>
        ))}

        <g transform="translate(16 236)">
          <text x={0} y={0} className="fig-note">
            Im hämorrhagischen Schock verengt der Sympathikus die Splanchnikusgefäße zuerst und mobilisiert so Volumen.
          </text>
          <text x={0} y={22} className="fig-note">
            Die Kehrseite: Darmischämie, Barrierestörung und Translokation von Bakterien und Endotoxin.
          </text>
        </g>
      </svg>
    </Figure>
  )
}
