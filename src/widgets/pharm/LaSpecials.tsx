import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { Axes } from './lib/pkChart'
import { de, path, scales, type Frame } from './lib/pkScale'
import { LA_SPECIALS, methaemoglobin } from './models/lokalanaesthetika'

/**
 * Prilocain ist das verträglichste Amid und hat doch eine eigene Gefahr:
 * Der Metabolit oxidiert das Hämeisen, und ab einer Schwellendosis wird das
 * klinisch sichtbar.
 */

const f: Frame = { w: 680, h: 300, pad: { l: 60, r: 150, t: 22, b: 54 }, x: [0, 900], y: [0, 35] }

const CURVE: [number, number][] = []
for (let mg = 0; mg <= 900; mg += 10) CURVE.push([mg, methaemoglobin(mg)])

export default function LaSpecials(props: FigureProps) {
  const [dose, setDose] = useState(400)
  const { sx, sy } = scales(f)
  const level = methaemoglobin(dose)

  return (
    <Figure title="Prilocain und die Methämoglobinämie" interactive {...props}>
      <svg viewBox={`0 0 ${f.w} ${f.h}`} className="chart" role="img" aria-label={`Methämoglobinanteil nach ${de(dose, 0)} mg Prilocain`}>
        <Axes
          f={f}
          xTicks={[0, 300, 600, 900]}
          yTicks={[0, 10, 20, 30]}
          xLabel="Dosis Prilocain [mg]"
          yLabel="Methämoglobin [% des Hämoglobins]"
        />
        <rect x={sx(0)} y={sy(20)} width={sx(900) - sx(0)} height={sy(10) - sy(20)} fill="var(--warn)" opacity={0.14} />
        <rect x={sx(0)} y={sy(35)} width={sx(900) - sx(0)} height={sy(20) - sy(35)} fill="var(--bad)" opacity={0.14} />
        <path d={path(f, CURVE)} fill="none" stroke="var(--fig-art)" strokeWidth={2.6} />
        <line x1={sx(dose)} x2={sx(dose)} y1={sy(0)} y2={sy(level)} stroke="var(--fig-line)" strokeWidth={1.2} />
        <circle cx={sx(dose)} cy={sy(level)} r={5} fill="var(--fig-art)" />
        <text x={sx(14)} y={sy(14)} className="fig-note" paintOrder="stroke" stroke="var(--surface)" strokeWidth={4}>
          ab etwa 10 % sichtbare Zyanose
        </text>
        <text x={sx(14)} y={sy(24)} className="fig-note" paintOrder="stroke" stroke="var(--surface)" strokeWidth={4}>
          ab etwa 20 % Behandlung mit Methylenblau
        </text>
        <g transform={`translate(${f.w - f.pad.r + 12} ${f.pad.t + 24})`}>
          <text className="fig-note">bei dieser Dosis</text>
          <text y={24} className="fig-value">
            {de(level, 1)} %
          </text>
          <text y={56} className="fig-note">Höchstdosis</text>
          <text y={78} className="fig-value">
            6 mg/kg
          </text>
          <text y={100} className="fig-note">etwa 420 mg bei 70 kg</text>
        </g>
      </svg>

      <div className="controls">
        <Slider label="Dosis Prilocain" value={dose} min={100} max={900} step={25} unit="mg" format={(v) => de(v, 0)} onChange={setDose} />
        <p className="fig-note">
          Die Pulsoxymetrie zeigt bei Methämoglobinämie unabhängig vom wahren Gehalt Werte um 85 %, weil das
          Methämoglobin beide Wellenlängen ähnlich stark absorbiert. Gemessen wird mit der CO-Oxymetrie aus der
          Blutgasanalyse.
        </p>
        <ul className="fig-note">
          {LA_SPECIALS.map((s) => (
            <li key={s.id}>
              <strong>{s.label}:</strong> {s.detail}
            </li>
          ))}
        </ul>
      </div>
    </Figure>
  )
}
