import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { TBW_FRACTION } from './models/renal'

/**
 * Körperflüssigkeitsräume als Flächenschema: Gesamtkörperwasser,
 * Intra- und Extrazellulärraum mit Interstitium und Plasma, dazu die
 * wichtigsten Ionen je Raum.
 */

const W = 1010
const H = 420
const LEFT = 150
const TOP = 56
const BAR_W = 330
const BAR_H = 300

const de = (v: number, d = 1) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

/** Anteile am Körpergewicht: IZR 40 %, Interstitium 15 %, Plasma 5 %. */
const SHARES = [
  { key: 'izr', label: 'Intrazellulärraum', share: 0.4, fill: 'var(--fig-tissue)', ions: 'K⁺ 140 · Mg²⁺ · Phosphat · Proteine' },
  { key: 'is', label: 'Interstitium', share: 0.15, fill: 'var(--fig-ven)', ions: 'Na⁺ 142 · Cl⁻ 115 · fast proteinfrei' },
  { key: 'plasma', label: 'Plasma', share: 0.05, fill: 'var(--fig-art)', ions: 'Na⁺ 142 · Cl⁻ 103 · Albumin 40 g/l' },
] as const

export default function BodyCompartments(props: FigureProps) {
  const [weight, setWeight] = useState(70)
  const [female, setFemale] = useState(false)
  const fraction = female ? TBW_FRACTION.frau : TBW_FRACTION.mann
  // Die Anteile skalieren mit dem Gesamtkörperwasser; Referenz ist der Mann mit 60 %.
  const scale = fraction / TBW_FRACTION.mann
  const tbw = weight * fraction

  const rows = SHARES.map((s, i) => {
    const litres = weight * s.share * scale
    const h = (s.share / 0.6) * BAR_H
    const above = SHARES.slice(0, i).reduce((sum, p) => sum + p.share, 0)
    return { ...s, litres, y: TOP + (above / 0.6) * BAR_H, h }
  })

  return (
    <Figure title="Körperflüssigkeitsräume" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Aufteilung des Gesamtkörperwassers in Intrazellulärraum, Interstitium und Plasma">
        <text x={LEFT + BAR_W / 2} y="26" textAnchor="middle" className="fig-label">
          Gesamtkörperwasser {de(tbw)} l ({Math.round(fraction * 100)} % von {weight} kg)
        </text>

        {rows.map((r) => (
          <g key={r.key}>
            <rect x={LEFT} y={r.y} width={BAR_W} height={r.h} fill={r.fill} opacity="0.3" stroke="var(--fig-line)" strokeWidth="1.2" />
            <text x={LEFT - 12} y={r.y + r.h / 2 - 4} textAnchor="end" className="fig-label">
              {r.label}
            </text>
            <text x={LEFT - 12} y={r.y + r.h / 2 + 13} textAnchor="end" className="fig-value">
              {de(r.litres)} l · {Math.round(r.share * 100 * scale)} % KG
            </text>
            <text x={LEFT + BAR_W + 12} y={r.y + r.h / 2 + 4} className="fig-note">
              {r.ions}
            </text>
          </g>
        ))}

        {/* Zellmembran und Klammer für den Extrazellulärraum */}
        <line x1={LEFT} x2={LEFT + BAR_W} y1={rows[1].y} y2={rows[1].y} stroke="var(--fig-line)" strokeWidth="2.6" />
        <text x={LEFT + BAR_W / 2} y={rows[1].y - 8} textAnchor="middle" className="fig-note">
          Zellmembran
        </text>
        <path
          d={`M${LEFT + BAR_W + 330},${rows[1].y + 4} h10 v${rows[2].y + rows[2].h - rows[1].y - 8} h-10`}
          fill="none"
          stroke="var(--fig-line)"
          strokeWidth="1.6"
        />
        <text x={LEFT + BAR_W + 346} y={(rows[1].y + rows[2].y + rows[2].h) / 2 - 4} className="fig-label">
          Extrazellulärraum
        </text>
        <text x={LEFT + BAR_W + 346} y={(rows[1].y + rows[2].y + rows[2].h) / 2 + 14} className="fig-value">
          {de(rows[1].litres + rows[2].litres)} l
        </text>

        <text x={LEFT - 100} y={TOP + BAR_H + 34} className="fig-note">
          <tspan x={LEFT - 100} dy="0">
            Die Osmolalität ist in allen Räumen gleich (etwa 290 mosmol/kg).
          </tspan>
          <tspan x={LEFT - 100} dy="18">
            Wasser folgt dem osmotischen, Volumen dem hydrostatischen und onkotischen Gradienten.
          </tspan>
        </text>
      </svg>

      <div className="controls">
        <Slider label="Körpergewicht" value={weight} min={40} max={140} step={1} unit="kg" onChange={setWeight} format={(v) => de(v, 0)} />
        <div className="row">
          <button className={`btn ${female ? 'secondary' : ''}`} onClick={() => setFemale(false)}>
            Mann, 60 % Körperwasser
          </button>
          <button className={`btn ${female ? '' : 'secondary'}`} onClick={() => setFemale(true)}>
            Frau, 50 % Körperwasser
          </button>
        </div>
      </div>
    </Figure>
  )
}
