import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { autoregFlow } from './models/ger'

/** Rechtsverschiebung der Autoregulation bei chronischer Hypertonie, wie sie im Alter häufig ist. */

const W = 600
const H = 300
const P = { l: 56, r: 20, t: 20, b: 48 }
const xMax = 200
const yMax = 150

export default function GerAutoregulation(props: FigureProps) {
  const [map, setMap] = useState(65)
  const x = (v: number) => P.l + (v / xMax) * (W - P.l - P.r)
  const y = (v: number) => H - P.b - (v / yMax) * (H - P.t - P.b)
  const line = (lo: number, hi: number) =>
    Array.from({ length: 201 }, (_, i) => i)
      .map((m) => `${x(m).toFixed(1)},${y(Math.min(yMax, autoregFlow(m, lo, hi))).toFixed(1)}`)
      .join(' ')
  const fN = autoregFlow(map, 60, 150)
  const fH = autoregFlow(map, 80, 180)
  return (
    <Figure title="Autoregulation bei chronischer Hypertonie" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Bei MAP ${map} mmHg Durchfluss normoton ${Math.round(fN)} %, hyperton ${Math.round(fH)} %`}>
        {[0, 50, 100, 150].map((v) => (
          <g key={v}>
            <line x1={P.l} x2={W - P.r} y1={y(v)} y2={y(v)} className="grid" />
            <text x={P.l - 8} y={y(v) + 4} textAnchor="end" className="tick">
              {v}
            </text>
          </g>
        ))}
        {[0, 50, 100, 150, 200].map((v) => (
          <text key={v} x={x(v)} y={H - P.b + 18} textAnchor="middle" className="tick">
            {v}
          </text>
        ))}
        <text x={(W + P.l) / 2} y={H - 8} textAnchor="middle" className="axis-label">
          mittlerer arterieller Druck [mmHg]
        </text>
        <text className="axis-label" transform={`translate(14 ${(H - P.b + P.t) / 2}) rotate(-90)`} textAnchor="middle">
          Organdurchblutung [%]
        </text>
        <polyline points={line(60, 150)} className="fig-ven" />
        <polyline points={line(80, 180)} className="fig-art" />
        <text x={x(110)} y={y(100) - 8} className="fig-note" style={{ fill: 'var(--fig-ven)' }}>
          normoton
        </text>
        <text x={x(120)} y={y(100) + 16} className="fig-note" style={{ fill: 'var(--fig-art)' }}>
          chronisch hyperton
        </text>
        <line x1={x(map)} x2={x(map)} y1={P.t} y2={H - P.b} className="fig-dash" />
        <circle cx={x(map)} cy={y(fN)} r={4.5} fill="var(--fig-ven)" />
        <circle cx={x(map)} cy={y(fH)} r={4.5} fill="var(--fig-art)" />
      </svg>
      <div className="readout">
        <div>
          <span className="muted small">normotone Kurve</span>
          <strong>{Math.round(fN)} %</strong>
        </div>
        <div>
          <span className="muted small">hypertone Kurve</span>
          <strong className={fH < 90 ? 'right' : ''}>{Math.round(fH)} %</strong>
        </div>
      </div>
      <div className="controls">
        <Slider label="MAP" value={map} min={30} max={200} step={1} unit="mmHg" onChange={setMap} />
        <p className="muted small">Schematische Plateaukurven; die tatsächlichen Grenzen sind individuell und organabhängig.</p>
      </div>
    </Figure>
  )
}
