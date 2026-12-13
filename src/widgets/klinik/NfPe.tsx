import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { peRisk, type PeRisk } from './models/notfaelle'

/**
 * Risikostratifizierung der akuten Lungenembolie nach Hämodynamik,
 * klinischem Score, Rechtsherzbelastung und Troponin.
 */

const LEVELS: { risk: PeRisk; crit: string }[] = [
  { risk: 'hoch', crit: 'Schock oder anhaltende Hypotonie' },
  { risk: 'intermediär-hoch', crit: 'Rechtsherzbelastung und Troponin erhöht' },
  { risk: 'intermediär-niedrig', crit: 'sPESI ≥ 1 oder ein Befund positiv' },
  { risk: 'niedrig', crit: 'sPESI 0, Bildgebung und Labor unauffällig' },
]
const TONE: Record<PeRisk, string> = {
  hoch: 'var(--bad)',
  'intermediär-hoch': 'var(--fig-art)',
  'intermediär-niedrig': 'var(--fig-cond)',
  niedrig: 'var(--brand)',
}

export default function NfPe(props: FigureProps) {
  const [shock, setShock] = useState(false)
  const [spesi, setSpesi] = useState(true)
  const [rv, setRv] = useState(true)
  const [troponin, setTroponin] = useState(false)
  const r = peRisk({ shock, spesi, rv, troponin })
  const chips: [string, boolean, (b: boolean) => void][] = [
    ['Schock', shock, setShock],
    ['sPESI ≥ 1', spesi, setSpesi],
    ['Rechtsherzbelastung', rv, setRv],
    ['Troponin erhöht', troponin, setTroponin],
  ]
  return (
    <Figure title="Lungenembolie: Risikostratifizierung" interactive {...props}>
      <div className="chips row">
        {chips.map(([label, v, set]) => (
          <button key={label} type="button" className={`chip ${v ? 'on' : ''}`} onClick={() => set(!v)}>
            {label}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 720 250" className="chart" role="img" aria-label={`Risiko ${r.risk}: ${r.therapy}`}>
        {LEVELS.map((l, i) => {
          const on = l.risk === r.risk
          const y0 = 10 + i * 46
          return (
            <g key={l.risk}>
              <rect
                x={10}
                y={y0}
                width={700}
                height={38}
                rx={8}
                fill={on ? `color-mix(in srgb, ${TONE[l.risk]} 20%, var(--surface))` : 'var(--surface)'}
                stroke={on ? TONE[l.risk] : 'var(--fig-line)'}
                strokeWidth={on ? 2.5 : 1}
              />
              <rect x={10} y={y0} width={8} height={38} rx={3} fill={TONE[l.risk]} />
              <text x={30} y={y0 + 24} className="fig-label">
                {l.risk}
              </text>
              <text x={220} y={y0 + 24} className="fig-note">
                {l.crit}
              </text>
            </g>
          )
        })}
        <text x={10} y={218} className="fig-note">
          Vorgehen
        </text>
        <text x={10} y={240} className="fig-label" style={{ fill: TONE[r.risk] }}>
          {r.therapy}
        </text>
      </svg>
      <div className="controls">
        <p className="muted small">
          Vorgeschaltet ist die klinische Wahrscheinlichkeit (Wells- oder Genfer Score) mit D-Dimer oder direkt CT-Angiographie. Beim
          instabilen Patienten genügt eine Rechtsherzbelastung in der bettseitigen Echokardiographie, um die Lyse zu begründen. Bei hoher
          Wahrscheinlichkeit wird bereits vor der Bildgebung Heparin gegeben.
        </p>
      </div>
    </Figure>
  )
}
