import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { de } from '../physio/lib/scale'
import { MG_ZONES, mgZone } from './models/geburt'

/**
 * Magnesiumsulfat bei Präeklampsie: Der therapeutische Bereich liegt dicht
 * unter den Spiegeln, bei denen Reflexe erlöschen und die Atmung versagt.
 * Die klinische Überwachung des Patellarsehnenreflexes und der Atmung warnt früh.
 */

const X = 40
const W = 640
const MAX = 15
const sx = (v: number) => X + (W * Math.min(v, MAX)) / MAX
const TONE = { ok: 'var(--brand)', warn: 'var(--warn)', bad: 'var(--bad)', neutral: 'var(--fig-fill)' }

export default function ObMagnesium(props: FigureProps) {
  const [mg, setMg] = useState(3)
  const z = mgZone(mg)
  return (
    <Figure title="Magnesiumspiegel und klinische Zeichen" interactive {...props}>
      <svg viewBox="0 0 720 170" className="chart" role="img" aria-label={`${de(mg, 1)} mmol/l: ${z.label}`}>
        {MG_ZONES.map((m) => (
          <rect
            key={m.from}
            x={sx(m.from)}
            y={60}
            width={sx(Math.min(m.to, MAX)) - sx(m.from)}
            height={26}
            fill={TONE[m.tone]}
            opacity={m === z ? 0.95 : 0.35}
            stroke="var(--surface)"
          />
        ))}
        {[0, 2, 3.5, 5, 7.5, 12.5, 15].map((v) => (
          <text key={v} x={sx(v)} y={104} textAnchor="middle" className="fig-note" style={{ fontSize: 10.5 }}>
            {de(v, v % 1 ? 1 : 0)}
          </text>
        ))}
        <text x={X + W} y={122} textAnchor="end" className="fig-note">
          Serummagnesium [mmol/l]
        </text>
        <path d={`M${sx(mg)},52 l-7,-10 h14 z`} fill="var(--text)" />
        <text
          x={X}
          y={24}
          className="fig-value"
          style={{ fontSize: 20, fill: TONE[z.tone] === 'var(--fig-fill)' ? 'var(--text)' : TONE[z.tone] }}
        >
          {de(mg, 1)} mmol/l: {z.label}
        </text>
        <text x={X} y={150} className="fig-note">
          Normalwert 0,7–1,0 mmol/l. Antidot: Calciumgluconat 10 % 10 ml i.v.; Zufuhr stoppen.
        </text>
      </svg>
      <div className="controls">
        <Slider label="Serummagnesium" min={0.8} max={15} step={0.1} value={mg} onChange={setMg} format={(v) => `${de(v, 1)} mmol/l`} />
        <p className="muted small">
          Richtwerte. Magnesium wird fast ausschließlich renal ausgeschieden; bei Oligurie oder Niereninsuffizienz kumuliert es.
        </p>
      </div>
    </Figure>
  )
}
