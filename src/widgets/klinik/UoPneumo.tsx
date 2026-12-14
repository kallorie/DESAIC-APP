import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { de } from '../physio/lib/scale'
import { pneumoperitoneum, type Position } from './models/urologieortho'

/**
 * Kapnoperitoneum: Einfluss von intraabdominellem Druck und Lagerung auf
 * venösen Rückstrom, Nachlast, Compliance und CO₂-Last.
 */

const POS: [Position, string][] = [
  ['flach', 'Rückenlage'],
  ['kopftief', 'steile Kopftieflage'],
  ['kopfhoch', 'Anti-Trendelenburg'],
]

export default function UoPneumo(props: FigureProps) {
  const [iap, setIap] = useState(12)
  const [pos, setPos] = useState<Position>('kopftief')
  const r = pneumoperitoneum(iap, pos)
  const bars = [
    { label: 'Venöser Rückstrom', v: r.venousReturn * 100, base: 100, fmt: `${de(r.venousReturn * 100, 0)} %` },
    { label: 'Systemischer Widerstand', v: r.svr * 100, base: 100, fmt: `${de(r.svr * 100, 0)} %` },
    { label: 'Compliance', v: 100 - r.complianceLoss, base: 100, fmt: `${de(100 - r.complianceLoss, 0)} %` },
    { label: 'CO₂-Elimination', v: 100 + r.co2Load, base: 100, fmt: `+${de(r.co2Load, 0)} %` },
  ]
  const x = (v: number) => 200 + (v / 160) * 360
  return (
    <Figure title="Kapnoperitoneum und Lagerung" interactive {...props}>
      <div className="chips row">
        {POS.map(([p, label]) => (
          <button key={p} type="button" className={`chip ${p === pos ? 'on' : ''}`} onClick={() => setPos(p)}>
            {label}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 720 210" className="chart" role="img" aria-label={`IAP ${iap} mmHg`}>
        <line x1={x(100)} x2={x(100)} y1={8} y2={150} stroke="var(--fig-line)" strokeDasharray="4 3" />
        <text x={x(100)} y={162} textAnchor="middle" className="fig-note" style={{ fontSize: 10.5 }}>
          Ausgangswert
        </text>
        {bars.map((b, i) => {
          const y0 = 14 + i * 34
          const lo = Math.min(b.v, 100)
          const hi = Math.max(b.v, 100)
          const up = b.v >= 100
          return (
            <g key={b.label}>
              <text x={10} y={y0 + 15} className="fig-note">
                {b.label}
              </text>
              <rect
                x={x(lo)}
                y={y0 + 2}
                width={Math.max(x(hi) - x(lo), 2)}
                height={18}
                rx={3}
                fill={up ? 'var(--fig-art)' : 'var(--fig-ven)'}
                opacity={0.75}
              />
              <text x={x(hi) + 8} y={y0 + 16} className="fig-label" style={{ fontSize: 12 }}>
                {b.fmt}
              </text>
            </g>
          )
        })}
        {r.notes.map((n, i) => (
          <text key={n} x={10} y={186 + i * 18} className="fig-label" style={{ fontSize: 12 }}>
            {n}
          </text>
        ))}
      </svg>
      <div className="controls">
        <Slider label="Intraabdomineller Druck" min={0} max={20} step={1} value={iap} onChange={setIap} format={(v) => `${v} mmHg`} />
        <p className="muted small">
          Die Werte sind illustrativ. Resorbiertes CO₂ erhöht die notwendige Ventilation um etwa ein Viertel bis ein Drittel; ein später,
          steiler Anstieg des etCO₂ lässt an ein Hautemphysem oder einen Kapnothorax denken, ein plötzlicher Abfall mit Kreislaufeinbruch an
          eine CO₂-Embolie.
        </p>
      </div>
    </Figure>
  )
}
