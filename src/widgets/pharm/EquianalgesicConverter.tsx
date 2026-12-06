import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { equianalgesicDose, morphineEquivalent, potencyById, rotationDose } from './models/opioids'

/**
 * Umrechnung äquianalgetischer Dosen über das Morphin-i.v.-Äquivalent, mit der
 * bei einer Rotation üblichen Dosisminderung wegen unvollständiger
 * Kreuztoleranz.
 */

const W = 560
const H = 300
const PAD = { l: 150, r: 24, t: 24, b: 44 }

const de = (v: number, d = 2) =>
  v.toLocaleString('de-DE', { minimumFractionDigits: 0, maximumFractionDigits: v < 0.1 ? 3 : v < 10 ? d : 0 })

const SHOWN = ['morphin-iv', 'morphin-po', 'piritramid-iv', 'hydromorphon-iv', 'oxycodon-po', 'fentanyl-iv', 'tramadol-po']

export default function EquianalgesicConverter(props: FigureProps) {
  const [fromId, setFrom] = useState('morphin-iv')
  const [dose, setDose] = useState(10)
  const [reduction, setReduction] = useState(30)

  const from = potencyById(fromId)
  const equiv = morphineEquivalent(fromId, dose)
  const rows = SHOWN.filter((id) => id !== fromId).map((id) => ({
    id,
    name: potencyById(id).name,
    equi: equianalgesicDose(fromId, dose, id),
    start: rotationDose(fromId, dose, id, reduction / 100),
  }))
  const max = Math.max(...rows.map((r) => r.equi))
  const barW = (v: number) => Math.max(2, (v / max) * (W - PAD.l - PAD.r))
  const rowH = (H - PAD.t - PAD.b) / rows.length

  return (
    <Figure title="Äquianalgetische Dosen" interactive {...props}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="chart"
        role="img"
        aria-label={`Äquianalgetische Dosen zu ${de(dose)} Milligramm ${from.name}, entsprechend ${de(equiv)} Milligramm Morphin intravenös`}
      >
        {rows.map((r, i) => {
          const yTop = PAD.t + i * rowH
          const h = Math.min(22, rowH - 8)
          return (
            <g key={r.id}>
              <text x={PAD.l - 10} y={yTop + h / 2 + 4} textAnchor="end" className="fig-label">
                {r.name}
              </text>
              <rect x={PAD.l} y={yTop} width={barW(r.equi)} height={h} rx="4" fill="var(--fig-ven)" opacity="0.85" />
              <rect x={PAD.l} y={yTop} width={barW(r.start)} height={h} rx="4" fill="var(--fig-art)" opacity="0.9" />
              <text x={PAD.l + barW(r.equi) + 8} y={yTop + h / 2 + 4} className="fig-value">
                {de(r.equi)} mg
              </text>
            </g>
          )
        })}
        <text x={PAD.l} y={H - 24} className="fig-note">
          blau: äquianalgetische Dosis · rot: Startdosis nach Minderung um {reduction} %
        </text>
        <text x={PAD.l} y={H - 8} className="fig-note">
          {de(dose)} mg {from.name} entsprechen {de(equiv)} mg Morphin i.v.
        </text>
      </svg>

      <div className="controls">
        <div className="row chips">
          {SHOWN.map((id) => (
            <button key={id} className={`chip ${fromId === id ? 'on' : ''}`} onClick={() => setFrom(id)} aria-pressed={fromId === id}>
              {potencyById(id).name}
            </button>
          ))}
        </div>
        <Slider
          label={`Dosis ${from.name}`}
          value={dose}
          min={from.step}
          max={from.step * 40}
          step={from.step}
          unit="mg"
          format={(v) => de(v)}
          onChange={setDose}
        />
        <Slider label="Minderung bei Rotation" value={reduction} min={0} max={50} step={5} unit="%" onChange={setReduction} />
        <p className="muted small">
          Potenzen bezogen auf Morphin 10 mg i.v. Die Tabelle gilt für die Umstellung, nicht als Verordnung: Bei einer Rotation wird die
          errechnete Dosis wegen unvollständiger Kreuztoleranz um 25 bis 50 Prozent vermindert und anschließend titriert. Für Methadon
          gilt kein fester Faktor, weshalb es hier fehlt.
        </p>
      </div>
    </Figure>
  )
}
