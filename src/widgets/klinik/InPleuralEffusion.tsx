import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { PLEURAL_CONDITIONS, SAFE_DRAINAGE_ML, lightCriteria } from './models/innere'

const W = 720

/** Transsudat oder Exsudat: die Kriterien nach Light und die Folgen. */
export default function InPleuralEffusion(props: FigureProps) {
  const [proteinRatio, setProteinRatio] = useState(0.4)
  const [ldhRatio, setLdhRatio] = useState(0.5)
  const [effusionLdh, setEffusionLdh] = useState(150)
  const serumLimit = 250
  const r = lightCriteria({ proteinRatio, ldhRatio, effusionLdh, serumLdhUpperLimit: serumLimit })
  const colour = r.exudate ? 'var(--fig-art)' : 'var(--fig-ven)'

  const rows = [
    { label: 'Eiweißquotient', value: proteinRatio, limit: 0.5, max: 1, fmt: (v: number) => v.toFixed(2).replace('.', ',') },
    { label: 'LDH-Quotient', value: ldhRatio, limit: 0.6, max: 1.2, fmt: (v: number) => v.toFixed(2).replace('.', ',') },
    { label: 'LDH im Erguss', value: effusionLdh, limit: (2 / 3) * serumLimit, max: 500, fmt: (v: number) => `${Math.round(v)} U/l` },
  ]
  const X0 = 190
  const BAR = 420

  return (
    <Figure title="Transsudat oder Exsudat" interactive {...props}>
      <svg viewBox={`0 0 ${W} 250`} className="chart" role="img" aria-label={r.exudate ? 'Exsudat' : 'Transsudat'}>
        <text x={16} y={22} className="fig-label">
          Kriterien nach Light: ein erfülltes Kriterium genügt für ein Exsudat
        </text>
        {rows.map((row, i) => {
          const y = 42 + i * 42
          const met = row.value > row.limit
          return (
            <g key={row.label}>
              <text x={16} y={y + 16} className="fig-note">
                {row.label}
              </text>
              <rect x={X0} y={y} width={BAR} height={18} rx={4} fill="var(--fig-fill)" />
              <rect x={X0} y={y} width={Math.max(2, Math.min(1, row.value / row.max) * BAR)} height={18} rx={4} fill={met ? 'var(--fig-art)' : 'var(--fig-ven)'} />
              <line x1={X0 + (row.limit / row.max) * BAR} y1={y - 4} x2={X0 + (row.limit / row.max) * BAR} y2={y + 22} stroke="var(--fig-cond)" strokeWidth={1.6} strokeDasharray="4 3" />
              <text x={X0 + BAR + 10} y={y + 14} className="fig-value" style={{ fontSize: 12 }}>
                {row.fmt(row.value)}
              </text>
            </g>
          )
        })}
        <g transform="translate(16 176)">
          <rect width={W - 32} height={58} rx={6} fill={colour} opacity={0.18} />
          <text x={14} y={24} className="fig-value" style={{ fontSize: 16, fill: colour }}>
            {r.exudate ? 'Exsudat' : 'Transsudat'}
          </text>
          <text x={14} y={44} className="fig-note">
            {r.exudate
              ? `erfüllt: ${r.met.join(' · ')}`
              : 'kein Kriterium erfüllt: Herzinsuffizienz, Leberzirrhose oder nephrotisches Syndrom sind die häufigen Ursachen'}
          </text>
        </g>
      </svg>

      <div className="controls">
        <Slider
          label="Eiweiß Erguss / Serum"
          value={proteinRatio}
          min={0.1}
          max={1}
          step={0.01}
          format={(v) => v.toFixed(2).replace('.', ',')}
          onChange={setProteinRatio}
        />
        <Slider label="LDH Erguss / Serum" value={ldhRatio} min={0.1} max={1.2} step={0.01} format={(v) => v.toFixed(2).replace('.', ',')} onChange={setLdhRatio} />
        <Slider label="LDH im Erguss" value={effusionLdh} min={50} max={500} step={10} unit="U/l" onChange={setEffusionLdh} />
        <p className="fig-note">
          Obere Serumnorm der LDH hier {serumLimit} U/l. Je Sitzung werden höchstens etwa {SAFE_DRAINAGE_ML} ml abgelassen, sonst droht ein
          Reexpansionsödem.
        </p>
        <ul className="muted small">
          {PLEURAL_CONDITIONS.map((c) => (
            <li key={c.id}>
              <strong>{c.label}:</strong> {c.sign} – {c.action}
            </li>
          ))}
        </ul>
      </div>
    </Figure>
  )
}
