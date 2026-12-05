import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { isobole } from './models/pkpd'
import { Axes } from './lib/pkChart'
import { de, path, scales, type Frame } from './lib/pkScale'

/**
 * Isobologramm: Kombinationen zweier Substanzen, die denselben Effekt (hier 50 %) erzeugen.
 * Achsen in Vielfachen der jeweiligen EC50 bei Einzelgabe.
 */

const F: Frame = { w: 520, h: 400, pad: { l: 60, r: 20, t: 20, b: 56 }, x: [0, 1.2], y: [0, 1.2] }

export default function PdIsobologram(props: FigureProps) {
  const [alpha, setAlpha] = useState(4)
  const { sx, sy } = scales(F)
  const as = Array.from({ length: 101 }, (_, i) => i / 100)
  const curve = as.map((a) => [a, isobole(a, alpha)] as [number, number]).filter(([, b]) => Number.isFinite(b))
  const kind = alpha > 0.05 ? 'Synergie' : alpha < -0.05 ? 'Antagonismus' : 'Additivität'
  // Kombination gleicher Anteile: a = b auf der Isobole
  const eq = alpha === 0 ? 0.5 : (-1 + Math.sqrt(1 + alpha)) / alpha
  const saving = (1 - 2 * eq) * 100

  return (
    <Figure title="Isobologramm" interactive {...props}>
      <svg viewBox={`0 0 ${F.w} ${F.h}`} className="chart" role="img" aria-label={`${kind}, Interaktionsparameter ${de(alpha, 1)}`}>
        <Axes
          f={F}
          xTicks={[0, 0.25, 0.5, 0.75, 1]}
          yTicks={[0, 0.25, 0.5, 0.75, 1]}
          xLabel="Hypnotikum [Vielfache der EC50 allein]"
          yLabel="Opioid [Vielfache der EC50 allein]"
          xFormat={(v) => de(v, 2)}
          yFormat={(v) => de(v, 2)}
        >
          <path d={path(F, [[1, 0], [0, 1]])} className="fig-dash" />
          <text x={sx(0.62)} y={sy(0.42)} className="fig-note">
            Additivität
          </text>
          <path d={path(F, curve)} className={alpha >= 0 ? 'fig-art' : 'fig-ven'} />
          <line x1={sx(0)} x2={sx(eq)} y1={sy(eq)} y2={sy(eq)} stroke="var(--fig-cond)" strokeWidth="1.2" strokeDasharray="3 3" />
          <line x1={sx(eq)} x2={sx(eq)} y1={sy(eq)} y2={sy(0)} stroke="var(--fig-cond)" strokeWidth="1.2" strokeDasharray="3 3" />
          <circle cx={sx(eq)} cy={sy(eq)} r="4" fill="var(--fig-cond)" stroke="var(--fig-line)" />
          <circle cx={sx(1)} cy={sy(0)} r="4" fill="var(--fig-line)" />
          <circle cx={sx(0)} cy={sy(1)} r="4" fill="var(--fig-line)" />
          <text x={sx(eq) + 8} y={sy(eq) - 8} className="fig-value">
            {kind}
          </text>
        </Axes>
      </svg>
      <div className="controls">
        <Slider label="Interaktionsparameter α" value={alpha} min={-0.8} max={10} step={0.1} format={(v) => de(v, 1)} onChange={setAlpha} />
        <p className="muted small">
          Bei gleichen Anteilen genügen je {de(eq, 2)} EC50 beider Substanzen; gegenüber der additiven Erwartung (je 0,5) entspricht das
          {saving >= 0 ? ` einer Einsparung von ${de(saving)} %` : ` einem Mehrbedarf von ${de(-saving)} %`}. Modell nach Greco; Propofol und
          Remifentanil verhalten sich für die Unterdrückung von Reaktionen auf Laryngoskopie deutlich synergistisch.
        </p>
      </div>
    </Figure>
  )
}
