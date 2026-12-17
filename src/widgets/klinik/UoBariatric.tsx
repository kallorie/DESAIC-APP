import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { BARIATRIC_PROCEDURES, bariatricIndication } from './models/urologieortho'

/** Indikation und Verfahren der Adipositaschirurgie mit erwartetem Gewichtsverlust. */

const X0 = 230
const W = 300

export default function UoBariatric(props: FigureProps) {
  const [bmi, setBmi] = useState(42)
  const [comorbid, setComorbid] = useState(true)
  const ind = bariatricIndication(bmi, comorbid)
  const rowH = 30
  return (
    <Figure title="Adipositaschirurgie: Indikation und Verfahren" interactive {...props}>
      <div className="chips row">
        <button type="button" className={`chip ${comorbid ? 'on' : ''}`} onClick={() => setComorbid(true)}>
          mit schwerer Begleiterkrankung
        </button>
        <button type="button" className={`chip ${!comorbid ? 'on' : ''}`} onClick={() => setComorbid(false)}>
          ohne Begleiterkrankung
        </button>
      </div>
      <svg viewBox={`0 0 720 ${BARIATRIC_PROCEDURES.length * rowH + 96}`} className="chart" role="img" aria-label={ind.text}>
        <text x={20} y={18} className="fig-value" style={{ fontSize: 15, fill: ind.indicated ? 'var(--brand)' : 'var(--muted)' }}>
          {ind.text}
        </text>
        <text x={X0} y={44} className="fig-label">
          Anteil des verlorenen Übergewichts nach zwei Jahren
        </text>
        {BARIATRIC_PROCEDURES.map((p, i) => {
          const y = 58 + i * rowH
          return (
            <g key={p.name}>
              <text x={X0 - 10} y={y + 13} textAnchor="end" className="fig-note">
                {p.name}
              </text>
              <rect
                x={X0}
                y={y}
                width={(p.ewl / 100) * W}
                height={16}
                rx={3}
                fill={p.kind === 'restriktiv' ? 'var(--fig-ven)' : 'var(--fig-art)'}
              />
              <text x={X0 + W + 14} y={y + 13} className="fig-note">
                {p.ewl} % · {p.kind}
              </text>
            </g>
          )
        })}
      </svg>
      <div className="controls">
        <Slider label="Body-Mass-Index" min={28} max={60} step={1} value={bmi} onChange={setBmi} format={(v) => `${v} kg/m²`} />
        <p className="muted small">
          Operiert wird erst nach langfristig erfolgloser konservativer Therapie. Das Risiko steigt vom Magenband über den Schlauchmagen zu
          den kombiniert restriktiv-malabsorptiven Verfahren; die perioperative Letalität liegt an erfahrenen Zentren bei 0,1 bis 2 Prozent,
          schwere Komplikationen treten bei 1 bis 4 Prozent auf. Typische Probleme sind beim Magenband die hohe Rate an Folgeeingriffen,
          beim Schlauchmagen die Klammernahtinsuffizienz und die Refluxzunahme, beim Bypass Dumping und Anastomosenprobleme und bei der
          biliopankreatischen Teilung die Mangelzustände. Die Werte des Gewichtsverlusts sind gerundete Mittelwerte.
        </p>
      </div>
    </Figure>
  )
}
