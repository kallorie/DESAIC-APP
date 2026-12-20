import { useMemo, useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { Axes } from './lib/pkChart'
import { de, path, scales, type Frame } from './lib/pkScale'
import {
  MAGNESIUM_TARGET,
  clinicalDuration,
  drugById,
  magnesiumEffect,
  nmbCourse,
  recoveryToRatio,
} from './models/relaxanzien'

/**
 * Magnesium bei Präeklampsie und die nichtdepolarisierende Blockade: Der
 * Dosisbedarf sinkt, die Erholung verzögert sich.
 */

const f: Frame = { w: 680, h: 330, pad: { l: 56, r: 152, t: 22, b: 54 }, x: [0, 120], y: [0, 1] }

export default function NmbMagnesium(props: FigureProps) {
  const [level, setLevel] = useState(2.5)
  const roc = drugById('rocuronium')
  const effect = magnesiumEffect(level)
  const { sx, sy } = scales(f)

  const data = useMemo(() => {
    const base = nmbCourse(roc, { dose: 0.6, minutes: 120, dt: 0.1 })
    const withMg = nmbCourse(roc, { dose: 0.6, minutes: 120, dt: 0.1, slow: effect.slow })
    return {
      base: path(f, base.map((p) => [p.t, p.t1] as [number, number])),
      mg: path(f, withMg.map((p) => [p.t, p.t1] as [number, number])),
      duration: clinicalDuration(roc, 0.6, effect.slow),
      recovery: recoveryToRatio(roc, 0.6, 0.9, effect.slow),
      baseRecovery: recoveryToRatio(roc, 0.6, 0.9),
      dose: 0.6 * effect.doseFactor,
    }
  }, [roc, effect.slow, effect.doseFactor])

  const bandText =
    effect.band === 'normal'
      ? 'unterhalb des therapeutischen Bereichs'
      : effect.band === 'therapeutisch'
        ? 'therapeutischer Bereich bei Präeklampsie'
        : 'oberhalb des therapeutischen Bereichs: Reflexverlust und Atemschwäche'

  return (
    <Figure title="Magnesium und die nichtdepolarisierende Blockade" interactive {...props}>
      <svg
        viewBox={`0 0 ${f.w} ${f.h}`}
        className="chart"
        role="img"
        aria-label={`Rocuronium 0,6 mg/kg bei einem Serummagnesium von ${de(level, 1)} mmol/l`}
      >
        <Axes
          f={f}
          xTicks={[0, 20, 40, 60, 80, 100, 120]}
          yTicks={[0, 0.25, 0.5, 0.75, 1]}
          xLabel="Zeit nach dem Bolus [min]"
          yLabel="Einzelzuckung T1"
          yFormat={(v) => de(v, 2)}
        />
        <line x1={sx(0)} x2={sx(120)} y1={sy(0.25)} y2={sy(0.25)} stroke="var(--fig-line)" strokeWidth={1} strokeDasharray="4 4" />
        <text x={sx(119)} y={sy(0.25) - 8} textAnchor="end" className="fig-note" paintOrder="stroke" stroke="var(--surface)" strokeWidth={4}>
          klinische Wirkdauer bis T1 25 %
        </text>
        <path d={data.base} fill="none" stroke="var(--fig-cond)" strokeWidth={2} strokeDasharray="5 4" />
        <path d={data.mg} fill="none" stroke="var(--fig-ven)" strokeWidth={2.4} />

        <g transform={`translate(${f.w - f.pad.r + 12} ${f.pad.t + 16})`}>
          <text className="fig-label">Rocuronium</text>
          <text y={20} className="fig-note">
            0,6 mg/kg
          </text>
          <line x1={0} x2={22} y1={46} y2={46} stroke="var(--fig-cond)" strokeWidth={2} strokeDasharray="5 4" />
          <text x={28} y={50} className="fig-note">
            ohne Magnesium
          </text>
          <line x1={0} x2={22} y1={70} y2={70} stroke="var(--fig-ven)" strokeWidth={2.4} />
          <text x={28} y={74} className="fig-note">
            unter Magnesium
          </text>
          <text y={110} className="fig-note">
            Zielbereich
          </text>
          <text y={130} className="fig-note">
            {de(MAGNESIUM_TARGET.low, 1)} bis {de(MAGNESIUM_TARGET.high, 1)} mmol/l
          </text>
        </g>
      </svg>

      <div className="controls">
        <Slider
          label="Serummagnesium"
          value={level}
          min={0.8}
          max={5}
          step={0.1}
          unit="mmol/l"
          format={(v) => de(v, 1)}
          onChange={setLevel}
        />
        <div className="readout">
          <div>
            <span className="fig-value">{de(data.dose, 2)} mg/kg</span>
            <span>Dosis statt 0,60 mg/kg</span>
          </div>
          <div>
            <span className="fig-value">{de(data.duration, 0)} min</span>
            <span>klinische Wirkdauer bis T1 25 %</span>
          </div>
          <div>
            <span className="fig-value">{de(data.recovery, 0)} min</span>
            <span>bis zur TOF-Ratio 0,9, sonst {de(data.baseRecovery, 0)} min</span>
          </div>
        </div>
        <p className="fig-note">{bandText}</p>
      </div>
    </Figure>
  )
}
