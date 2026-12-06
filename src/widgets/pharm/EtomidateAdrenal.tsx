import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { Axes } from './lib/pkChart'
import { de, path, scales, type Frame } from './lib/pkScale'
import { adrenalSuppressionHours, cortisolCourse } from './models/ivanaesthetika'

/**
 * Eine einzige Einleitungsdosis Etomidat hemmt die 11β-Hydroxylase so weit,
 * dass die Kortisolantwort auf den operativen Reiz für Stunden ausbleibt.
 */

const f: Frame = { w: 680, h: 330, pad: { l: 58, r: 150, t: 22, b: 54 }, x: [0, 36], y: [0, 34] }

export default function EtomidateAdrenal(props: FigureProps) {
  const [stress, setStress] = useState(1)
  const { sx, sy } = scales(f)

  const curve = (etomidate: boolean) => {
    const pts: [number, number][] = []
    for (let h = 0; h <= 36; h += 0.25) pts.push([h, cortisolCourse(h, etomidate, stress)])
    return path(f, pts)
  }

  const peakOhne = cortisolCourse(2, false, stress)
  const peakMit = cortisolCourse(2, true, stress)
  const dauer = adrenalSuppressionHours()

  return (
    <Figure title="Kortisolantwort nach einer Einleitungsdosis Etomidat" interactive {...props}>
      <svg viewBox={`0 0 ${f.w} ${f.h}`} className="chart" role="img" aria-label={`Kortisol mit Etomidat ${de(peakMit, 0)} statt ${de(peakOhne, 0)} µg/dl`}>
        <Axes f={f} xTicks={[0, 6, 12, 18, 24, 30, 36]} yTicks={[0, 10, 20, 30]} xLabel="Zeit nach der Einleitung [h]" yLabel="Kortisol im Serum [µg/dl]" />
        <path d={curve(false)} fill="none" stroke="var(--fig-ven)" strokeWidth={2} strokeDasharray="6 4" />
        <path d={curve(true)} fill="none" stroke="var(--fig-art)" strokeWidth={2.4} />
        <line x1={sx(0)} x2={sx(36)} y1={sy(12)} y2={sy(12)} stroke="var(--fig-line)" strokeWidth={1} strokeDasharray="3 3" />
        <text x={sx(35.4)} y={sy(12) - 6} textAnchor="end" className="fig-note">
          Ruhewert
        </text>
        <line x1={sx(2)} x2={sx(2)} y1={sy(peakMit)} y2={sy(peakOhne)} stroke="var(--fig-line)" strokeWidth={1.2} />
        <text x={sx(2) + 8} y={sy((peakMit + peakOhne) / 2)} className="fig-note" paintOrder="stroke" stroke="var(--surface)" strokeWidth={4}>
          fehlende Antwort
        </text>

        <g transform={`translate(${f.w - f.pad.r + 12} ${f.pad.t + 16})`}>
          <line x1={0} x2={24} y1={-4} y2={-4} stroke="var(--fig-ven)" strokeWidth={2} strokeDasharray="6 4" />
          <text x={30} className="fig-note">
            ohne Etomidat
          </text>
          <line x1={0} x2={24} y1={22} y2={22} stroke="var(--fig-art)" strokeWidth={2.4} />
          <text x={30} y={26} className="fig-note">
            mit Etomidat
          </text>
          <text y={64} className="fig-note">
            Hemmung messbar
          </text>
          <text y={84} className="fig-value">
            etwa {de(dauer, 0)} h
          </text>
        </g>
      </svg>

      <div className="controls">
        <Slider label="Stärke des operativen Reizes" value={stress} min={0} max={1.6} step={0.1} format={(v) => (v === 0 ? 'kein Reiz' : `${de(v * 100, 0)} %`)} onChange={setStress} />
        <div className="readout">
          <div>
            <span className="fig-value">{de(peakOhne, 0)} µg/dl</span>
            <span>Höchstwert ohne Etomidat</span>
          </div>
          <div>
            <span className="fig-value">{de(peakMit, 0)} µg/dl</span>
            <span>Höchstwert nach Etomidat</span>
          </div>
        </div>
        <p className="fig-note">
          Vereinfachte Darstellung des beschriebenen Verlaufs. Entscheidend ist nicht der Ruhewert, sondern die fehlende
          Antwort auf den Reiz: Wer sie braucht, etwa im septischen Schock, ist mit einer anderen Substanz besser bedient.
        </p>
      </div>
    </Figure>
  )
}
