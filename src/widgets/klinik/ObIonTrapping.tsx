import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { Axes } from '../physio/lib/chart'
import { de, scales, type Frame } from '../physio/lib/scale'
import { LA_PKA, ionTrappingRatio } from './models/geburt'

/**
 * Ionenfalle: Lokalanästhetika sind schwache Basen. Sinkt der fetale pH, wird
 * ein größerer Anteil im Feten ionisiert und kann nicht zurückdiffundieren;
 * die fetale Gesamtkonzentration steigt über die mütterliche.
 */

const f: Frame = { w: 470, h: 270, pad: { l: 56, r: 14, t: 18, b: 46 }, x: [6.9, 7.4], y: [1, 3] }
const { sx, sy } = scales(f)

export default function ObIonTrapping(props: FigureProps) {
  const [ph, setPh] = useState(7.25)
  const [la, setLa] = useState('lido')
  const a = LA_PKA.find((x) => x.id === la) ?? LA_PKA[0]
  const r = ionTrappingRatio(a.pKa, ph)
  const curve = Array.from({ length: 51 }, (_, i) => {
    const p = 6.9 + i * 0.01
    return `${i ? 'L' : 'M'}${sx(p).toFixed(1)},${sy(Math.min(3, ionTrappingRatio(a.pKa, p))).toFixed(1)}`
  }).join('')
  return (
    <Figure title="Ionenfalle bei fetaler Azidose" interactive {...props}>
      <div className="chips row">
        {LA_PKA.map((x) => (
          <button key={x.id} type="button" className={`chip ${x.id === la ? 'on' : ''}`} onClick={() => setLa(x.id)}>
            {x.name} (pKa {de(x.pKa, 1)})
          </button>
        ))}
      </div>
      <svg
        viewBox="0 0 720 270"
        className="chart"
        role="img"
        aria-label={`Bei fetalem pH ${de(ph, 2)} ist die fetale Gesamtkonzentration ${de(r, 2)}-fach der mütterlichen`}
      >
        <Axes
          f={f}
          xTicks={[6.9, 7, 7.1, 7.2, 7.3, 7.4]}
          yTicks={[1, 1.5, 2, 2.5, 3]}
          xLabel="fetaler pH (mütterlich 7,40)"
          yLabel="fetal : mütterlich"
          xFormat={(v) => de(v, 1)}
          yFormat={(v) => de(v, 1)}
        >
          <path d={curve} fill="none" stroke="var(--fig-art)" strokeWidth={2.4} />
          <circle cx={sx(ph)} cy={sy(Math.min(3, r))} r={5} fill="var(--fig-art)" />
        </Axes>
        <g transform="translate(510 50)">
          <text x={0} y={0} className="fig-note">
            fetaler pH
          </text>
          <text x={0} y={28} className="fig-value" style={{ fontSize: 22, fill: 'var(--text)' }}>
            {de(ph, 2)}
          </text>
          <text x={0} y={62} className="fig-note">
            Gesamtkonzentration fetal
          </text>
          <text x={0} y={90} className="fig-value" style={{ fontSize: 22, fill: 'var(--fig-art)' }}>
            {de(r, 2)} × mütterlich
          </text>
          <text x={0} y={124} className="fig-note" style={{ fontSize: 10.5 }}>
            nur die nichtionisierte Base
          </text>
          <text x={0} y={140} className="fig-note" style={{ fontSize: 10.5 }}>
            passiert die Plazenta
          </text>
        </g>
      </svg>
      <div className="controls">
        <Slider label="fetaler pH" min={6.9} max={7.4} step={0.01} value={ph} onChange={setPh} format={(v) => de(v, 2)} />
        <p className="muted small">
          Gleichgewichtsmodell nach Henderson-Hasselbalch; Proteinbindung und Plazentadurchblutung sind nicht berücksichtigt.
        </p>
      </div>
    </Figure>
  )
}
