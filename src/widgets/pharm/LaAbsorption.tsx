import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { de } from './lib/pkScale'
import { INJECTION_SITES, LOCAL_ANAESTHETICS, laById, maxDose, peakPlasma, volumeFor } from './models/lokalanaesthetika'

/**
 * Derselbe Milligrammwert ist je nach Injektionsort etwas ganz anderes.
 * Die Höchstdosis ist deshalb keine Zahl, sondern eine Zahl plus ein Ort.
 */

const W = 700
const H = 328
const P = { l: 220, r: 128, t: 76 }
const ROW = 34
const BAR_MAX = 300
const SCALE_MAX = 9

export default function LaAbsorption(props: FigureProps) {
  const [id, setId] = useState('lidocain')
  const [mgPerKg, setMgPerKg] = useState(4)
  const [adrenaline, setAdrenaline] = useState(false)
  const [weight, setWeight] = useState(70)
  const drug = laById(id)
  const dose = mgPerKg * weight
  const limit = maxDose(drug, weight, adrenaline)
  const over = dose > limit

  const scale = (v: number) => (Math.min(v, SCALE_MAX) / SCALE_MAX) * BAR_MAX

  return (
    <Figure title="Resorption und Spitzenspiegel nach Injektionsort" interactive {...props}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="chart"
        role="img"
        aria-label={`${drug.name} ${de(dose, 0)} mg: geschätzte Spitzenspiegel nach Injektionsort`}
      >
        <text x={P.l - 200} y={26} className="fig-label">
          Geschätzter Spitzenspiegel im Plasma nach {de(dose, 0)} mg {drug.name}
          {adrenaline ? ' mit Adrenalinzusatz' : ''}
        </text>
        {INJECTION_SITES.map((site, i) => {
          const y = P.t + i * ROW
          const level = peakPlasma(dose, site, adrenaline, weight)
          const danger = level > 5
          return (
            <g key={site.id}>
              <text x={P.l - 12} y={y + 13} textAnchor="end" className="fig-note">
                {site.label}
              </text>
              <rect x={P.l} y={y} width={Math.max(scale(level), 2)} height={18} rx={2} fill={danger ? 'var(--bad)' : 'var(--fig-ven)'} />
            </g>
          )
        })}
        <line x1={P.l + scale(5)} x2={P.l + scale(5)} y1={P.t - 10} y2={P.t + INJECTION_SITES.length * ROW - 8} stroke="var(--fig-art)" strokeWidth={1.4} strokeDasharray="4 4" />
        <text x={P.l + scale(5) + 6} y={P.t - 18} className="fig-note" style={{ fill: 'var(--fig-art)' }}>
          ab etwa 5 µg/ml Warnzeichen
        </text>
        {INJECTION_SITES.map((site, i) => {
          const y = P.t + i * ROW
          const level = peakPlasma(dose, site, adrenaline, weight)
          return (
            <text
              key={`v-${site.id}`}
              x={P.l + scale(level) + 12}
              y={y + 13}
              className="fig-value"
              paintOrder="stroke"
              stroke="var(--surface)"
              strokeWidth={4}
            >
              {de(level, 1)} µg/ml
            </text>
          )
        })}
        <text x={P.l - 200} y={H - 12} className="fig-note">
          Größenordnungen aus dem Modell, keine Messwerte; der einzelne Patient weicht deutlich ab.
        </text>
      </svg>

      <div className="controls">
        <div className="segmented">
          {LOCAL_ANAESTHETICS.filter((d) => d.type === 'Amid').map((d) => (
            <button key={d.id} type="button" className={d.id === id ? 'is-active' : ''} onClick={() => setId(d.id)}>
              {d.name}
            </button>
          ))}
        </div>
        <Slider label="Dosis" value={mgPerKg} min={0.5} max={8} step={0.5} unit="mg/kg" format={(v) => de(v, 1)} onChange={setMgPerKg} />
        <Slider label="Körpergewicht" value={weight} min={40} max={120} step={5} unit="kg" format={(v) => de(v, 0)} onChange={setWeight} />
        <div className="segmented">
          <button type="button" className={adrenaline ? '' : 'is-active'} onClick={() => setAdrenaline(false)}>
            ohne Adrenalin
          </button>
          <button type="button" className={adrenaline ? 'is-active' : ''} onClick={() => setAdrenaline(true)}>
            mit Adrenalin 1:200 000
          </button>
        </div>
        <div className="readout">
          <div>
            <span className="fig-value">{de(limit, 0)} mg</span>
            <span>Höchstdosis für {de(weight, 0)} kg</span>
          </div>
          <div>
            <span className="fig-value">{de(volumeFor(limit, 1), 0)} ml</span>
            <span>das entspricht dieser Menge einer einprozentigen Lösung</span>
          </div>
          <div>
            <span className="fig-value">{over ? 'über der Höchstdosis' : 'innerhalb der Höchstdosis'}</span>
            <span>
              {de(dose, 0)} mg gegenüber {de(limit, 0)} mg
            </span>
          </div>
        </div>
        <p className="fig-note">
          Die Reihenfolge der Resorption lässt sich merken: interkostal, kaudal, epidural, Plexus, Ischiadikus, subkutan.
          Adrenalin senkt den Spiegel um etwa ein Drittel, verlängert die Wirkung und zeigt bei versehentlicher
          intravasaler Lage einen Frequenzanstieg an.
        </p>
      </div>
    </Figure>
  )
}
