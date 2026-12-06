import { useMemo, useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { Axes } from './lib/pkChart'
import { de, path, scales, type Frame } from './lib/pkScale'
import {
  NMB_DRUGS,
  clinicalDuration,
  drugById,
  nmbCourse,
  onsetSeconds,
  recoveryToRatio,
  recoveryToTwitch,
} from './models/relaxanzien'

/**
 * Anschlag und Erholung im Vergleich. Die Dosis verkürzt den Anschlag und
 * verlängert die Wirkung; beides ist am selben Verlauf abzulesen.
 */

const f: Frame = { w: 680, h: 340, pad: { l: 56, r: 150, t: 22, b: 54 }, x: [0, 120], y: [0, 1] }

export default function NmbTimeCourse(props: FigureProps) {
  const [id, setId] = useState('rocuronium')
  const [multiple, setMultiple] = useState(2)
  const drug = drugById(id)
  const dose = Number((drug.ed95 * multiple).toFixed(3))
  const { sx, sy } = scales(f)

  const data = useMemo(() => {
    const course = nmbCourse(drug, { dose, minutes: 120, dt: 0.1 })
    return {
      t1: path(f, course.map((p) => [p.t, p.t1] as [number, number])),
      ratio: path(f, course.map((p) => [p.t, p.ratio] as [number, number])),
      onset: onsetSeconds(drug, dose),
      clinical: clinicalDuration(drug, dose),
      recovery: drug.cls === 'depolarisierend' ? recoveryToTwitch(drug, dose, 0.9) : recoveryToRatio(drug, dose),
    }
  }, [drug, dose])

  const depol = drug.cls === 'depolarisierend'

  return (
    <Figure title="Anschlag und Erholung der Muskelrelaxanzien" interactive {...props}>
      <svg
        viewBox={`0 0 ${f.w} ${f.h}`}
        className="chart"
        role="img"
        aria-label={`${drug.name} ${de(dose, 2)} mg/kg: Verlauf von Einzelzuckung und TOF-Ratio`}
      >
        <Axes
          f={f}
          xTicks={[0, 20, 40, 60, 80, 100, 120]}
          yTicks={[0, 0.25, 0.5, 0.75, 1]}
          xLabel="Zeit nach dem Bolus [min]"
          yLabel="Anteil des Ausgangswerts"
          yFormat={(v) => de(v, 2)}
        />
        <line x1={sx(0)} x2={sx(120)} y1={sy(0.9)} y2={sy(0.9)} stroke="var(--fig-line)" strokeWidth={1} strokeDasharray="4 4" />
        <line x1={sx(0)} x2={sx(120)} y1={sy(0.25)} y2={sy(0.25)} stroke="var(--fig-line)" strokeWidth={1} strokeDasharray="2 5" />
        <path d={data.t1} fill="none" stroke="var(--fig-ven)" strokeWidth={2.4} />
        {!depol && <path d={data.ratio} fill="none" stroke="var(--fig-art)" strokeWidth={2.4} />}
        <text x={sx(119)} y={sy(0.9) - 8} textAnchor="end" className="fig-note" paintOrder="stroke" stroke="var(--surface)" strokeWidth={4}>
          Extubationsschwelle 0,9
        </text>
        <text x={sx(119)} y={sy(0.25) - 8} textAnchor="end" className="fig-note" paintOrder="stroke" stroke="var(--surface)" strokeWidth={4}>
          klinische Wirkdauer bis T1 25 %
        </text>

        <g transform={`translate(${f.w - f.pad.r + 12} ${f.pad.t + 16})`}>
          <text className="fig-label">{drug.name}</text>
          <text y={20} className="fig-note">
            {de(dose, 2)} mg/kg
          </text>
          <line x1={0} x2={22} y1={44} y2={44} stroke="var(--fig-ven)" strokeWidth={2.4} />
          <text x={28} y={48} className="fig-note">
            T1
          </text>
          {!depol && (
            <>
              <line x1={0} x2={22} y1={68} y2={68} stroke="var(--fig-art)" strokeWidth={2.4} />
              <text x={28} y={72} className="fig-note">
                TOF-Ratio
              </text>
            </>
          )}
          <text y={106} className="fig-note">
            {drug.cls}
          </text>
          <text y={128} className="fig-note">
            ED95 {de(drug.ed95, 2)} mg/kg
          </text>
        </g>
      </svg>

      <div className="controls">
        <div className="segmented">
          {NMB_DRUGS.map((d) => (
            <button key={d.id} type="button" className={d.id === id ? 'is-active' : ''} onClick={() => setId(d.id)}>
              {d.name}
            </button>
          ))}
        </div>
        <Slider
          label="Dosis als Vielfaches der ED95"
          value={multiple}
          min={1}
          max={5}
          step={0.5}
          unit="× ED95"
          format={(v) => de(v, 1)}
          onChange={setMultiple}
        />
        <div className="readout">
          <div>
            <span className="fig-value">{data.onset} s</span>
            <span>bis zur tiefsten Blockade</span>
          </div>
          <div>
            <span className="fig-value">{de(data.clinical, 0)} min</span>
            <span>klinische Wirkdauer bis T1 25 %</span>
          </div>
          <div>
            <span className="fig-value">{de(data.recovery, 0)} min</span>
            <span>{depol ? 'bis T1 wieder 90 %' : 'bis zur TOF-Ratio 0,9 ohne Antagonist'}</span>
          </div>
        </div>
        <p className="fig-note">{drug.note}</p>
      </div>
    </Figure>
  )
}
