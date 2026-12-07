import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { Axes } from './lib/pkChart'
import { de, scales, type Frame } from './lib/pkScale'
import { factorActivity, VKA_FACTORS } from './models/gerinnung'

/**
 * Nach Beginn eines Vitamin-K-Antagonisten zerfallen die vorhandenen Faktoren
 * nach ihrer Halbwertszeit. Faktor VII (6 h) fällt zuerst und treibt den frühen
 * INR-Anstieg, während die antithrombotische Wirkung erst mit dem Abfall von
 * Faktor II (60 h) eintritt. Der ebenfalls frühe Abfall von Protein C erklärt
 * die anfängliche Hyperkoagulabilität und die Notwendigkeit einer
 * überlappenden Heparingabe.
 */

const f: Frame = { w: 470, h: 290, pad: { l: 48, r: 16, t: 20, b: 46 }, x: [0, 7], y: [0, 100] }
const { sx, sy } = scales(f)

function curveFor(halfLifeH: number): [number, number][] {
  return Array.from({ length: 29 }, (_, i) => {
    const days = i * 0.25
    return [days, factorActivity(halfLifeH, days * 24)]
  })
}

function line(pts: [number, number][]) {
  return pts.map(([a, b], i) => `${i ? 'L' : 'M'}${sx(a).toFixed(1)},${sy(b).toFixed(1)}`).join('')
}

export default function VkaFactorDecay(props: FigureProps) {
  const [day, setDay] = useState(2)
  const hours = day * 24

  return (
    <Figure title="Vitamin-K-Antagonist: Abfall der Gerinnungsfaktoren" interactive {...props}>
      <svg viewBox="0 0 720 300" className="chart" role="img" aria-label={`Faktorenaktivität am Tag ${de(day, 0)} nach Beginn des Vitamin-K-Antagonisten`}>
        <Axes
          f={f}
          xTicks={[0, 1, 2, 3, 4, 5, 6, 7]}
          yTicks={[0, 25, 50, 75, 100]}
          xLabel="Tage nach Beginn"
          yLabel="Restaktivität [%]"
          xFormat={(v) => de(v, 0)}
          yFormat={(v) => de(v, 0)}
        >
          {VKA_FACTORS.map((fac) => (
            <path key={fac.faktor} d={line(curveFor(fac.halfLifeH))} fill="none" stroke={fac.accent} strokeWidth={2.2} />
          ))}
          <line x1={sx(day)} y1={sy(0)} x2={sx(day)} y2={sy(100)} stroke="var(--fig-line)" strokeWidth={0.8} strokeDasharray="3 3" />
        </Axes>

        <g transform="translate(500 44)">
          <text x={0} y={0} className="fig-note">
            Tag {de(day, 0)}
          </text>
          {VKA_FACTORS.map((fac, i) => (
            <g key={fac.faktor} transform={`translate(0 ${20 + i * 34})`}>
              <rect x={0} y={-9} width={12} height={12} rx={2} fill={fac.accent} />
              <text x={20} y={1} className="fig-value" style={{ fill: 'var(--text)', fontSize: 11 }}>
                {fac.faktor}
              </text>
              <text x={20} y={16} className="fig-note" style={{ fontSize: 10.5 }}>
                {de(factorActivity(fac.halfLifeH, hours), 0)} % · t½ {de(fac.halfLifeH, 0)} h
              </text>
            </g>
          ))}
        </g>
      </svg>

      <div className="controls">
        <Slider label="Tage nach Beginn" value={day} min={0} max={7} step={0.5} unit="d" format={(v) => de(v, 1)} onChange={setDay} />
        <p className="fig-note">
          Der INR steigt früh über den Abfall von Faktor VII, doch erst der langsame Abfall von Faktor II sichert die
          antithrombotische Wirkung. Weil Protein C ebenso früh abfällt, besteht zu Beginn eine transiente
          Hyperkoagulabilität, die eine überlappende Heparingabe (Bridging) erfordert.
        </p>
      </div>
    </Figure>
  )
}
