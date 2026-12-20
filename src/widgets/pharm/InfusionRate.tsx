import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { INFUSION_PRESETS, concentrationUgPerMl, lineDelayMinutes, rateMlPerHour } from './models/kreislauf'
import { de } from './lib/pkScale'

const W = 720
const H = 270

/** Von der Dosis zur Laufrate: Verdünnung, ml/h und die Trägheit der Leitung. */
export default function InfusionRate(props: FigureProps) {
  const [key, setKey] = useState(INFUSION_PRESETS[0].key)
  const [weight, setWeight] = useState(75)
  const [dose, setDose] = useState(0.1)
  const [deadSpace, setDeadSpace] = useState(1.5)
  const p = INFUSION_PRESETS.find((x) => x.key === key)!
  const clamped = Math.min(p.high, Math.max(p.low, dose))
  const rate = rateMlPerHour(p, clamped, weight)
  const delay = lineDelayMinutes(deadSpace, rate)
  const low = rateMlPerHour(p, p.low, weight)
  const high = rateMlPerHour(p, p.high, weight)

  const X0 = 90
  const BAR = 540
  const x = (v: number) => X0 + Math.min(1, v / high) * BAR

  return (
    <Figure title="Von der Dosis zur Laufrate" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`${p.name} ${de(rate, 1)} Milliliter je Stunde`}>
        <text x={16} y={22} className="fig-label">
          {p.name}: {p.mg} mg auf {p.ml} ml entspricht {de(concentrationUgPerMl(p), 0)} µg/ml
        </text>

        <text x={16} y={64} className="fig-note">
          Laufrate
        </text>
        <rect x={X0} y={52} width={BAR} height={18} rx={4} fill="var(--fig-fill)" />
        <rect x={x(low)} y={52} width={Math.max(2, x(high) - x(low))} height={18} rx={4} fill="var(--fig-ven)" opacity={0.3} />
        <rect x={X0} y={52} width={Math.max(2, x(rate) - X0)} height={18} rx={4} fill="var(--brand)" opacity={0.75} />
        <text x={Math.min(W - 90, x(rate) + 8)} y={66} className="fig-value" style={{ fontSize: 14 }}>
          {de(rate, 1)} ml/h
        </text>
        <text x={X0} y={88} className="fig-note">
          üblicher Bereich {de(p.low, 2)} bis {de(p.high, 2)} {p.unit} entspricht {de(low, 1)} bis {de(high, 1)} ml/h
        </text>

        <g transform="translate(16 110)">
          <rect width={340} height={62} rx={6} fill="var(--fig-ven)" opacity={0.14} />
          <text x={14} y={24} className="fig-label" style={{ fontSize: 12.5 }}>
            eingestellte Dosis
          </text>
          <text x={14} y={48} className="fig-value" style={{ fontSize: 17 }}>
            {de(clamped, 2)} {p.unit}
          </text>
        </g>
        <g transform="translate(372 110)">
          <rect width={332} height={62} rx={6} fill={delay > 10 ? 'var(--bad)' : 'var(--fig-ven)'} opacity={0.16} />
          <text x={14} y={24} className="fig-label" style={{ fontSize: 12.5 }}>
            bis eine Änderung ankommt ({de(deadSpace, 1)} ml Totraum)
          </text>
          <text x={14} y={48} className="fig-value" style={{ fontSize: 17 }}>
            {Number.isFinite(delay) ? `${de(delay, 1)} min` : '–'}
          </text>
        </g>
        <text x={16} y={196} className="fig-note">
          {p.note}
        </text>
        <text x={16} y={222} className="fig-note">
          Bei kleinen Laufraten dauert es Minuten, bis eine Änderung wirkt; eine Spülung der Leitung gibt dieselbe Menge als Bolus.
        </text>
        <text x={16} y={246} className="fig-note">
          Rechenweg: Dosis × Gewicht × 60 geteilt durch die Konzentration in µg/ml ergibt die Rate in ml/h.
        </text>
      </svg>

      <div className="controls">
        <div className="chips row">
          {INFUSION_PRESETS.map((x) => (
            <button
              key={x.key}
              type="button"
              className={`chip ${key === x.key ? 'on' : ''}`}
              onClick={() => {
                setKey(x.key)
                setDose(Math.min(x.high, Math.max(x.low, dose)))
              }}
            >
              {x.name}
            </button>
          ))}
        </div>
        <Slider
          label="Dosis"
          value={clamped}
          min={p.low}
          max={p.high}
          step={p.unit === 'µg/min' ? 5 : p.low < 0.1 ? 0.01 : 0.25}
          format={(v) => `${de(v, 2)} ${p.unit}`}
          onChange={setDose}
        />
        <Slider label="Körpergewicht" value={weight} min={40} max={130} step={1} unit="kg" onChange={setWeight} />
        <Slider
          label="Totraum der Leitung"
          value={deadSpace}
          min={0.5}
          max={5}
          step={0.1}
          format={(v) => `${de(v, 1)} ml`}
          onChange={setDeadSpace}
        />
      </div>
    </Figure>
  )
}
