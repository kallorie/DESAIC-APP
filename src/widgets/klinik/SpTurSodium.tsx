import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { turSodium } from './sp'

/** TUR-Syndrom: Verdünnungshyponatriämie durch eingeschwemmte natriumfreie Spüllösung. */

const W = 600
const H = 290
const P = { l: 56, r: 20, t: 20, b: 48 }
const NA0 = 140

export default function SpTurSodium(props: FigureProps) {
  const [kg, setKg] = useState(75)
  const [vol, setVol] = useState(1.5)
  const [rate, setRate] = useState(20)
  const x = (v: number) => P.l + (v / 4) * (W - P.l - P.r)
  const y = (na: number) => H - P.b - ((na - 105) / 40) * (H - P.t - P.b)
  const pts = Array.from({ length: 81 }, (_, i) => i * 0.05)
    .map((v) => `${x(v).toFixed(1)},${y(turSodium(NA0, kg, v)).toFixed(1)}`)
    .join(' ')
  const na = turSodium(NA0, kg, vol)
  const zone = na >= 130 ? 'meist asymptomatisch' : na >= 120 ? 'Übelkeit, Unruhe, Sehstörungen, Hypertonie und Bradykardie' : 'Krampfanfälle, Koma, Lungenödem, Kreislaufversagen'
  const minutes = Math.round((vol * 1000) / rate)
  return (
    <Figure title="TUR-Syndrom: Natriumabfall durch Einschwemmung" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Bei ${vol} Litern Einschwemmung und ${kg} kg Serumnatrium etwa ${Math.round(na)} mmol/l`}>
        <rect x={P.l} y={y(130)} width={W - P.l - P.r} height={y(120) - y(130)} fill="var(--fig-cond)" opacity={0.15} />
        <rect x={P.l} y={y(120)} width={W - P.l - P.r} height={y(105) - y(120)} fill="var(--fig-art)" opacity={0.15} />
        {[105, 110, 120, 130, 140, 145].map((v) => (
          <g key={v}>
            <line x1={P.l} x2={W - P.r} y1={y(v)} y2={y(v)} className="grid" />
            <text x={P.l - 8} y={y(v) + 4} textAnchor="end" className="tick">
              {v}
            </text>
          </g>
        ))}
        {[0, 1, 2, 3, 4].map((v) => (
          <text key={v} x={x(v)} y={H - P.b + 18} textAnchor="middle" className="tick">
            {v}
          </text>
        ))}
        <text x={(W + P.l) / 2} y={H - 8} textAnchor="middle" className="axis-label">
          eingeschwemmte Spüllösung [l]
        </text>
        <text className="axis-label" transform={`translate(14 ${(H - P.b + P.t) / 2}) rotate(-90)`} textAnchor="middle">
          Serumnatrium [mmol/l]
        </text>
        <text x={W - P.r - 6} y={y(125) + 4} textAnchor="end" className="fig-note">
          symptomatisch
        </text>
        <text x={W - P.r - 6} y={y(112) + 4} textAnchor="end" className="fig-note">
          schwer
        </text>
        <polyline points={pts} className="fig-art" />
        <circle cx={x(vol)} cy={y(na)} r={5} fill="var(--fig-art)" />
      </svg>
      <div className="readout">
        <div>
          <span className="muted small">Serumnatrium</span>
          <strong className={na < 125 ? 'right' : ''}>{Math.round(na)} mmol/l</strong>
          <span className="muted small">{zone}</span>
        </div>
        <div>
          <span className="muted small">Zeit bis zu dieser Menge</span>
          <strong>{minutes} min</strong>
          <span className="muted small">bei {rate} ml/min Einschwemmung</span>
        </div>
      </div>
      <div className="controls">
        <Slider label="Eingeschwemmt" value={vol} min={0} max={4} step={0.1} unit="l" format={(v) => v.toLocaleString('de-DE', { minimumFractionDigits: 1 })} onChange={setVol} />
        <Slider label="Körpergewicht" value={kg} min={50} max={110} step={1} unit="kg" onChange={setKg} />
        <Slider label="Einschwemmrate" value={rate} min={10} max={60} step={5} unit="ml/min" onChange={setRate} />
        <p className="muted small">
          Reines Verdünnungsmodell mit Gesamtkörperwasser 50 % des Körpergewichts. Die tatsächliche Hyponatriämie ist oft
          geringer, weil ein Teil der Flüssigkeit in den Extrazellulärraum und das Peritoneum abwandert; die Hypoosmolalität wird
          zusätzlich durch Glycin und seinen Abbau zu Ammoniak beeinflusst.
        </p>
      </div>
    </Figure>
  )
}
