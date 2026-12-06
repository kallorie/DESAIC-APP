import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { de, scales, type Frame } from './lib/scale'
import { GLUCOSE_NORMAL, insulinGlucagonBalance } from './models/endokrin'

/**
 * Insulin und Glukagon halten den Blutzucker in einem engen Band. Über etwa
 * 5,5 mmol/l überwiegt Insulin und senkt die Glukose, darunter überwiegt
 * Glukagon und hebt sie. Der Schieber verschiebt das Gleichgewicht.
 */

const f: Frame = { w: 470, h: 280, pad: { l: 40, r: 16, t: 24, b: 44 }, x: [2, 15], y: [-1, 1] }
const { sx, sy } = scales(f)

const curve: [number, number][] = Array.from({ length: 53 }, (_, i) => {
  const g = 2 + (i / 52) * 13
  return [g, insulinGlucagonBalance(g)]
})

function line(pts: [number, number][]) {
  return pts.map(([a, b], i) => `${i ? 'L' : 'M'}${sx(a).toFixed(1)},${sy(b).toFixed(1)}`).join('')
}

export default function GlucoseBalance(props: FigureProps) {
  const [glucose, setGlucose] = useState(5.5)
  const bal = insulinGlucagonBalance(glucose)
  const [n0, n1] = GLUCOSE_NORMAL.nuechtern
  const regime = bal > 0.15 ? 'Insulin überwiegt' : bal < -0.15 ? 'Glukagon überwiegt' : 'Gleichgewicht'
  const color = bal > 0.15 ? 'var(--fig-ven)' : bal < -0.15 ? 'var(--fig-art)' : 'var(--muted)'

  return (
    <Figure title="Insulin und Glukagon im Gleichgewicht" interactive {...props}>
      <svg viewBox="0 0 700 280" className="chart" role="img" aria-label={`Hormonbalance bei einem Blutzucker von ${de(glucose, 1)} mmol/l`}>
        <g>
          {/* Normbereich */}
          <rect x={sx(n0)} y={f.pad.t} width={sx(n1) - sx(n0)} height={f.h - f.pad.t - f.pad.b} style={{ fill: 'var(--fig-ven)' }} opacity={0.08} />
          <line x1={sx(2)} y1={sy(0)} x2={sx(15)} y2={sy(0)} stroke="var(--fig-line)" strokeWidth={1} />
          {[2, 4, 6, 8, 10, 12, 15].map((v) => (
            <text key={v} x={sx(v)} y={f.h - f.pad.b + 18} textAnchor="middle" className="tick">
              {de(v, 0)}
            </text>
          ))}
          <text x={(sx(2) + sx(15)) / 2} y={f.h - 8} textAnchor="middle" className="axis-label">
            Blutzucker [mmol/l]
          </text>
          <text x={sx(2.3)} y={sy(0.82)} className="fig-note" style={{ fill: 'var(--fig-ven)' }}>
            ↑ Insulin
          </text>
          <text x={sx(10.5)} y={sy(-0.78)} className="fig-note" style={{ fill: 'var(--fig-art)' }}>
            ↓ Glukagon
          </text>
          <path d={line(curve)} fill="none" stroke="var(--brand)" strokeWidth={2.4} />
          <line x1={sx(glucose)} y1={sy(-1)} x2={sx(glucose)} y2={sy(bal)} stroke="var(--fig-line)" strokeWidth={0.8} strokeDasharray="3 3" />
          <circle cx={sx(glucose)} cy={sy(bal)} r={5} style={{ fill: color }} />
        </g>

        <g transform="translate(510 56)">
          <text x={0} y={0} className="fig-value" style={{ fill: color }}>
            {regime}
          </text>
          <text x={0} y={30} className="fig-value" style={{ fill: 'var(--fig-ven)' }}>
            Insulin senkt:
          </text>
          <text x={0} y={48} className="fig-note">
            Aufnahme, Glykogen,
          </text>
          <text x={0} y={64} className="fig-note">
            hemmt Lipolyse
          </text>
          <text x={0} y={96} className="fig-value" style={{ fill: 'var(--fig-art)' }}>
            Glukagon hebt:
          </text>
          <text x={0} y={114} className="fig-note">
            Glykogenolyse,
          </text>
          <text x={0} y={130} className="fig-note">
            Glukoneogenese
          </text>
          <text x={0} y={162} className="fig-note">
            Nüchtern 3,9–5,5 mmol/l
          </text>
        </g>
      </svg>

      <div className="controls">
        <Slider label="Blutzucker" value={glucose} min={2} max={15} step={0.5} unit="mmol/l" format={(v) => de(v, 1)} onChange={setGlucose} />
        <p className="fig-note">
          Insulin ist das einzige blutzuckersenkende Hormon; ihm stehen mit Glukagon, Kortisol, Adrenalin und
          Wachstumshormon mehrere steigernde gegenüber. Das erklärt die perioperative Hyperglykämieneigung unter
          Stress und Steroiden.
        </p>
      </div>
    </Figure>
  )
}
