import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { Axes } from './lib/pkChart'
import { de, path, scales, type Frame } from './lib/pkScale'
import { laById, unbindingHalfTime, frequencyBlock } from './models/lokalanaesthetika'

/**
 * Use-dependent block: Das Lokalanästhetikum bindet am offenen Kanal und löst
 * sich in der Pause wieder. Lidocain schafft das zwischen zwei Herzaktionen,
 * Bupivacain nicht; daraus folgt der Unterschied in der Kardiotoxizität.
 */

const f: Frame = { w: 680, h: 330, pad: { l: 58, r: 158, t: 22, b: 54 }, x: [0.5, 4], y: [0, 1] }
const SHOWN = ['lidocain', 'ropivacain', 'levobupivacain', 'bupivacain']
const COLORS: Record<string, string> = {
  lidocain: 'var(--fig-ven)',
  ropivacain: 'var(--fig-cond)',
  levobupivacain: 'var(--violet)',
  bupivacain: 'var(--fig-art)',
}

const CURVES = SHOWN.map((id) => {
  const drug = laById(id)
  const pts: [number, number][] = []
  for (let hz = 0.5; hz <= 4.001; hz += 0.05) pts.push([hz, frequencyBlock(drug, hz)])
  return { drug, d: path(f, pts) }
})

export default function LaChannelBlock(props: FigureProps) {
  const [rate, setRate] = useState(1.2)
  const { sx, sy } = scales(f)

  return (
    <Figure title="Frequenzabhängige Blockade des Natriumkanals" interactive {...props}>
      <svg
        viewBox={`0 0 ${f.w} ${f.h}`}
        className="chart"
        role="img"
        aria-label={`Blockadegrad bei einer Herzfrequenz von ${Math.round(rate * 60)} pro Minute`}
      >
        <Axes
          f={f}
          xTicks={[0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4]}
          yTicks={[0, 0.25, 0.5, 0.75, 1]}
          xLabel="Erregungsfrequenz am Herzen [Hz]"
          yLabel="Anteil blockierter Natriumkanäle"
          xFormat={(v) => de(v, 1)}
          yFormat={(v) => de(v, 2)}
        />
        {CURVES.map((c) => (
          <path key={c.drug.id} d={c.d} fill="none" stroke={COLORS[c.drug.id]} strokeWidth={2.4} />
        ))}
        <line x1={sx(rate)} x2={sx(rate)} y1={sy(0)} y2={sy(1)} stroke="var(--fig-line)" strokeWidth={1.2} />
        <text x={sx(rate) + 6} y={sy(0.97)} className="fig-note" paintOrder="stroke" stroke="var(--surface)" strokeWidth={4}>
          {Math.round(rate * 60)}/min
        </text>

        <g transform={`translate(${f.w - f.pad.r + 12} ${f.pad.t + 16})`}>
          {CURVES.slice()
            .sort((a, b) => frequencyBlock(b.drug, rate) - frequencyBlock(a.drug, rate))
            .map((c, i) => (
              <g key={c.drug.id} transform={`translate(0 ${i * 30})`}>
                <line x1={0} x2={20} y1={-4} y2={-4} stroke={COLORS[c.drug.id]} strokeWidth={2.4} />
                <text x={26} className="fig-note">
                  {c.drug.name}
                </text>
                <text x={26} y={15} className="fig-note">
                  {de(frequencyBlock(c.drug, rate) * 100, 0)} % blockiert
                </text>
              </g>
            ))}
        </g>
      </svg>

      <div className="controls">
        <Slider
          label="Herzfrequenz"
          value={rate}
          min={0.5}
          max={4}
          step={0.1}
          unit="Hz"
          format={(v) => de(v, 1)}
          onChange={setRate}
        />
        <div className="readout">
          {['lidocain', 'bupivacain'].map((id) => (
            <div key={id}>
              <span className="fig-value">{de(unbindingHalfTime(laById(id)), 2)} s</span>
              <span>Halbwertszeit der Ablösung vom Kanal: {laById(id).name}</span>
            </div>
          ))}
        </div>
        <p className="fig-note">
          Bei 60 Schlägen pro Minute bleibt Lidocain etwa eine Sekunde Zeit, sich zu lösen, und das genügt. Bupivacain
          braucht dafür ein Vielfaches und sammelt sich deshalb bei Tachykardie an, bis die Erregungsleitung versagt.
          Die Fachliteratur nennt das „fast in, slow out“.
        </p>
      </div>
    </Figure>
  )
}
