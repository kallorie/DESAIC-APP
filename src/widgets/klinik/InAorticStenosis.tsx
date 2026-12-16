import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { de } from '../physio/lib/scale'
import { asGrade, bernoulliGradient } from './models/innere'

/** Schweregrad der Aortenstenose aus Echokardiographie-Befund. */

export default function InAorticStenosis(props: FigureProps) {
  const [vmax, setVmax] = useState(4.2)
  const [aoa, setAoa] = useState(0.8)
  const peak = bernoulliGradient(vmax)
  // Mittlerer Gradient bei normalem Fluss etwa 0,6 × Spitzengradient
  const mean = 0.6 * peak
  const g = asGrade(aoa, mean, vmax)
  const W = 640
  const sx = (v: number) => 40 + (v / 5) * 560
  const zones: [number, number, string][] = [
    [0, 2.6, 'Sklerose'],
    [2.6, 3, 'leicht'],
    [3, 4, 'mittelgradig'],
    [4, 5, 'hochgradig'],
  ]
  return (
    <Figure title="Aortenstenose: Schweregrad aus dem Echobefund" interactive {...props}>
      <svg viewBox={`0 0 ${W} 110`} className="chart" role="img" aria-label={`Vmax ${de(vmax, 1)} m/s, ${g}`}>
        {zones.map(([a, b, t], i) => (
          <g key={t}>
            <rect x={sx(a)} y={20} width={sx(b) - sx(a)} height={34} fill={`color-mix(in srgb, var(--fig-art) ${6 + i * 12}%, var(--surface))`} stroke="var(--fig-line)" strokeWidth={0.6} />
            <text x={(sx(a) + sx(b)) / 2} y={42} textAnchor="middle" className="fig-note fig-note-dark">
              {t}
            </text>
          </g>
        ))}
        {[0, 1, 2, 3, 4, 5].map((v) => (
          <text key={v} x={sx(v)} y={72} textAnchor="middle" className="tick">
            {v}
          </text>
        ))}
        <polygon points={`${sx(vmax)},18 ${sx(vmax) - 6},6 ${sx(vmax) + 6},6`} fill="var(--fig-art)" />
        <text x={W / 2} y={96} textAnchor="middle" className="axis-label">
          maximale Flussgeschwindigkeit über der Klappe [m/s]
        </text>
      </svg>
      <div className="readout">
        <div>
          <span>Spitzengradient 4 · v²</span>
          <strong>{de(peak)} mmHg</strong>
        </div>
        <div>
          <span>mittlerer Gradient (geschätzt)</span>
          <strong>{de(mean)} mmHg</strong>
        </div>
        <div>
          <span>Einstufung</span>
          <strong>{g}</strong>
        </div>
      </div>
      <div className="controls">
        <Slider label="Vmax" min={1.5} max={5.5} step={0.1} value={vmax} onChange={setVmax} format={(v) => `${de(v, 1)} m/s`} />
        <Slider label="Klappenöffnungsfläche" min={0.4} max={2.5} step={0.05} value={aoa} onChange={setAoa} format={(v) => `${de(v, 2)} cm²`} />
        <p className="muted small">
          Hochgradig: Öffnungsfläche unter 1 cm² (indexiert unter 0,6 cm²/m²), mittlerer Gradient ab 40 mmHg oder Vmax ab 4 m/s. Bei
          eingeschränkter Pumpfunktion sinkt der Gradient trotz enger Klappe (Low-Flow-Low-Gradient-Stenose); dann zählt die Öffnungsfläche.
        </p>
      </div>
    </Figure>
  )
}
