import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { Axes } from '../physio/lib/chart'
import { de, scales, type Frame } from '../physio/lib/scale'
import { lognormalCentres, lognormalPdf } from './models/statistik'

/**
 * Lagemaße einer schiefen Verteilung: Bei Rechtsschiefe (etwa Liegedauer,
 * Laborwerte, Kosten) zieht der lange Ausläufer den Mittelwert nach rechts,
 * der Median bleibt robuster, der Modus liegt am Gipfel. Je schiefer die
 * Verteilung, desto weiter liegen die drei Maße auseinander.
 */

const MU = 1.6
const f: Frame = { w: 470, h: 270, pad: { l: 50, r: 16, t: 20, b: 46 }, x: [0, 20], y: [0, 0.3] }
const { sx, sy } = scales(f)

export default function SkewedDistribution(props: FigureProps) {
  const [sigma, setSigma] = useState(0.5)
  const c = lognormalCentres(MU, sigma)
  const pts = Array.from({ length: 201 }, (_, i) => {
    const x = 0.02 + (i / 200) * 20
    return [x, lognormalPdf(x, MU, sigma)] as const
  })
  const ymax = Math.max(...pts.map((p) => p[1]))
  const scale = 0.27 / ymax
  const d = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y * scale).toFixed(1)}`).join('')
  const area = `${d}L${sx(20)},${sy(0)}L${sx(0.02)},${sy(0)}Z`
  const marks = [
    { label: 'Modus', v: c.modus, color: 'var(--violet)' },
    { label: 'Median', v: c.median, color: 'var(--brand)' },
    { label: 'Mittelwert', v: c.mittelwert, color: 'var(--fig-art)' },
  ]

  return (
    <Figure title="Lagemaße einer schiefen Verteilung" interactive {...props}>
      <svg
        viewBox="0 0 720 270"
        className="chart"
        role="img"
        aria-label={`Modus ${de(c.modus, 1)}, Median ${de(c.median, 1)}, Mittelwert ${de(c.mittelwert, 1)}`}
      >
        <Axes
          f={f}
          xTicks={[0, 5, 10, 15, 20]}
          yTicks={[0]}
          xLabel="Messwert (z. B. Liegedauer in Tagen)"
          yLabel="Häufigkeit"
          xFormat={(x) => de(x, 0)}
          yFormat={() => ''}
        >
          <path d={area} fill="var(--fig-fill)" opacity={0.7} />
          <path d={d} fill="none" stroke="var(--fig-line)" strokeWidth={1.8} />
          {marks.map((m) =>
            m.v <= 20 ? (
              <line
                key={m.label}
                x1={sx(m.v)}
                y1={sy(0)}
                x2={sx(m.v)}
                y2={sy(0.29)}
                stroke={m.color}
                strokeWidth={1.6}
                strokeDasharray={m.label === 'Median' ? '0' : '4 3'}
              />
            ) : null,
          )}
        </Axes>
        <g transform="translate(508 60)">
          {marks.map((m, i) => (
            <g key={m.label} transform={`translate(0 ${i * 42})`}>
              <text x={0} y={0} className="fig-note">
                {m.label}
              </text>
              <text x={0} y={22} className="fig-value" style={{ fontSize: 17, fill: m.color }}>
                {de(m.v, 1)}
              </text>
            </g>
          ))}
        </g>
      </svg>
      <div className="controls">
        <Slider label="Schiefe" value={sigma} min={0.1} max={0.9} step={0.05} format={(v) => de(v, 2)} onChange={setSigma} />
        <p className="muted small">
          Bei symmetrischer Verteilung fallen die drei Maße zusammen. Bei schiefen Daten beschreiben Median und Interquartilsabstand die
          Mitte und die Streuung besser als Mittelwert und Standardabweichung.
        </p>
      </div>
    </Figure>
  )
}
