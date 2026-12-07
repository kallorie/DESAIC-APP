import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { de } from '../physio/lib/scale'
import { diagnostic } from './models/statistik'

/**
 * Vierfeldertafel eines diagnostischen Tests für 1000 Personen. Sensitivität
 * und Spezifität sind Eigenschaften des Tests; die prädiktiven Werte hängen
 * zusätzlich von der Prävalenz ab. Bei seltenen Erkrankungen sind selbst bei
 * guter Spezifität die meisten positiven Befunde falsch positiv.
 */

const W = 720
const H = 250
const X0 = 150
const CW = 150
const Y0 = 60
const CH = 60

export default function DiagnosticTable(props: FigureProps) {
  const [sens, setSens] = useState(90)
  const [spec, setSpec] = useState(90)
  const [prev, setPrev] = useState(10)
  const r = diagnostic(sens / 100, spec / 100, prev / 100, 1000)
  const cells = [
    { x: 0, y: 0, v: r.rp, label: 'richtig positiv', color: 'var(--brand)' },
    { x: 1, y: 0, v: r.fp, label: 'falsch positiv', color: 'var(--bad)' },
    { x: 0, y: 1, v: r.fn, label: 'falsch negativ', color: 'var(--warn)' },
    { x: 1, y: 1, v: r.rn, label: 'richtig negativ', color: 'var(--violet)' },
  ]

  return (
    <Figure title="Vierfeldertafel und prädiktive Werte" interactive {...props}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="chart"
        role="img"
        aria-label={`Positiver prädiktiver Wert ${de(r.ppv * 100, 0)} Prozent, negativer ${de(r.npv * 100, 0)} Prozent`}
      >
        <text x={X0 + CW / 2} y={Y0 - 14} textAnchor="middle" className="fig-value" style={{ fill: 'var(--text)', fontSize: 11 }}>
          krank ({de(prev * 10, 0)})
        </text>
        <text x={X0 + CW * 1.5} y={Y0 - 14} textAnchor="middle" className="fig-value" style={{ fill: 'var(--text)', fontSize: 11 }}>
          gesund ({de(1000 - prev * 10, 0)})
        </text>
        <text x={X0 - 12} y={Y0 + CH / 2 + 4} textAnchor="end" className="fig-value" style={{ fill: 'var(--text)', fontSize: 11 }}>
          Test positiv
        </text>
        <text x={X0 - 12} y={Y0 + CH * 1.5 + 4} textAnchor="end" className="fig-value" style={{ fill: 'var(--text)', fontSize: 11 }}>
          Test negativ
        </text>
        {cells.map((c) => (
          <g key={c.label}>
            <rect
              x={X0 + c.x * CW}
              y={Y0 + c.y * CH}
              width={CW - 4}
              height={CH - 4}
              rx={4}
              fill={c.color}
              opacity={0.18}
              stroke={c.color}
              strokeWidth={1}
            />
            <text
              x={X0 + c.x * CW + CW / 2 - 2}
              y={Y0 + c.y * CH + 26}
              textAnchor="middle"
              className="fig-value"
              style={{ fill: c.color, fontSize: 17 }}
            >
              {de(c.v, 0)}
            </text>
            <text x={X0 + c.x * CW + CW / 2 - 2} y={Y0 + c.y * CH + 44} textAnchor="middle" className="fig-note" style={{ fontSize: 9.5 }}>
              {c.label}
            </text>
          </g>
        ))}
        <text x={X0} y={Y0 + 2 * CH + 26} className="fig-note" style={{ fontSize: 10, fontStyle: 'italic' }}>
          je 1000 untersuchte Personen
        </text>

        <g transform="translate(500 56)">
          <text x={0} y={0} className="fig-note">
            positiver prädiktiver Wert
          </text>
          <text x={0} y={26} className="fig-value" style={{ fontSize: 20, fill: 'var(--brand)' }}>
            {de(r.ppv * 100, 0)} %
          </text>
          <text x={0} y={60} className="fig-note">
            negativer prädiktiver Wert
          </text>
          <text x={0} y={86} className="fig-value" style={{ fontSize: 20, fill: 'var(--violet)' }}>
            {de(r.npv * 100, 1)} %
          </text>
          <text x={0} y={120} className="fig-note" style={{ fontSize: 10.5 }}>
            LR+ {Number.isFinite(r.lrPlus) ? de(r.lrPlus, 1) : '∞'} · LR− {de(r.lrMinus, 2)}
          </text>
        </g>
      </svg>
      <div className="controls">
        <Slider label="Sensitivität" value={sens} min={50} max={99} step={1} unit="%" format={(v) => de(v, 0)} onChange={setSens} />
        <Slider label="Spezifität" value={spec} min={50} max={99} step={1} unit="%" format={(v) => de(v, 0)} onChange={setSpec} />
        <Slider label="Prävalenz" value={prev} min={1} max={50} step={1} unit="%" format={(v) => de(v, 0)} onChange={setPrev} />
        <p className="muted small">
          Sensitivität = RP / alle Kranken; Spezifität = RN / alle Gesunden. Bei 1 % Prävalenz ist ein positiver Befund trotz 90 %
          Sensitivität und Spezifität nur in etwa jedem zwölften Fall richtig.
        </p>
      </div>
    </Figure>
  )
}
