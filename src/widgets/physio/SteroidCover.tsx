import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { de } from './lib/scale'
import { CORTISOL_DAILY_BASE, SURGICAL_STRESS } from './models/endokrin'

/**
 * Wer dauerhaft Glukokortikoide einnimmt oder eine Nebenniereninsuffizienz hat,
 * kann die operative Stressantwort nicht selbst aufbringen. Die perioperative
 * Substitution orientiert sich an der Eingriffsschwere; der Schieber wählt sie
 * aus.
 */

const W = 700
const H = 300
const MAX = 120

export default function SteroidCover(props: FigureProps) {
  const [sel, setSel] = useState(1)
  const s = SURGICAL_STRESS[sel]
  const barW = 360

  return (
    <Figure title="Perioperative Steroidsubstitution" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Hydrokortisonbedarf bei einem ${s.stufe}en Eingriff`}>
        <text x={16} y={26} className="fig-label">
          Hydrokortison nach Eingriffsschwere
        </text>

        {SURGICAL_STRESS.map((row, i) => {
          const y = 70 + i * 56
          const on = i === sel
          return (
            <g key={row.stufe} onClick={() => setSel(i)} style={{ cursor: 'pointer' }}>
              <rect x={16} y={y - 24} width={W - 32} height={50} rx={6} fill={on ? 'var(--brand-soft)' : 'transparent'} stroke={on ? 'var(--brand)' : 'var(--fig-line)'} strokeWidth={on ? 1.2 : 0.4} />
              <text x={28} y={y - 4} className="fig-value">
                {row.stufe === 'klein' ? 'kleiner' : row.stufe === 'mittel' ? 'mittlerer' : 'großer'} Eingriff
              </text>
              <text x={28} y={y + 14} className="fig-note">
                {row.beispiel}
              </text>
              <rect x={300} y={y - 14} width={barW} height={20} rx={4} fill="var(--fig-line)" opacity={0.12} />
              <rect x={300} y={y - 14} width={(barW * row.hydrocortison) / MAX} height={20} rx={4} style={{ fill: 'var(--fig-art)' }} opacity={0.8} />
              <text x={300 + (barW * row.hydrocortison) / MAX + 8} y={y + 1} className="fig-value">
                {de(row.hydrocortison, 0)} mg/Tag
              </text>
            </g>
          )
        })}

        <g transform="translate(16 254)">
          <text x={0} y={0} className="fig-note">
            Normale Tagesproduktion {de(CORTISOL_DAILY_BASE, 0)} mg · gewählt: {s.stufe}er Eingriff,{' '}
            {de(s.hydrocortison, 0)} mg/Tag über {s.dauer}, dann Ausschleichen.
          </text>
          <text x={0} y={22} className="fig-note">
            Die Dauermedikation wird zusätzlich fortgeführt; abruptes Absetzen droht mit der Addison-Krise.
          </text>
        </g>
      </svg>

      <div className="controls">
        <div className="segmented">
          {SURGICAL_STRESS.map((row, i) => (
            <button key={row.stufe} type="button" className={i === sel ? 'is-active' : ''} onClick={() => setSel(i)}>
              {row.stufe}er Eingriff
            </button>
          ))}
        </div>
        <p className="fig-note">
          Eine relevante Suppression ist ab etwa 5 mg Prednisolonäquivalent täglich über mehr als drei Wochen zu
          erwarten. Im Zweifel wird die Stressdosis gegeben, weil die unbehandelte Addison-Krise lebensbedrohlich ist.
        </p>
      </div>
    </Figure>
  )
}
