import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { Axes } from './lib/chart'
import { de, path, scales, type Frame } from './lib/scale'
import { clearanceClass, extractionRatio, hepaticClearance } from './models/leber'

/**
 * Die hepatische Clearance hängt von Fluss, intrinsischer Clearance und
 * Proteinbindung ab. Bei hoher Extraktion begrenzt der Fluss die Clearance,
 * bei niedriger die Enzymkapazität. Die Schieber verändern beide Größen und
 * verschieben den Arbeitspunkt auf der Kurve.
 */

const f: Frame = { w: 460, h: 300, pad: { l: 58, r: 20, t: 24, b: 48 }, x: [0, 2000], y: [0, 2000] }
const { sx, sy } = scales(f)

export default function HepaticClearance(props: FigureProps) {
  const [flow, setFlow] = useState(1500)
  const [intrinsic, setIntrinsic] = useState(300)
  const [unbound, setUnbound] = useState(0.5)

  const e = extractionRatio({ flow, intrinsic, unbound })
  const cl = hepaticClearance({ flow, intrinsic, unbound })
  const klasse = clearanceClass(e)
  const curve = Array.from({ length: 41 }, (_, i) => {
    const q = (i / 40) * 2000
    return [q, hepaticClearance({ flow: q, intrinsic, unbound })] as [number, number]
  })

  const text = {
    fluss: 'Flusslimitiert: Die Clearance folgt dem Leberblutfluss. First-Pass-Effekt und Abhängigkeit von Herzzeitvolumen und Vasopressoren.',
    intermediär: 'Intermediär: Fluss und Enzymkapazität zählen beide.',
    kapazität: 'Kapazitätslimitiert: Die Clearance hängt an Enzymaktivität und freiem Anteil, kaum am Fluss. Empfindlich für Induktion, Hemmung und Hypoalbuminämie.',
  }[klasse]

  return (
    <Figure title="Hepatische Clearance und Extraktionsrate" interactive {...props}>
      <svg viewBox="0 0 700 300" className="chart" role="img" aria-label={`Hepatische Clearance bei einer Extraktionsrate von ${de(e, 2)}`}>
        <Axes
          f={f}
          xTicks={[0, 500, 1000, 1500, 2000]}
          yTicks={[0, 500, 1000, 1500, 2000]}
          xLabel="Leberblutfluss [ml/min]"
          yLabel="Clearance [ml/min]"
        >
          {/* Ceiling CL = Q (E = 1) */}
          <line x1={sx(0)} y1={sy(0)} x2={sx(2000)} y2={sy(2000)} stroke="var(--fig-line)" strokeWidth={0.8} strokeDasharray="4 4" />
          <text x={sx(1600)} y={sy(1750)} className="fig-note">
            E = 1
          </text>
          <path d={path(f, curve)} fill="none" stroke="var(--fig-art)" strokeWidth={2.4} />
          <line x1={sx(flow)} y1={sy(0)} x2={sx(flow)} y2={sy(cl)} stroke="var(--fig-line)" strokeWidth={0.8} strokeDasharray="3 3" />
          <circle cx={sx(flow)} cy={sy(cl)} r={5} fill="var(--fig-art)" />
        </Axes>

        <g transform="translate(500 44)">
          <text x={0} y={0} className="fig-note">
            Extraktionsrate
          </text>
          <text x={0} y={26} className="fig-value" style={{ fill: 'var(--fig-art)', fontSize: 22 }}>
            {de(e, 2)}
          </text>
          <text x={0} y={58} className="fig-note">
            Clearance
          </text>
          <text x={0} y={82} className="fig-value" style={{ fontSize: 18 }}>
            {de(cl, 0)} ml/min
          </text>
          <text x={0} y={120} className="fig-label" style={{ fill: klasse === 'fluss' ? 'var(--fig-art)' : klasse === 'kapazität' ? 'var(--fig-ven)' : 'var(--warn)' }}>
            {klasse === 'fluss' ? 'flusslimitiert' : klasse === 'kapazität' ? 'kapazitätslimitiert' : 'intermediär'}
          </text>
          <text x={0} y={148} className="fig-note">
            E = fu · CLint
          </text>
          <text x={0} y={164} className="fig-note">
            ────────────
          </text>
          <text x={0} y={182} className="fig-note">
            Q + fu · CLint
          </text>
        </g>
      </svg>

      <div className="controls">
        <Slider label="Leberblutfluss" value={flow} min={200} max={2000} step={100} unit="ml/min" format={(v) => de(v, 0)} onChange={setFlow} />
        <Slider label="Intrinsische Clearance" value={intrinsic} min={20} max={5000} step={20} unit="ml/min" format={(v) => de(v, 0)} onChange={setIntrinsic} />
        <Slider label="Freier Anteil" value={unbound} min={0.05} max={1} step={0.05} format={(v) => de(v * 100, 0)} unit="%" onChange={setUnbound} />
        <p className="fig-note">{text}</p>
      </div>
    </Figure>
  )
}
