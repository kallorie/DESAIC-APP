import { useMemo, useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { Axes } from './lib/pkChart'
import { de, path, scales, type Frame } from './lib/pkScale'
import {
  PRIMING_STRATEGIES,
  clinicalDuration,
  drugById,
  intubationReady,
  primingCourse,
} from './models/relaxanzien'

/**
 * Priming, hohe Dosis und Präkurarisierung im Vergleich. Gezeigt wird die
 * Einzelzuckung; der Anschlag wird vom Beginn der Hauptdosis gerechnet.
 */

const f: Frame = { w: 680, h: 330, pad: { l: 56, r: 150, t: 22, b: 54 }, x: [0, 20], y: [0, 1] }

export default function NmbPriming(props: FigureProps) {
  const [id, setId] = useState('standard')
  const strategy = PRIMING_STRATEGIES.find((s) => s.id === id) ?? PRIMING_STRATEGIES[0]
  const roc = drugById('rocuronium')
  const sux = drugById('succinylcholin')
  const { sx, sy } = scales(f)

  const data = useMemo(() => {
    const prae = strategy.id === 'praekurarisierung'
    const course = primingCourse(roc, strategy, 20, 0.02)
    const start = strategy.interval
    const ready = strategy.dose > 0 ? intubationReady(course, start) : null
    // Bei der Präkurarisierung folgt Succinylcholin; die Vordosis bleibt
    // sichtbar, der eigentliche Block kommt von der depolarisierenden Substanz.
    const sucCourse = prae ? primingCourse(sux, { ...strategy, prime: 0, dose: 1.5 }, 20, 0.02) : null
    return {
      line: path(f, course.map((p) => [p.t, p.t1] as [number, number])),
      sux: sucCourse ? path(f, sucCourse.map((p) => [p.t, p.t1] as [number, number])) : null,
      ready: prae ? intubationReady(sucCourse!, strategy.interval) : ready,
      duration: strategy.dose > 0 ? clinicalDuration(roc, strategy.dose) : clinicalDuration(sux, 1.5),
      start,
    }
  }, [strategy, roc, sux])

  return (
    <Figure title="Den Anschlag beschleunigen: Priming, hohe Dosis, Präkurarisierung" interactive {...props}>
      <svg
        viewBox={`0 0 ${f.w} ${f.h}`}
        className="chart"
        role="img"
        aria-label={`${strategy.label}: Verlauf der Einzelzuckung in den ersten zwanzig Minuten`}
      >
        <Axes
          f={f}
          xTicks={[0, 4, 8, 12, 16, 20]}
          yTicks={[0, 0.25, 0.5, 0.75, 1]}
          xLabel="Zeit nach der ersten Gabe [min]"
          yLabel="Einzelzuckung T1"
          yFormat={(v) => de(v, 2)}
        />
        <line x1={sx(0)} x2={sx(20)} y1={sy(0.05)} y2={sy(0.05)} stroke="var(--fig-line)" strokeWidth={1} strokeDasharray="4 4" />
        <text x={sx(0.3)} y={sy(0.05) - 8} className="fig-note" paintOrder="stroke" stroke="var(--surface)" strokeWidth={4}>
          Intubationstiefe T1 5 %
        </text>
        {data.start > 0 && (
          <line x1={sx(data.start)} x2={sx(data.start)} y1={sy(0)} y2={sy(1)} stroke="var(--fig-line)" strokeWidth={1} strokeDasharray="2 5" />
        )}
        {data.start > 0 && (
          <text x={sx(data.start) + 6} y={sy(0.98)} className="fig-note">
            Hauptdosis
          </text>
        )}
        <path d={data.line} fill="none" stroke="var(--fig-ven)" strokeWidth={2.4} />
        {data.sux && <path d={data.sux} fill="none" stroke="var(--fig-art)" strokeWidth={2.4} />}

        <g transform={`translate(${f.w - f.pad.r + 12} ${f.pad.t + 16})`}>
          <text className="fig-label">Einzelzuckung</text>
          <line x1={0} x2={22} y1={28} y2={28} stroke="var(--fig-ven)" strokeWidth={2.4} />
          <text x={28} y={32} className="fig-note">
            Rocuronium
          </text>
          {data.sux && (
            <>
              <line x1={0} x2={22} y1={52} y2={52} stroke="var(--fig-art)" strokeWidth={2.4} />
              <text x={28} y={56} className="fig-note">
                Succinylcholin
              </text>
            </>
          )}
          <text y={92} className="fig-note">
            ED95 Rocuronium
          </text>
          <text y={112} className="fig-note">
            {de(roc.ed95, 2)} mg/kg
          </text>
        </g>
      </svg>

      <div className="controls">
        <div className="segmented">
          {PRIMING_STRATEGIES.map((s) => (
            <button key={s.id} type="button" className={s.id === id ? 'is-active' : ''} onClick={() => setId(s.id)}>
              {s.label}
            </button>
          ))}
        </div>
        <div className="readout">
          <div>
            <span className="fig-value">{data.ready === null ? '–' : `${data.ready} s`}</span>
            <span>von der Hauptdosis bis zur Intubationstiefe</span>
          </div>
          <div>
            <span className="fig-value">{de(data.duration, 0)} min</span>
            <span>klinische Wirkdauer bis T1 25 %</span>
          </div>
        </div>
        <p className="fig-note">{strategy.note}</p>
      </div>
    </Figure>
  )
}
