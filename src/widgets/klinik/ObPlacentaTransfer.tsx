import Figure, { type FigureProps } from '../../components/Figure'
import { de } from '../physio/lib/scale'
import { OPIOID_FM } from './models/geburt'

/** Plazentarer Übergang systemischer Opioide als Verhältnis fetaler zu mütterlicher Konzentration. */

const L = 130
const BW = 440
const ROW = 30

export default function ObPlacentaTransfer(props: FigureProps) {
  const H = 40 + OPIOID_FM.length * ROW + 50
  return (
    <Figure title="Plazentagängigkeit der Opioide" {...props}>
      <svg viewBox={`0 0 720 ${H}`} className="chart" role="img" aria-label={OPIOID_FM.map((o) => `${o.name} ${de(o.fm, 2)}`).join(', ')}>
        <text x={L} y={20} className="fig-label">
          F/M-Ratio (fetale : mütterliche Plasmakonzentration)
        </text>
        {[0, 0.25, 0.5, 0.75, 1].map((v) => (
          <g key={v}>
            <line x1={L + v * BW} y1={30} x2={L + v * BW} y2={34 + OPIOID_FM.length * ROW} stroke="var(--fig-grid)" />
            <text x={L + v * BW} y={50 + OPIOID_FM.length * ROW} textAnchor="middle" className="fig-note">
              {de(v, 2)}
            </text>
          </g>
        ))}
        {OPIOID_FM.map((o, i) => {
          const y = 36 + i * ROW
          const c = o.fm >= 0.9 ? 'var(--fig-art)' : o.fm >= 0.6 ? 'var(--fig-cond)' : 'var(--fig-ven)'
          return (
            <g key={o.name}>
              <text x={L - 10} y={y + 16} textAnchor="end" className="fig-label">
                {o.name}
              </text>
              <rect x={L} y={y + 4} width={o.fm * BW} height={18} rx={3} fill={c} />
              <text x={L + o.fm * BW + 8} y={y + 17} className="fig-value" style={{ fontSize: 12 }}>
                {de(o.fm, 2)}
              </text>
            </g>
          )
        })}
        <text x={L} y={H - 8} className="fig-note">
          Pethidin zusätzlich mit aktivem Metaboliten Norpethidin und langer Halbwertszeit beim Neugeborenen
        </text>
      </svg>
    </Figure>
  )
}
