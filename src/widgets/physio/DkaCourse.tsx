import { useMemo, useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { Axes } from './lib/chart'
import { de, scales, type Frame } from './lib/scale'
import { dkaCourse, potassiumRule } from './models/endokrin'

/**
 * Verlauf von Blutzucker und Kalium unter der Therapie der diabetischen
 * Ketoazidose. Der Blutzucker fällt rasch, das Kalium folgt in die Zelle: Ohne
 * Substitution entsteht die gefährlichste Komplikation der Behandlung.
 */

const f: Frame = { w: 430, h: 250, pad: { l: 52, r: 14, t: 16, b: 44 }, x: [0, 12], y: [0, 30] }
const { sx, sy } = scales(f)
const K_MIN = 2
const K_MAX = 6
const ky = (k: number) => sy(((k - K_MIN) / (K_MAX - K_MIN)) * 30)

export default function DkaCourse(props: FigureProps) {
  const [insulin, setInsulin] = useState(0.1)
  const [potassium, setPotassium] = useState(20)
  const course = useMemo(
    () => dkaCourse({ insulin, potassium, glucose0: 28, potassium0: 5, pH0: 7.1 }),
    [insulin, potassium],
  )
  const last = course[course.length - 1]
  const lowest = course.reduce((a, b) => (b.potassium < a.potassium ? b : a))
  const rule = potassiumRule(lowest.potassium)
  const line = (sel: (s: (typeof course)[number]) => number) =>
    course.map((s, i) => `${i ? 'L' : 'M'}${sx(s.t).toFixed(1)},${sel(s).toFixed(1)}`).join('')
  return (
    <Figure title="Ketoazidose unter Therapie: Blutzucker, Kalium und pH" interactive {...props}>
      <svg
        viewBox="0 0 720 250"
        className="chart"
        role="img"
        aria-label={`Nach 12 h Blutzucker ${de(last.glucose, 1)} mmol/l, Kalium ${de(lowest.potassium, 1)} mmol/l`}
      >
        <Axes f={f} xTicks={[0, 2, 4, 6, 8, 10, 12]} yTicks={[0, 10, 20, 30]} xLabel="Stunden" yLabel="Blutzucker [mmol/l]">
          <rect x={sx(0)} y={ky(3.3)} width={sx(12) - sx(0)} height={sy(0) - ky(3.3)} fill="var(--bad)" opacity={0.12} />
          <text x={sx(0.3)} y={ky(3.3) + 16} className="fig-note" style={{ fill: 'var(--bad)' }}>
            Kalium unter 3,3 mmol/l: Insulin zurückstellen
          </text>
          <path d={line((s) => sy(s.glucose))} fill="none" stroke="var(--fig-art)" strokeWidth={2.2} />
          <path d={line((s) => ky(s.potassium))} fill="none" stroke="var(--fig-ven)" strokeWidth={2.2} strokeDasharray="5 3" />
          {[2, 3, 4, 5, 6].map((k) => (
            <g key={k}>
              <line x1={sx(12)} y1={ky(k)} x2={sx(12) + 5} y2={ky(k)} stroke="var(--fig-ven)" strokeWidth={1.2} />
              <text x={sx(12) + 9} y={ky(k) + 4} className="fig-note" style={{ fill: 'var(--fig-ven)' }}>
                {k.toLocaleString('de-DE', { minimumFractionDigits: 1 })}
              </text>
            </g>
          ))}
          <text
            x={sx(12) + 38}
            y={(ky(2) + ky(6)) / 2}
            className="fig-label"
            style={{ fill: 'var(--fig-ven)' }}
            transform={`rotate(90 ${sx(12) + 38} ${(ky(2) + ky(6)) / 2})`}
            textAnchor="middle"
          >
            Kalium [mmol/l]
          </text>
        </Axes>
        <g transform="translate(486 36)">
          <text x={0} y={0} className="fig-note" style={{ fill: 'var(--fig-art)' }}>
            Blutzucker nach 12 h
          </text>
          <text x={0} y={24} className="fig-value" style={{ fontSize: 19, fill: 'var(--fig-art)' }}>
            {de(last.glucose, 1)} mmol/l
          </text>
          <text x={0} y={58} className="fig-note" style={{ fill: 'var(--fig-ven)' }}>
            niedrigstes Kalium
          </text>
          <text x={0} y={82} className="fig-value" style={{ fontSize: 19, fill: lowest.potassium < 3.3 ? 'var(--bad)' : 'var(--fig-ven)' }}>
            {de(lowest.potassium, 1)} mmol/l
          </text>
          <text x={0} y={116} className="fig-note">
            pH nach 12 h {de(last.pH, 2)}
          </text>
          <text x={0} y={140} className="fig-note" style={{ fill: lowest.potassium < 3.3 ? 'var(--bad)' : 'var(--muted)' }}>
            {rule.holdInsulin ? 'Insulin zurückstellen' : 'Kaliumzufuhr ausreichend'}
          </text>
        </g>
      </svg>
      <div className="controls">
        <Slider
          label="Insulinrate"
          min={0.05}
          max={0.2}
          step={0.01}
          value={insulin}
          onChange={setInsulin}
          format={(v) => `${de(v, 2)} E/kg/h`}
        />
        <Slider label="Kaliumzufuhr" min={0} max={40} step={5} value={potassium} onChange={setPotassium} format={(v) => `${v} mmol/h`} />
        <p className="muted small">
          Ausgangswerte: Blutzucker 28 mmol/l, Kalium 5,0 mmol/l, pH 7,10. Der Blutzucker soll um etwa 3–4 mmol/l je Stunde fallen;
          unter 14 mmol/l wird Glukose 10 % zugesetzt, damit die Insulininfusion zur Beendigung der Ketogenese weiterlaufen kann. Ab
          einem Serumkalium unter 3,3 mmol/l wird das Insulin zurückgestellt, bis substituiert ist.
        </p>
      </div>
    </Figure>
  )
}
