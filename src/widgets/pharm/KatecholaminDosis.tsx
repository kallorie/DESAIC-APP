import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { activations, baselineHaemodynamics, DRUGS, drugByKey, haemodynamics } from './models/kreislauf'

/**
 * Dosisabhängige Wirkung der Katecholamine: Rezeptoraktivierung oben,
 * daraus abgeleitete Hämodynamik unten. Ausgangspunkt ist der
 * vasodilatierte Kreislauf nach Narkoseeinleitung.
 */

const W = 620
const H = 420
const de = (v: number, d = 0) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

const RECEPTORS = [
  { key: 'alpha1' as const, label: 'α₁', color: 'var(--fig-art)' },
  { key: 'beta1' as const, label: 'β₁', color: 'var(--fig-cond)' },
  { key: 'beta2' as const, label: 'β₂', color: 'var(--fig-ven)' },
  { key: 'da1' as const, label: 'DA₁', color: 'var(--violet)' },
]

export default function KatecholaminDosis(props: FigureProps) {
  const [key, setKey] = useState('noradrenalin')
  const drug = drugByKey(key)
  const [dose, setDose] = useState(0.1)

  const d = Math.min(Math.max(dose, drug.range[0]), drug.range[1])
  const a = activations(drug, d)
  const h = haemodynamics(drug, d)
  const base = baselineHaemodynamics()

  const step = drug.range[1] <= 1 ? 0.01 : 0.5
  const barTop = 36
  const barH = 92
  const rows = [
    { label: 'Mitteldruck', unit: 'mmHg', value: h.map, ref: base.map, max: 130, digits: 0 },
    { label: 'Herzfrequenz', unit: '/min', value: h.hr, ref: base.hr, max: 170, digits: 0 },
    { label: 'Herzzeitvolumen', unit: 'l/min', value: h.co, ref: base.co, max: 11, digits: 1 },
    { label: 'Gefäßwiderstand', unit: 'dyn·s·cm⁻⁵', value: h.svr, ref: base.svr, max: 1900, digits: 0 },
    { label: 'splanchnische Perfusion', unit: '× Ausgangswert', value: h.splanchnic, ref: 1, max: 2, digits: 2 },
    { label: 'myokardialer O₂-Verbrauch', unit: '× Ausgangswert', value: h.mvo2, ref: 1, max: 3, digits: 2 },
  ]
  const rowTop = 170
  const rowH = 34
  const barX = 210
  const barW = W - barX - 120

  return (
    <Figure title="Dosisabhängige Wirkung der Katecholamine" interactive {...props}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="chart"
        role="img"
        aria-label={`${drug.name} ${de(d, 2)} Mikrogramm pro Kilogramm und Minute: Mitteldruck ${de(h.map)} Millimeter Quecksilbersäule, Herzfrequenz ${de(h.hr)} pro Minute, Herzzeitvolumen ${de(h.co, 1)} Liter pro Minute`}
      >
        <text x="0" y="16" className="fig-label">
          Rezeptoraktivierung
        </text>
        {RECEPTORS.map((r, i) => {
          const x = 30 + i * 92
          const v = a[r.key]
          const h0 = v * barH
          return (
            <g key={r.key}>
              <rect x={x} y={barTop} width="44" height={barH} fill="none" stroke="var(--fig-line)" strokeWidth="1" opacity="0.5" />
              <rect x={x} y={barTop + barH - h0} width="44" height={h0} fill={r.color} opacity="0.85" />
              <text x={x + 22} y={barTop + barH + 16} textAnchor="middle" className="fig-label">
                {r.label}
              </text>
              <text x={x + 22} y={barTop + barH + 31} textAnchor="middle" className="fig-note">
                {de(v * 100)} %
              </text>
            </g>
          )
        })}

        <text x={420} y={barTop + 14} className="fig-label">
          {drug.name}
        </text>
        <text x={420} y={barTop + 34} className="fig-value">
          {de(d, 2)} µg/kg/min
        </text>
        <text x={420} y={barTop + 54} className="fig-note">
          üblich {de(drug.range[0], 2)} bis {de(drug.range[1], 2)} µg/kg/min
        </text>

        <line x1="0" x2={W} y1="152" y2="152" className="grid" />

        {rows.map((r, i) => {
          const y = rowTop + i * rowH
          const w = Math.max(0, Math.min(1, r.value / r.max)) * barW
          const refX = barX + Math.max(0, Math.min(1, r.ref / r.max)) * barW
          const up = r.value > r.ref * 1.02
          const down = r.value < r.ref * 0.98
          return (
            <g key={r.label}>
              <text x="0" y={y + 4} className="fig-note">
                {r.label}
              </text>
              <rect x={barX} y={y - 9} width={barW} height="14" fill="var(--fig-fill)" />
              <rect x={barX} y={y - 9} width={w} height="14" fill={up ? 'var(--fig-art)' : down ? 'var(--fig-ven)' : 'var(--fig-line)'} opacity="0.8" />
              <line x1={refX} x2={refX} y1={y - 13} y2={y + 9} stroke="var(--fig-line)" strokeWidth="1.6" strokeDasharray="3 2" />
              <text x={barX + barW + 8} y={y + 4} className="fig-value">
                {de(r.value, r.digits)}
              </text>
              <text x={barX + barW + 64} y={y + 4} className="fig-note">
                {r.unit}
              </text>
            </g>
          )
        })}
        <text x={barX} y={H - 12} className="fig-note">
          gestrichelt: Ausgangswert vor der Substanz (Hypotonie nach Einleitung, Mitteldruck {de(base.map)} mmHg)
        </text>
      </svg>

      <div className="controls">
        <div className="row">
          {DRUGS.map((x) => (
            <button
              key={x.key}
              className={`btn small ${x.key === key ? '' : 'secondary'}`}
              onClick={() => {
                setKey(x.key)
                setDose(Math.min(Math.max(dose, x.range[0]), x.range[1]))
              }}
            >
              {x.name}
            </button>
          ))}
        </div>
        <Slider
          label="Dosis"
          value={d}
          min={drug.range[0]}
          max={drug.range[1]}
          step={step}
          unit="µg/kg/min"
          format={(v) => de(v, 2)}
          onChange={setDose}
        />
      </div>
    </Figure>
  )
}
