import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { Axes } from '../physio/lib/chart'
import { de, scales, type Frame } from '../physio/lib/scale'
import { CAPNO_PATTERNS, capnogram, type CapnoPattern } from './models/monitoring'

/**
 * Das Kapnogramm zeigt den CO₂-Partialdruck im Atemgas über die Zeit. Seine
 * Form verrät Störungen von Ventilation, Atemsystem und Relaxierung. Die
 * Messung beruht auf der Infrarotabsorption des CO₂ bei etwa 4,3 µm.
 */

const T_MAX = 8
const f: Frame = { w: 520, h: 260, pad: { l: 50, r: 16, t: 20, b: 46 }, x: [0, T_MAX], y: [0, 50] }
const { sx, sy } = scales(f)

export default function CapnogramPatterns(props: FigureProps) {
  const [pattern, setPattern] = useState<CapnoPattern>('normal')
  const info = CAPNO_PATTERNS.find((p) => p.key === pattern) ?? CAPNO_PATTERNS[0]
  const d = Array.from({ length: 801 }, (_, i) => {
    const t = (i / 800) * T_MAX
    return `${i ? 'L' : 'M'}${sx(t).toFixed(1)},${sy(capnogram(t, pattern)).toFixed(1)}`
  }).join('')

  return (
    <Figure title="Kapnogramm und typische Muster" interactive {...props}>
      <svg viewBox="0 0 720 260" className="chart" role="img" aria-label={`Kapnogramm: ${info.label}`}>
        <Axes
          f={f}
          xTicks={[0, 2, 4, 6, 8]}
          yTicks={[0, 20, 40]}
          xLabel="Zeit [s]"
          yLabel="pCO₂ [mmHg]"
          xFormat={(x) => de(x, 0)}
          yFormat={(y) => de(y, 0)}
        >
          <path d={d} fill="none" stroke="var(--brand)" strokeWidth={2.2} />
          {pattern === 'normal' && (
            <>
              <text x={sx(0.15)} y={sy(4)} textAnchor="middle" className="fig-note" style={{ fontSize: 10 }}>
                I
              </text>
              <text x={sx(0.62)} y={sy(22)} textAnchor="end" className="fig-note" style={{ fontSize: 10 }}>
                II
              </text>
              <text x={sx(1.5)} y={sy(44)} textAnchor="middle" className="fig-note" style={{ fontSize: 10 }}>
                III
              </text>
              <text x={sx(2.75)} y={sy(22)} className="fig-note" style={{ fontSize: 10 }}>
                0
              </text>
              <text x={sx(2.55)} y={sy(44)} textAnchor="middle" className="fig-value" style={{ fill: 'var(--fig-art)', fontSize: 10 }}>
                etCO₂
              </text>
            </>
          )}
        </Axes>
        <g transform="translate(560 60)">
          <text x={0} y={0} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
            {info.label}
          </text>
        </g>
      </svg>
      <div className="controls">
        <div className="chips row">
          {CAPNO_PATTERNS.map((p) => (
            <button
              key={p.key}
              type="button"
              className={`chip ${pattern === p.key ? 'on' : ''}`}
              aria-pressed={pattern === p.key}
              onClick={() => setPattern(p.key)}
            >
              {p.label}
            </button>
          ))}
        </div>
        <p className="muted small">{info.note}</p>
      </div>
    </Figure>
  )
}
