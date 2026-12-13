import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { Axes } from '../physio/lib/chart'
import { de, scales, type Frame } from '../physio/lib/scale'
import { exposure, hypotensionRisk, relativeDrop } from './models/komplikationen'

/**
 * Intraoperative Hypotension nach Tiefe und Dauer: Die Fläche unter der
 * Schwelle von 65 mmHg ist ein Maß der Exposition. Schematische Einteilung
 * nach Beobachtungsdaten zu Nieren- und Myokardschäden.
 */

const f: Frame = { w: 470, h: 260, pad: { l: 56, r: 14, t: 16, b: 46 }, x: [0, 60], y: [40, 100] }
const { sx, sy } = scales(f)

export default function PcHypotension(props: FigureProps) {
  const [map, setMap] = useState(58)
  const [dur, setDur] = useState(12)
  const [base, setBase] = useState(90)
  const risk = hypotensionRisk(map, dur)
  const start = 15
  const pts: [number, number][] = [
    [0, base],
    [start - 3, base],
    [start, map],
    [start + dur, map],
    [Math.min(60, start + dur + 3), base],
    [60, base],
  ]
  const d = pts.map(([t, v], i) => `${i ? 'L' : 'M'}${sx(Math.min(60, t)).toFixed(1)},${sy(v).toFixed(1)}`).join('')
  const color = risk === 'hoch' ? 'var(--bad)' : risk === 'erhöht' ? 'var(--fig-cond)' : 'var(--brand)'
  return (
    <Figure title="Intraoperative Hypotension: Tiefe und Dauer" interactive {...props}>
      <svg viewBox="0 0 720 260" className="chart" role="img" aria-label={`MAD ${map} mmHg über ${dur} min: Risiko ${risk}`}>
        <Axes f={f} xTicks={[0, 15, 30, 45, 60]} yTicks={[40, 55, 65, 80, 100]} xLabel="Minuten" yLabel="MAD [mmHg]">
          <rect x={sx(0)} y={sy(65)} width={sx(60) - sx(0)} height={sy(40) - sy(65)} fill="var(--bad)" opacity={0.07} />
          <line x1={sx(0)} x2={sx(60)} y1={sy(65)} y2={sy(65)} stroke="var(--fig-cond)" strokeDasharray="5 4" />
          <line x1={sx(0)} x2={sx(60)} y1={sy(55)} y2={sy(55)} stroke="var(--bad)" strokeDasharray="5 4" />
          {map < 65 && (
            <rect x={sx(start)} y={sy(65)} width={sx(Math.min(60, start + dur)) - sx(start)} height={sy(map) - sy(65)} fill={color} opacity={0.35} />
          )}
          <path d={d} fill="none" stroke="var(--fig-art)" strokeWidth={2.4} />
        </Axes>
        <g transform="translate(510 44)">
          <text x={0} y={0} className="fig-note">
            Abfall vom Ausgangswert
          </text>
          <text x={0} y={24} className="fig-value" style={{ fontSize: 18, fill: 'var(--text)' }}>
            {de(relativeDrop(base, map))} %
          </text>
          <text x={0} y={60} className="fig-note">
            Fläche unter 65 mmHg
          </text>
          <text x={0} y={84} className="fig-value" style={{ fontSize: 18, fill: 'var(--text)' }}>
            {de(exposure(map, dur))} mmHg·min
          </text>
          <text x={0} y={120} className="fig-note">
            Risiko für Organschäden
          </text>
          <text x={0} y={144} className="fig-value" style={{ fontSize: 18, fill: color }}>
            {risk}
          </text>
        </g>
      </svg>
      <div className="controls">
        <Slider label="Ausgangs-MAD" min={70} max={110} step={5} value={base} onChange={setBase} format={(v) => `${v} mmHg`} />
        <Slider label="Tiefster MAD" min={40} max={80} step={1} value={map} onChange={setMap} format={(v) => `${v} mmHg`} />
        <Slider label="Dauer" min={1} max={40} step={1} value={dur} onChange={setDur} format={(v) => `${v} min`} />
        <p className="muted small">
          Schematisch nach Beobachtungsstudien: Ein MAD unter 65 mmHg über mehr als etwa 10 min und schon kurze Phasen unter 55 mmHg gehen
          mit akuter Nierenschädigung und Myokardschaden einher. Bei Hypertonikern und Gefäßkranken liegt die individuelle Grenze höher.
        </p>
      </div>
    </Figure>
  )
}
