import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { de } from './lib/scale'
import { STEROID_EQUIV } from './models/endokrin'

/**
 * Die Glukokortikoide unterscheiden sich in Potenz, mineralokortikoider
 * Nebenwirkung und Wirkdauer. Die Gegenüberstellung begründet die Auswahl:
 * Hydrokortison zur Substitution, Dexamethason als starkes, langes
 * Antiödem- und Antiemetikum ohne Salzwirkung.
 */

const W = 700
const H = 300
const COL = { name: 24, aequiv: 300, gluko: 430, mineralo: 540, dauer: 620 }
const TOP = 96

export default function SteroidEquivalence(props: FigureProps) {
  const [sel, setSel] = useState<number | null>(null)

  return (
    <Figure title="Glukokortikoide: Potenz und Äquivalenz" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Vergleich der Glukokortikoide nach Potenz und Wirkdauer">
        <text x={16} y={26} className="fig-label">
          Äquivalente Dosis, Potenz und Wirkdauer
        </text>

        <text x={COL.aequiv} y={72} textAnchor="middle" className="fig-note">
          äquiv. Dosis
        </text>
        <text x={COL.gluko} y={72} textAnchor="middle" className="fig-note">
          gluko
        </text>
        <text x={COL.mineralo} y={72} textAnchor="middle" className="fig-note">
          mineralo
        </text>
        <text x={COL.dauer} y={72} textAnchor="start" className="fig-note">
          Wirkdauer
        </text>

        {STEROID_EQUIV.map((s, i) => {
          const y = TOP + i * 44
          const on = sel === i
          return (
            <g key={s.name} onClick={() => setSel(on ? null : i)} style={{ cursor: 'pointer' }}>
              <rect x={16} y={y - 20} width={W - 32} height={40} rx={5} fill={on ? 'var(--brand-soft)' : 'transparent'} stroke={on ? 'var(--brand)' : 'var(--fig-line)'} strokeWidth={on ? 1.2 : 0.4} />
              <text x={COL.name} y={y + 4} className="fig-value">
                {s.name}
              </text>
              <text x={COL.aequiv} y={y + 4} textAnchor="middle" className="fig-note">
                {de(s.glukoAequiv, 2)} mg
              </text>
              <text x={COL.gluko} y={y + 4} textAnchor="middle" className="fig-value" style={{ fill: 'var(--fig-art)' }}>
                {de(s.gluko, 0)}×
              </text>
              <text x={COL.mineralo} y={y + 4} textAnchor="middle" className="fig-value" style={{ fill: s.mineralo === 0 ? 'var(--muted)' : 'var(--fig-ven)' }}>
                {de(s.mineralo, 1)}×
              </text>
              <text x={COL.dauer} y={y + 4} textAnchor="start" className="fig-note">
                {s.dauer}
              </text>
            </g>
          )
        })}

        <text x={16} y={H - 8} className="fig-note">
          Alle Angaben bezogen auf Hydrokortison (gluko = mineralo = 1). Dexamethason wirkt stark und lang, ohne
          Salz-Wasser-Effekt.
        </text>
      </svg>

      <div className="controls">
        <p className="fig-note">
          {sel === null
            ? 'Ein Antippen hebt ein Präparat hervor. Zur Substitution bei Nebenniereninsuffizienz wird Hydrokortison bevorzugt, weil es auch mineralokortikoid wirkt.'
            : `${STEROID_EQUIV[sel].name}: ${de(STEROID_EQUIV[sel].glukoAequiv, 2)} mg entsprechen 20 mg Hydrokortison. Glukokortikoide Potenz ${de(STEROID_EQUIV[sel].gluko, 0)}×, mineralokortikoide ${de(STEROID_EQUIV[sel].mineralo, 1)}×, Wirkdauer ${STEROID_EQUIV[sel].dauer}.`}
        </p>
      </div>
    </Figure>
  )
}
