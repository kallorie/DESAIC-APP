import { useMemo, useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { Axes } from '../physio/lib/chart'
import { de, scales, type Frame } from '../physio/lib/scale'
import { betaLactamConc, fTimeAboveMic, type InfusionMode } from './models/sepsis'

/**
 * β-Laktame wirken zeitabhängig: Entscheidend ist der Anteil des Dosierintervalls,
 * in dem die freie Konzentration über der minimalen Hemmkonzentration liegt.
 * Dieselbe Tagesdosis als verlängerte oder kontinuierliche Infusion hält die
 * Konzentration länger über der MHK als die Kurzinfusion.
 */

const f: Frame = { w: 480, h: 280, pad: { l: 56, r: 14, t: 18, b: 46 }, x: [0, 24], y: [0, 100] }
const { sx, sy } = scales(f)
const MODES: { id: InfusionMode; label: string; color: string }[] = [
  { id: 'kurz', label: 'Kurzinfusion 2 g/8 h', color: 'var(--fig-art)' },
  { id: 'verlaengert', label: 'verlängert (3 h) 2 g/8 h', color: 'var(--violet)' },
  { id: 'kontinuierlich', label: 'kontinuierlich 6 g/24 h', color: 'var(--brand)' },
]

export default function SepsisBetaLactam(props: FigureProps) {
  const [mic, setMic] = useState(8)
  const paths = useMemo(
    () =>
      MODES.map((m) =>
        Array.from({ length: 241 }, (_, i) => {
          const t = i / 10
          return `${i ? 'L' : 'M'}${sx(t).toFixed(1)},${sy(Math.min(100, betaLactamConc(m.id, t, 0.02))).toFixed(1)}`
        }).join(''),
      ),
    [],
  )
  return (
    <Figure title="Zeitabhängige Wirkung von β-Laktamen" interactive {...props}>
      <svg viewBox="0 0 720 280" className="chart" role="img" aria-label={`MHK ${mic} mg/l`}>
        <Axes f={f} xTicks={[0, 8, 16, 24]} yTicks={[0, 25, 50, 75, 100]} xLabel="Zeit [h]" yLabel="Konzentration [mg/l]">
          {MODES.map((m, i) => (
            <path key={m.id} d={paths[i]} fill="none" stroke={m.color} strokeWidth={2} />
          ))}
          <line x1={sx(0)} y1={sy(mic)} x2={sx(24)} y2={sy(mic)} stroke="var(--warn)" strokeDasharray="5 3" strokeWidth={1.4} />
        </Axes>
        <text x={sx(0) + 6} y={sy(mic) - 6} className="fig-note" style={{ fontSize: 10.5, fill: 'var(--warn)' }}>
          MHK {de(mic, mic < 1 ? 1 : 0)} mg/l
        </text>
        <g transform="translate(510 40)">
          <text x={0} y={0} className="fig-note">
            Zeit über der MHK (fT über MHK)
          </text>
          {MODES.map((m, i) => (
            <g key={m.id} transform={`translate(0 ${30 + i * 52})`}>
              <text x={0} y={0} className="fig-note" style={{ fontSize: 10.5 }}>
                {m.label}
              </text>
              <text x={0} y={24} className="fig-value" style={{ fontSize: 20, fill: m.color }}>
                {de(fTimeAboveMic(m.id, mic) * 100, 0)} %
              </text>
            </g>
          ))}
        </g>
      </svg>
      <div className="controls">
        <Slider label="Minimale Hemmkonzentration" min={1} max={32} step={1} value={mic} onChange={setMic} format={(v) => `${v} mg/l`} />
        <p className="muted small">
          Ein-Kompartiment-Modell mit Halbwertszeit 1,5 h und Verteilungsvolumen 20 l, ohne Proteinbindung. Die Aufsättigung vor der
          kontinuierlichen Infusion bringt die Konzentration sofort über die MHK.
        </p>
      </div>
    </Figure>
  )
}
