import Figure, { type FigureProps } from '../../components/Figure'
import { ASPIRATION_PROPHYLAXIS } from './models/weitere'

/**
 * Die medikamentöse Aspirationsprophylaxe senkt Volumen und Azidität des
 * Mageninhalts. Protonenpumpeninhibitoren und H₂-Antagonisten verringern die
 * Säureproduktion, Natriumcitrat neutralisiert bereits vorhandene Säure sofort,
 * und Prokinetika beschleunigen die Magenentleerung.
 */

const W = 720
const COL = { bsp: 240, zeit: 540 }
const ROW_H = 60
const TOP = 58

export default function AspirationProphylaxis(props: FigureProps) {
  return (
    <Figure title="Medikamentöse Aspirationsprophylaxe" {...props}>
      <svg viewBox={`0 0 ${W} ${TOP + ASPIRATION_PROPHYLAXIS.length * ROW_H + 10}`} className="chart" role="img" aria-label="Wirkstoffklassen der Aspirationsprophylaxe">
        <text x={16} y={34} className="fig-value" style={{ fill: 'var(--text)' }}>
          Klasse
        </text>
        <text x={COL.bsp} y={34} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          Beispiel
        </text>
        <text x={COL.zeit} y={34} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          Zeitpunkt
        </text>
        <line x1={16} y1={44} x2={W - 16} y2={44} stroke="var(--fig-line)" strokeWidth={0.8} />
        {ASPIRATION_PROPHYLAXIS.map((a, i) => {
          const y = TOP + i * ROW_H
          return (
            <g key={a.klasse}>
              <text x={16} y={y + 16} className="fig-value" style={{ fill: 'var(--brand)', fontSize: 11.5 }}>
                {a.klasse}
              </text>
              <text x={COL.bsp} y={y + 16} className="fig-note" style={{ fontSize: 10.5 }}>
                {a.beispiel}
              </text>
              <text x={COL.zeit} y={y + 16} className="fig-note" style={{ fontSize: 10.5 }}>
                {a.zeitpunkt}
              </text>
              <text x={16} y={y + 38} className="fig-note" style={{ fontSize: 10.5, fontStyle: 'italic' }}>
                {a.wirkung}
              </text>
              <line x1={16} y1={y + 50} x2={W - 16} y2={y + 50} stroke="var(--fig-line)" strokeWidth={0.3} />
            </g>
          )
        })}
      </svg>
    </Figure>
  )
}
