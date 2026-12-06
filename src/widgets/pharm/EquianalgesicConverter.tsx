import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { POTENCIES, equianalgesicDose, morphineEquivalent, potencyById, rotationDose } from './models/opioids'
import { de } from './lib/pkScale'

/**
 * Umrechnung äquianalgetischer Dosen über das Morphin-i.v.-Äquivalent, mit
 * der bei einer Rotation empfohlenen Verminderung der Startdosis.
 */

const W = 620
const PAD = { l: 170, r: 96, t: 38, b: 26 }
const ROW = 34
const TARGETS = ['morphin-iv', 'morphin-po', 'piritramid-iv', 'hydromorphon-po', 'oxycodon-po', 'fentanyl-iv', 'buprenorphin-sl']

const fmt = (mg: number) => (mg < 0.5 ? `${de(mg * 1000, 0)} µg` : `${de(mg, 1)} mg`)

export default function EquianalgesicConverter(props: FigureProps) {
  const [fromId, setFromId] = useState('morphin-iv')
  const [dose, setDose] = useState(10)
  const from = potencyById(fromId)
  const rows = TARGETS.filter((t) => t !== fromId)
  const h = PAD.t + rows.length * ROW + PAD.b
  const max = Math.max(...rows.map((id) => equianalgesicDose(fromId, dose, id)))
  const barW = W - PAD.l - PAD.r
  const x = (mg: number) => (max ? (mg * barW) / max : 0)

  return (
    <Figure title="Äquianalgetische Dosierung und Opioidrotation" interactive {...props}>
      <svg
        viewBox={`0 0 ${W} ${h}`}
        className="chart"
        role="img"
        aria-label={`${fmt(dose)} ${from.name} entsprechen ${fmt(morphineEquivalent(fromId, dose))} Morphin intravenös`}
      >
        <text x={10} y={14} className="fig-note">
          Balkenlänge in Milligramm · blau: äquianalgetische Dosis
        </text>
        <text x={10} y={26} className="fig-note">
          rot: Startdosis nach Rotation, um 30 % vermindert
        </text>
        {rows.map((id, i) => {
          const y = PAD.t + i * ROW
          const eq = equianalgesicDose(fromId, dose, id)
          const rot = rotationDose(fromId, dose, id)
          return (
            <g key={id}>
              <text x={PAD.l - 10} y={y + 15} textAnchor="end" className="fig-label">
                {potencyById(id).name}
              </text>
              <rect x={PAD.l} y={y} width={x(eq)} height="11" rx="2" fill="var(--fig-ven)" />
              <rect x={PAD.l} y={y + 13} width={x(rot)} height="11" rx="2" fill="var(--fig-art)" />
              <text x={PAD.l + Math.max(x(eq), 2) + 8} y={y + 16} className="fig-note">
                {fmt(eq)}
              </text>
            </g>
          )
        })}
        <text x={PAD.l} y={h - 8} className="fig-note">
          Morphin-i.v.-Äquivalent der Ausgangsdosis: {fmt(morphineEquivalent(fromId, dose))}
        </text>
      </svg>
      <div className="controls">
        <div className="row">
          {POTENCIES.filter((p) => ['morphin-iv', 'morphin-po', 'piritramid-iv', 'oxycodon-po', 'fentanyl-iv'].includes(p.id)).map(
            (p) => (
              <button key={p.id} className={`btn ${p.id === fromId ? '' : 'secondary'}`} onClick={() => setFromId(p.id)}>
                {p.name}
              </button>
            ),
          )}
        </div>
        <Slider
          label={`Dosis ${from.name}`}
          value={dose}
          min={from.step}
          max={from.step * 20}
          step={from.step}
          format={(v) => fmt(v)}
          onChange={setDose}
        />
        <p className="muted small">
          Die Umrechnung läuft über das Morphin-i.v.-Äquivalent. Wegen unvollständiger Kreuztoleranz wird bei der Rotation nur etwa
          zwei Drittel der errechneten Dosis angesetzt und der Rest nach Wirkung titriert. Lernhilfe, keine Verordnung.
        </p>
      </div>
    </Figure>
  )
}
