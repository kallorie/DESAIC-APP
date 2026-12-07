import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { Axes } from '../physio/lib/chart'
import { de, scales, type Frame } from '../physio/lib/scale'
import { rocAuc, rocPoint } from './models/statistik'

/**
 * Die ROC-Kurve trägt für alle möglichen Grenzwerte die Sensitivität gegen
 * 1 − Spezifität auf. Je weiter sie sich in die linke obere Ecke wölbt, desto
 * besser trennt der Test; die Fläche unter der Kurve (AUC) fasst dies
 * zusammen. Das Verschieben des Grenzwerts tauscht Sensitivität gegen Spezifität.
 */

const f: Frame = { w: 330, h: 300, pad: { l: 50, r: 14, t: 16, b: 46 }, x: [0, 1], y: [0, 1] }
const { sx, sy } = scales(f)

export default function RocCurve(props: FigureProps) {
  const [d, setD] = useState(1.5)
  const [t, setT] = useState(0.8)
  const p = rocPoint(d, t)
  const auc = rocAuc(d)
  const path = Array.from({ length: 121 }, (_, i) => {
    const th = 6 - i * 0.1
    const q = rocPoint(d, th)
    return `${i ? 'L' : 'M'}${sx(1 - q.spec).toFixed(1)},${sy(q.sens).toFixed(1)}`
  }).join('')

  return (
    <Figure title="ROC-Kurve" interactive {...props}>
      <svg
        viewBox="0 0 720 300"
        className="chart"
        role="img"
        aria-label={`AUC ${de(auc, 2)}, Sensitivität ${de(p.sens * 100, 0)}, Spezifität ${de(p.spec * 100, 0)} Prozent`}
      >
        <Axes
          f={f}
          xTicks={[0, 0.5, 1]}
          yTicks={[0, 0.5, 1]}
          xLabel="1 − Spezifität"
          yLabel="Sensitivität"
          xFormat={(x) => de(x, 1)}
          yFormat={(y) => de(y, 1)}
        >
          <line x1={sx(0)} y1={sy(0)} x2={sx(1)} y2={sy(1)} stroke="var(--fig-line)" strokeWidth={0.8} strokeDasharray="4 3" />
          <path d={path} fill="none" stroke="var(--brand)" strokeWidth={2.4} />
          <circle cx={sx(1 - p.spec)} cy={sy(p.sens)} r={5.5} fill="var(--fig-art)" />
        </Axes>
        <g transform="translate(390 50)">
          <text x={0} y={0} className="fig-note">
            Fläche unter der Kurve
          </text>
          <text x={0} y={28} className="fig-value" style={{ fontSize: 24, fill: 'var(--brand)' }}>
            AUC {de(auc, 2)}
          </text>
          <text x={0} y={70} className="fig-note">
            am gewählten Grenzwert
          </text>
          <text x={0} y={94} className="fig-value" style={{ fontSize: 14, fill: 'var(--fig-art)' }}>
            Sensitivität {de(p.sens * 100, 0)} %
          </text>
          <text x={0} y={116} className="fig-value" style={{ fontSize: 14, fill: 'var(--fig-art)' }}>
            Spezifität {de(p.spec * 100, 0)} %
          </text>
          <text x={0} y={150} className="fig-note" style={{ fontSize: 10.5 }}>
            Diagonale: AUC 0,5 (Zufall)
          </text>
          <text x={0} y={168} className="fig-note" style={{ fontSize: 10.5 }}>
            linke obere Ecke: AUC 1 (perfekt)
          </text>
        </g>
      </svg>
      <div className="controls">
        <Slider label="Trennschärfe des Tests" value={d} min={0} max={3.5} step={0.1} format={(v) => de(v, 1)} onChange={setD} />
        <Slider label="Grenzwert" value={t} min={-2} max={4} step={0.1} format={(v) => de(v, 1)} onChange={setT} />
        <p className="muted small">
          Ein niedriger Grenzwert macht den Test sensitiv (Ausschlussdiagnostik), ein hoher spezifisch (Bestätigung). Die Trennschärfe ist
          der Abstand der Messwertverteilungen von Kranken und Gesunden in Standardabweichungen.
        </p>
      </div>
    </Figure>
  )
}
