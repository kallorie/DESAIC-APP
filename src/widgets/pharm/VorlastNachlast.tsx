import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { cyanideAdvice, DILATOR_BASE, DILATORS, dilatorByKey, dilatorEffect } from './models/vasodilatatoren'

/**
 * Venöse gegen arterielle Dilatation: Die Regler zeigen, wie sich
 * Füllungsdruck, Schlagvolumen, Mitteldruck, Reflexfrequenz und
 * myokardialer Sauerstoffverbrauch unterschiedlich verhalten. Die
 * Substanzschaltflächen setzen die Regler auf das jeweilige Profil.
 */

const W = 620
const H = 350
const de = (v: number, d = 0) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

export default function VorlastNachlast(props: FigureProps) {
  const [venous, setVenous] = useState(85)
  const [arterial, setArterial] = useState(25)
  const [betaBlock, setBetaBlock] = useState(false)
  const [key, setKey] = useState('ntg')

  const drug = dilatorByKey(key)
  const e = dilatorEffect(venous / 100, arterial / 100, betaBlock ? 0 : 1)
  const base = dilatorEffect(0, 0, 1)
  const snp = key === 'snp'
  const advice = cyanideAdvice(4, 12)

  const rows = [
    { label: 'enddiastolischer Druck', unit: 'mmHg', value: e.lvedp, ref: base.lvedp, max: 20, digits: 0 },
    { label: 'Schlagvolumen', unit: 'ml', value: e.sv, ref: base.sv, max: 110, digits: 0 },
    { label: 'Herzfrequenz', unit: '/min', value: e.hr, ref: base.hr, max: 130, digits: 0 },
    { label: 'Herzzeitvolumen', unit: 'l/min', value: e.co, ref: base.co, max: 10, digits: 1 },
    { label: 'Mitteldruck', unit: 'mmHg', value: e.map, ref: base.map, max: 110, digits: 0 },
    { label: 'Koronarperfusionsdruck', unit: 'mmHg', value: e.cpp, ref: base.cpp, max: 75, digits: 0 },
    { label: 'myokardialer O₂-Verbrauch', unit: '× Ausgang', value: e.mvo2, ref: 1, max: 1.8, digits: 2 },
  ]
  const barX = 196
  const barW = W - barX - 118
  const top = 34
  const rowH = 36

  return (
    <Figure title="Venöse und arterielle Dilatation im Vergleich" interactive {...props}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="chart"
        role="img"
        aria-label={`Vasodilatation: enddiastolischer Druck ${de(e.lvedp)} mmHg, Mitteldruck ${de(e.map)} mmHg, Herzfrequenz ${de(e.hr)} pro Minute`}
      >
        <text x="0" y="14" className="fig-label">
          {drug.name}
        </text>
        <text x={barX} y="14" className="fig-note">
          venös {de(venous)} % · arteriell {de(arterial)} %{betaBlock ? ' · Reflex durch Betablocker aufgehoben' : ''}
        </text>
        {rows.map((r, i) => {
          const y = top + i * rowH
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
              <text x={barX + barW + 56} y={y + 4} className="fig-note">
                {r.unit}
              </text>
            </g>
          )
        })}
        <text x="0" y={H - 10} className="fig-note">
          gestrichelt: Ausgangswert (Mitteldruck {de(DILATOR_BASE.map)} mmHg) · rot: Zunahme, blau: Abnahme
        </text>
      </svg>

      <div className="controls">
        <div className="row">
          {DILATORS.map((d) => (
            <button
              key={d.key}
              className={`btn small ${d.key === key ? '' : 'secondary'}`}
              onClick={() => {
                setKey(d.key)
                setVenous(d.venous * 100)
                setArterial(d.arterial * 100)
              }}
            >
              {d.name}
            </button>
          ))}
        </div>
        <Slider label="venöse Dilatation" value={venous} min={0} max={100} step={5} unit="%" onChange={setVenous} />
        <Slider label="arterielle Dilatation" value={arterial} min={0} max={100} step={5} unit="%" onChange={setArterial} />
        <div className="row">
          <button className={`btn small ${betaBlock ? '' : 'secondary'}`} onClick={() => setBetaBlock(!betaBlock)}>
            Betablocker vorweg
          </button>
        </div>
        <p className="muted small">
          {drug.note}
          {snp ? ` · ${advice.text}` : ''}
        </p>
      </div>
    </Figure>
  )
}
