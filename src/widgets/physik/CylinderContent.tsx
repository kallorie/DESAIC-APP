import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { Axes } from '../physio/lib/chart'
import { de, scales, type Frame } from '../physio/lib/scale'
import { n2oCylinderPressure, o2CylinderPressure } from './models/gasfluss'

/**
 * Der Manometerdruck misst den Inhalt nur bei einem komprimierten Gas wie
 * Sauerstoff: Dort fällt der Druck linear mit dem Inhalt. Im Lachgaszylinder
 * liegt N₂O als Flüssigkeit vor; das Manometer zeigt den konstanten
 * Sättigungsdampfdruck und fällt erst ab, wenn alle Flüssigkeit verdampft ist.
 * Der Druck ist deshalb kein Maß für den verbleibenden Lachgasvorrat.
 */

const f: Frame = { w: 470, h: 290, pad: { l: 50, r: 16, t: 24, b: 46 }, x: [0, 100], y: [0, 150] }
const { sx, sy } = scales(f)

// Ungerundete Stützpunkte: die Kurven sind stückweise linear
const o2Curve: [number, number][] = [
  [0, 0],
  [100, 137],
]
const n2oCurve: [number, number][] = [
  [0, 0],
  [25, 44],
  [100, 44],
]

function line(pts: [number, number][]) {
  return pts.map(([a, b], i) => `${i ? 'L' : 'M'}${sx(a).toFixed(1)},${sy(b).toFixed(1)}`).join('')
}

export default function CylinderContent(props: FigureProps) {
  const [content, setContent] = useState(60)
  const frac = content / 100
  const o2 = o2CylinderPressure(frac)
  const n2o = n2oCylinderPressure(frac)

  return (
    <Figure title="Manometerdruck und Zylinderinhalt" interactive {...props}>
      <svg
        viewBox="0 0 720 290"
        className="chart"
        role="img"
        aria-label={`Bei ${de(content, 0)} Prozent Inhalt: Sauerstoff ${de(o2, 0)} bar, Lachgas ${de(n2o, 0)} bar`}
      >
        <Axes
          f={f}
          xTicks={[0, 25, 50, 75, 100]}
          yTicks={[0, 50, 100, 150]}
          xLabel="Inhalt [%]"
          yLabel="Manometerdruck [bar]"
          xFormat={(x) => de(x, 0)}
          yFormat={(y) => de(y, 0)}
        >
          <path d={line(o2Curve)} fill="none" stroke="var(--fig-art)" strokeWidth={2.4} />
          <path d={line(n2oCurve)} fill="none" stroke="var(--fig-ven)" strokeWidth={2.4} />
          <line
            x1={sx(content)}
            y1={sy(0)}
            x2={sx(content)}
            y2={sy(150)}
            stroke="var(--fig-line)"
            strokeWidth={0.8}
            strokeDasharray="3 3"
          />
          <circle cx={sx(content)} cy={sy(o2)} r={5} fill="var(--fig-art)" />
          <circle cx={sx(content)} cy={sy(n2o)} r={5} fill="var(--fig-ven)" />
        </Axes>

        <g transform="translate(508 54)">
          <rect x={0} y={-10} width={12} height={12} rx={2} fill="var(--fig-art)" />
          <text x={20} y={0} className="fig-value" style={{ fill: 'var(--text)', fontSize: 11 }}>
            Sauerstoff
          </text>
          <text x={20} y={18} className="fig-value" style={{ fill: 'var(--fig-art)', fontSize: 16 }}>
            {de(o2, 0)} bar
          </text>
          <rect x={0} y={44} width={12} height={12} rx={2} fill="var(--fig-ven)" />
          <text x={20} y={54} className="fig-value" style={{ fill: 'var(--text)', fontSize: 11 }}>
            Lachgas
          </text>
          <text x={20} y={72} className="fig-value" style={{ fill: 'var(--fig-ven)', fontSize: 16 }}>
            {de(n2o, 0)} bar
          </text>
          <text x={0} y={108} className="fig-note" style={{ fontSize: 10.5 }}>
            {frac >= 0.25 ? 'N₂O: flüssig, Druck' : 'N₂O: nur noch Dampf'}
          </text>
          <text x={0} y={124} className="fig-note" style={{ fontSize: 10.5 }}>
            {frac >= 0.25 ? 'konstant' : '→ Druck fällt'}
          </text>
        </g>
      </svg>

      <div className="controls">
        <Slider label="Zylinderinhalt" value={content} min={0} max={100} step={5} unit="%" format={(x) => de(x, 0)} onChange={setContent} />
        <p className="muted small">
          Beim Sauerstoffzylinder zeigt der halbe Druck den halben Inhalt an. Beim Lachgaszylinder bleibt der Druck konstant, solange
          Flüssigkeit vorhanden ist; der Vorrat wird stattdessen durch Wägung bestimmt. Erst wenn die Flüssigkeit verbraucht ist, beginnt
          der Druck zu fallen — ein spätes Warnsignal.
        </p>
      </div>
    </Figure>
  )
}
