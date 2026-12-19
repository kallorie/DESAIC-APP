import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { Axes } from './lib/chart'
import { de, scales, type Frame } from './lib/scale'
import { pulmonaryResistance, pvrCurve } from './models/cardio'

/**
 * Der pulmonale Gefäßwiderstand verläuft U-förmig über dem Lungenvolumen:
 * alveoläre Gefäße werden bei großem Volumen komprimiert, extraalveoläre bei
 * kleinem Volumen durch den fehlenden radialen Zug eingeengt.
 */

const f: Frame = { w: 410, h: 300, pad: { l: 54, r: 14, t: 18, b: 48 }, x: [0.4, 2], y: [0, 1.6] }
const { sx, sy } = scales(f)

const points = pvrCurve()

function path(get: (p: (typeof points)[number]) => number) {
  return points.map((p, i) => `${i ? 'L' : 'M'}${sx(p.volume).toFixed(1)},${sy(get(p)).toFixed(1)}`).join('')
}

export default function PulmonaryResistance(props: FigureProps) {
  const [mpap, setMpap] = useState(16)
  const [pawp, setPawp] = useState(8)
  const [co, setCo] = useState(5)
  const r = pulmonaryResistance(mpap, pawp, co)

  const min = points.reduce((a, b) => (b.total < a.total ? b : a))

  return (
    <Figure title="Pulmonaler Gefäßwiderstand" interactive {...props}>
      <svg viewBox="0 0 720 300" className="chart" role="img" aria-label={`PVR ${de(r.wood, 2)} Wood-Einheiten`}>
        <Axes
          f={f}
          xTicks={[0.5, 1, 1.5, 2]}
          yTicks={[0, 0.4, 0.8, 1.2, 1.6]}
          xLabel="Lungenvolumen (Vielfaches der FRC)"
          yLabel="Widerstand (relativ)"
          xFormat={(x) => de(x, 1)}
          yFormat={(y) => de(y, 1)}
        >
          <path d={path((p) => p.alveolar)} fill="none" stroke="var(--fig-art)" strokeWidth={1.8} strokeDasharray="5 4" />
          <path d={path((p) => p.extraalveolar)} fill="none" stroke="var(--fig-ven)" strokeWidth={1.8} strokeDasharray="5 4" />
          <path d={path((p) => p.total)} fill="none" stroke="var(--brand)" strokeWidth={2.6} />
          <circle cx={sx(min.volume)} cy={sy(min.total)} r={5} fill="var(--brand)" />
        </Axes>
        <g transform="translate(452 44)">
          <text x={0} y={0} className="fig-value" style={{ fontSize: 13, fill: 'var(--fig-art)' }}>
            alveoläre Gefäße: bei Dehnung komprimiert
          </text>
          <text x={0} y={22} className="fig-value" style={{ fontSize: 13, fill: 'var(--fig-ven)' }}>
            extraalveoläre: bei kleinem Volumen eng
          </text>
          <text x={0} y={44} className="fig-value" style={{ fontSize: 13, fill: 'var(--brand)' }}>
            Summe: Minimum nahe der FRC
          </text>
          <text x={0} y={84} className="fig-note">
            PVR = (mPAP − PAWP) / HZV
          </text>
          <text x={0} y={112} className="fig-value" style={{ fontSize: 22, fill: 'var(--brand)' }}>
            {de(r.wood, 2)} Wood
          </text>
          <text x={0} y={136} className="fig-note">
            entspricht {de(r.dyn, 0)} dyn·s·cm⁻⁵
          </text>
          <text x={0} y={166} className="fig-note" style={{ fontSize: 10.5 }}>
            normal unter 2 Wood-Einheiten
          </text>
          <text x={0} y={184} className="fig-note" style={{ fontSize: 10.5 }}>
            pulmonale Hypertonie ab mPAP über 20 mmHg
          </text>
        </g>
      </svg>
      <div className="controls">
        <Slider label="mittlerer Pulmonalarteriendruck" value={mpap} min={10} max={55} step={1} unit=" mmHg" onChange={setMpap} />
        <Slider label="Wedge-Druck" value={pawp} min={4} max={28} step={1} unit=" mmHg" onChange={setPawp} />
        <Slider label="Herzzeitvolumen" value={co} min={2} max={9} step={0.5} format={(v) => `${de(v, 1)} l/min`} onChange={setCo} />
        <p className="muted small">
          Ein hoher mittlerer Pulmonalarteriendruck allein sagt noch nichts über den Widerstand: Steigt zugleich der Wedge-Druck, liegt
          die Ursache links (postkapillär). Ein niedriges Herzzeitvolumen täuscht umgekehrt einen hohen Widerstand vor.
        </p>
      </div>
    </Figure>
  )
}
