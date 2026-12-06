import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { Axes } from './lib/chart'
import { de, scales, type Frame } from './lib/scale'
import { VISCO_LIMITS, VISCO_NORMAL, VISCO_PATTERNS, amplitudeAt, viscoAmplitude, type ViscoParams } from './models/haemostase'

/**
 * Die viskoelastische Kurve beantwortet vier Fragen in einem Bild: Wann
 * beginnt die Gerinnung, wie schnell wächst das Gerinnsel, wie fest wird es,
 * und wird es wieder aufgelöst.
 */

const f: Frame = { w: 700, h: 340, pad: { l: 56, r: 178, t: 26, b: 56 }, x: [0, 3600], y: [-70, 70] }

function trace(p: ViscoParams) {
  const { sx, sy } = scales(f)
  let up = ''
  let down = ''
  for (let t = 0; t <= 3600; t += 20) {
    const a = viscoAmplitude(p, t) / 2
    up += `${t === 0 ? 'M' : 'L'}${sx(t).toFixed(1)},${sy(a).toFixed(1)}`
    down = `L${sx(t).toFixed(1)},${sy(-a).toFixed(1)}` + down
  }
  return `${up}${down}Z`
}

export default function ViscoelasticTrace(props: FigureProps) {
  const [sel, setSel] = useState('fibrinogenmangel')
  const [assay, setAssay] = useState<'extem' | 'fibtem'>('extem')
  const pattern = VISCO_PATTERNS.find((p) => p.id === sel)!
  const base = VISCO_NORMAL[assay]
  const params: ViscoParams = { ...base, ...(assay === 'extem' ? pattern.extem : pattern.fibtem) }
  const { sx, sy } = scales(f)

  const a5 = amplitudeAt(params, 5)
  const mcfReached = viscoAmplitude(params, params.ct + 1800)
  const low =
    assay === 'fibtem'
      ? mcfReached < VISCO_LIMITS.mcfFibtem
      : params.ct > VISCO_LIMITS.ctExtem || a5 < VISCO_LIMITS.a5Extem

  return (
    <Figure title="Viskoelastische Kurve und ihre Muster" interactive {...props}>
      <svg viewBox={`0 0 ${f.w} ${f.h}`} className="chart" role="img" aria-label={`Viskoelastische Kurve, ${assay.toUpperCase()}, Muster ${pattern.label}`}>
        <Axes
          f={f}
          xTicks={[0, 600, 1200, 1800, 2400, 3000, 3600]}
          yTicks={[-60, -40, -20, 0, 20, 40, 60]}
          xLabel="Zeit [min]"
          yLabel="Amplitude [mm]"
          xFormat={(v) => de(v / 60, 0)}
          yFormat={(v) => de(Math.abs(v), 0)}
        />
        <path d={trace(VISCO_NORMAL[assay])} fill="var(--fig-line)" opacity={0.14} />
        <path d={trace(params)} fill="var(--fig-art)" opacity={0.3} stroke="var(--fig-art)" strokeWidth={1.6} />

        {/* Kenngrößen */}
        <line x1={sx(params.ct)} x2={sx(params.ct)} y1={sy(-66)} y2={sy(66)} stroke="var(--fig-ven)" strokeWidth={1.2} strokeDasharray="4 3" />
        <text x={sx(params.ct) + 5} y={sy(58)} className="fig-note" style={{ fill: 'var(--fig-ven)' }}>
          CT
        </text>
        <line x1={sx(params.ct + 300)} x2={sx(params.ct + 300)} y1={sy(-a5 / 2)} y2={sy(a5 / 2)} stroke="var(--fig-cond)" strokeWidth={1.4} />
        <text x={sx(params.ct + 300) + 5} y={sy(a5 / 2) - 6} className="fig-note" style={{ fill: 'var(--fig-cond)' }}>
          A5
        </text>
        <line x1={sx(params.ct + 1800)} x2={sx(params.ct + 1800)} y1={sy(-mcfReached / 2)} y2={sy(mcfReached / 2)} stroke="var(--violet)" strokeWidth={1.4} />
        <text x={sx(params.ct + 1800) + 5} y={sy(mcfReached / 2) - 6} className="fig-note" style={{ fill: 'var(--violet)' }}>
          MCF
        </text>

        <g transform={`translate(${f.w - f.pad.r + 14} ${f.pad.t + 18})`}>
          <text className="fig-label">{assay === 'extem' ? 'EXTEM' : 'FIBTEM'}</text>
          <text y={22} className="fig-note">
            CT {de(params.ct, 0)} s
          </text>
          <text y={40} className="fig-note">
            A5 {de(a5, 0)} mm
          </text>
          <text y={58} className="fig-note">
            MCF {de(mcfReached, 0)} mm
          </text>
          <text y={76} className="fig-note">
            ML30 {de(params.ml * 100, 0)} %
          </text>
          <text y={104} className="fig-value" style={{ fill: low ? 'var(--bad)' : 'var(--fig-ven)' }}>
            {low ? 'behandlungsbedürftig' : 'im Bereich'}
          </text>
          <text y={132} className="fig-note">
            grau: Normalkurve
          </text>
        </g>
      </svg>

      <div className="controls">
        <div className="segmented">
          {VISCO_PATTERNS.map((p) => (
            <button key={p.id} type="button" className={p.id === sel ? 'is-active' : ''} onClick={() => setSel(p.id)}>
              {p.label}
            </button>
          ))}
        </div>
        <div className="segmented">
          <button type="button" className={assay === 'extem' ? 'is-active' : ''} onClick={() => setAssay('extem')}>
            EXTEM
          </button>
          <button type="button" className={assay === 'fibtem' ? 'is-active' : ''} onClick={() => setAssay('fibtem')}>
            FIBTEM
          </button>
        </div>
        <div className="readout">
          <div>
            <span className="fig-value">{pattern.label}</span>
            <span>{pattern.deutung}</span>
          </div>
          <div>
            <span className="fig-value">Maßnahme</span>
            <span>{pattern.massnahme}</span>
          </div>
        </div>
        <p className="fig-note">
          FIBTEM hemmt die Thrombozyten mit Cytochalasin D, sodass allein der Fibrinanteil der Festigkeit übrig bleibt.
          Die Differenz zwischen EXTEM und FIBTEM steht deshalb für den Beitrag der Thrombozyten. Die Kurven sind
          modelliert und ersetzen keine gemessenen Referenzbereiche des eigenen Geräts.
        </p>
      </div>
    </Figure>
  )
}
