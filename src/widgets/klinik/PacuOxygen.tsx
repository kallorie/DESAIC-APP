import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { Axes } from '../physio/lib/chart'
import { de, scales, type Frame } from '../physio/lib/scale'
import { fio2Mask, fio2Nasal } from './models/prepacu'

/**
 * Erreichbare inspiratorische Sauerstofffraktion bei Gabe über Nasensonde
 * (sinnvoll bis etwa 6 l/min) und einfache Gesichtsmaske (ab 5 l/min, damit
 * kein CO₂ rückgeatmet wird). Faustregel: etwa 4 % je Liter.
 */

const f: Frame = { w: 470, h: 260, pad: { l: 56, r: 14, t: 16, b: 46 }, x: [0, 10], y: [20, 70] }
const { sx, sy } = scales(f)
const FLOWS = Array.from({ length: 11 }, (_, i) => i)

export default function PacuOxygen(props: FigureProps) {
  const [flow, setFlow] = useState(3)
  const nasal = flow <= 6 ? fio2Nasal(flow) : NaN
  const mask = fio2Mask(flow)
  const line = (fn: (v: number) => number, from: number, to: number) =>
    FLOWS.filter((v) => v >= from && v <= to)
      .map((v, i) => `${i ? 'L' : 'M'}${sx(v).toFixed(1)},${sy(fn(v)).toFixed(1)}`)
      .join('')
  return (
    <Figure title="Sauerstoffgabe im Aufwachraum" interactive {...props}>
      <svg
        viewBox="0 0 720 260"
        className="chart"
        role="img"
        aria-label={`Flow ${flow} l/min: Nasensonde ${Number.isNaN(nasal) ? 'nicht sinnvoll' : `${nasal} %`}, Maske ${Number.isNaN(mask) ? 'nicht sinnvoll' : `${mask} %`}`}
      >
        <Axes f={f} xTicks={[0, 2, 4, 6, 8, 10]} yTicks={[20, 30, 40, 50, 60, 70]} xLabel="O₂-Flow [l/min]" yLabel="FiO₂ [%]">
          <path d={line(fio2Nasal, 0, 6)} fill="none" stroke="var(--fig-ven)" strokeWidth={2.4} />
          <path d={line(fio2Mask, 5, 10)} fill="none" stroke="var(--fig-art)" strokeWidth={2.4} />
          <line x1={sx(flow)} x2={sx(flow)} y1={sy(20)} y2={sy(70)} stroke="var(--text)" strokeDasharray="4 3" />
          {!Number.isNaN(nasal) && <circle cx={sx(flow)} cy={sy(nasal)} r={5} fill="var(--fig-ven)" />}
          {!Number.isNaN(mask) && <circle cx={sx(flow)} cy={sy(mask)} r={5} fill="var(--fig-art)" />}
          <text x={sx(1)} y={sy(31)} className="fig-note" style={{ fill: 'var(--fig-ven)' }}>
            Nasensonde
          </text>
          <text x={sx(6.2)} y={sy(57)} className="fig-note" style={{ fill: 'var(--fig-art)' }}>
            Gesichtsmaske
          </text>
        </Axes>
        <g transform="translate(510 50)">
          <text x={0} y={0} className="fig-note">
            Nasensonde
          </text>
          <text x={0} y={26} className="fig-value" style={{ fontSize: 20, fill: 'var(--fig-ven)' }}>
            {Number.isNaN(nasal) ? 'über 6 l/min kaum mehr' : `${de(nasal)} %`}
          </text>
          <text x={0} y={64} className="fig-note">
            Gesichtsmaske
          </text>
          <text x={0} y={90} className="fig-value" style={{ fontSize: 20, fill: 'var(--fig-art)' }}>
            {Number.isNaN(mask) ? 'erst ab 5 l/min' : `${de(mask)} %`}
          </text>
        </g>
      </svg>
      <div className="controls">
        <Slider label="O₂-Flow" min={1} max={10} step={1} value={flow} onChange={setFlow} format={(v) => `${v} l/min`} />
        <p className="muted small">
          Näherungswerte bei normalem Atemminutenvolumen; bei hohem Inspirationsfluss wird mehr Raumluft beigemischt. Höhere Konzentrationen
          erfordern eine Maske mit Reservoir oder eine nichtinvasive Atemunterstützung.
        </p>
      </div>
    </Figure>
  )
}
