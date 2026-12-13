import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { LATERAL_STATES } from './models/thorax'

/**
 * Seitenlage: Verteilung von Ventilation und Perfusion zwischen oben und
 * unten liegender Lunge im Wachzustand, in Narkose, bei offenem Thorax und
 * unter Einlungenventilation. Schematische Werte.
 */

const BAR_W = 300

function Bar({ x, y, value, color, label }: { x: number; y: number; value: number; color: string; label: string }) {
  return (
    <g>
      <text x={x - 12} y={y + 15} textAnchor="end" className="fig-note">
        {label}
      </text>
      <rect x={x} y={y} width={BAR_W} height={22} rx={3} fill="var(--fig-grid)" opacity={0.25} />
      <rect x={x} y={y} width={(BAR_W * value) / 100} height={22} rx={3} fill={color} />
      <text x={x + BAR_W + 10} y={y + 16} className="fig-label">
        {value} %
      </text>
    </g>
  )
}

export default function ThLateralVQ(props: FigureProps) {
  const [id, setId] = useState('narkose')
  const s = LATERAL_STATES.find((x) => x.id === id)!
  const ratio = (v: number, q: number) => (q === 0 ? '–' : (v / q).toFixed(1).replace('.', ','))
  return (
    <Figure title="Ventilation und Perfusion in Seitenlage" interactive {...props}>
      <div className="chips row">
        {LATERAL_STATES.map((x) => (
          <button key={x.id} type="button" className={`chip ${x.id === id ? 'on' : ''}`} onClick={() => setId(x.id)}>
            {x.label}
          </button>
        ))}
      </div>
      <svg
        viewBox="0 0 720 250"
        className="chart"
        role="img"
        aria-label={`${s.label}: obere Lunge Ventilation ${s.upperV} %, Perfusion ${s.upperQ} %`}
      >
        <text x={20} y={26} className="fig-label">
          Oben liegende Lunge (operiert)
        </text>
        <Bar x={160} y={38} value={s.upperV} color="var(--fig-ven)" label="Ventilation" />
        <Bar x={160} y={66} value={s.upperQ} color="var(--fig-art)" label="Perfusion" />
        <text x={560} y={70} className="fig-note">
          V/Q {ratio(s.upperV, s.upperQ)}
        </text>
        <line x1={20} x2={700} y1={110} y2={110} stroke="var(--fig-line)" strokeDasharray="4 4" />
        <text x={20} y={140} className="fig-label">
          Unten liegende Lunge
        </text>
        <Bar x={160} y={152} value={100 - s.upperV} color="var(--fig-ven)" label="Ventilation" />
        <Bar x={160} y={180} value={100 - s.upperQ} color="var(--fig-art)" label="Perfusion" />
        <text x={560} y={184} className="fig-note">
          V/Q {ratio(100 - s.upperV, 100 - s.upperQ)}
        </text>
        <text x={20} y={236} className="fig-note">
          Schwerkraft ↓ · Perfusion folgt der Schwerkraft, die Ventilation in Narkose der Compliance
        </text>
      </svg>
      <div className="controls">
        <p className="muted small">{s.note}</p>
      </div>
    </Figure>
  )
}
