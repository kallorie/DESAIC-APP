import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { Axes } from '../physio/lib/chart'
import { scales, type Frame } from '../physio/lib/scale'
import { CAPNO_PATTERNS } from './models/komplikationen'

/**
 * Trend des endtidalen CO₂ als Frühwarnzeichen: Das Muster der Änderung
 * engt die Differenzialdiagnose ein, bevor Sättigung oder Blutdruck fallen.
 */

const f: Frame = { w: 470, h: 240, pad: { l: 56, r: 14, t: 16, b: 46 }, x: [0, 60], y: [0, 60] }
const { sx, sy } = scales(f)
const T = Array.from({ length: 121 }, (_, i) => i * 0.5)

export default function PcCapnoPatterns(props: FigureProps) {
  const [id, setId] = useState('abfall')
  const p = CAPNO_PATTERNS.find((x) => x.id === id)!
  const d = T.map((t, i) => `${i ? 'L' : 'M'}${sx(t).toFixed(1)},${sy(p.curve(t)).toFixed(1)}`).join('')
  return (
    <Figure title="Änderungen des endtidalen CO₂" interactive {...props}>
      <div className="chips row">
        {CAPNO_PATTERNS.map((x) => (
          <button key={x.id} type="button" className={`chip ${x.id === id ? 'on' : ''}`} onClick={() => setId(x.id)}>
            {x.label}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 720 240" className="chart" role="img" aria-label={`${p.label}: ${p.causes.join(', ')}`}>
        <Axes f={f} xTicks={[0, 20, 40, 60]} yTicks={[0, 20, 40, 60]} xLabel="Zeit (schematisch)" yLabel="etCO₂ [mmHg]">
          <line x1={sx(20)} x2={sx(20)} y1={sy(0)} y2={sy(60)} stroke="var(--fig-line)" strokeDasharray="4 3" />
          <path d={d} fill="none" stroke="var(--fig-art)" strokeWidth={2.6} />
        </Axes>
        <g transform="translate(500 40)">
          <text x={0} y={0} className="fig-label">
            Ursachen
          </text>
          {p.causes.map((c, i) => (
            <text key={c} x={0} y={26 + i * 22} className="fig-note">
              • {c}
            </text>
          ))}
        </g>
      </svg>
      <div className="controls">
        <p className="muted small">
          Ein plötzlicher Abfall auf null ist bis zum Beweis des Gegenteils eine Diskonnektion oder Fehllage; bei Kreislaufstillstand bleibt unter
          Reanimation ein niedriger Wert messbar. Ein Abfall mit Hypotension spricht für eine Embolie oder ein Low-Output-Syndrom.
        </p>
      </div>
    </Figure>
  )
}
