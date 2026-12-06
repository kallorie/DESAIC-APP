import { useMemo, useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { Axes } from './lib/pkChart'
import { de, path, scales, type Frame } from './lib/pkScale'
import { flumazenilShift, gabaResponse } from './models/ivanaesthetika'

/**
 * Benzodiazepine öffnen keinen Kanal, sie verschieben die Kurve: dieselbe
 * Menge GABA wirkt stärker. Flumazenil nimmt die Verschiebung zurück.
 */

const f: Frame = { w: 680, h: 330, pad: { l: 58, r: 150, t: 22, b: 56 }, x: [0.3, 100], y: [0, 1], logX: true }

export default function GabaModulation(props: FigureProps) {
  const [shift, setShift] = useState(4)
  const [flumazenil, setFlumazenil] = useState(0)
  const [direct, setDirect] = useState(0)
  const { sx, sy } = scales(f)
  const effective = flumazenilShift(shift, flumazenil)

  const curve = (s: number, d: number) => {
    const pts: [number, number][] = []
    for (let i = 0; i <= 120; i++) {
      const g = 0.3 * (100 / 0.3) ** (i / 120)
      pts.push([g, gabaResponse(g, s, d)])
    }
    return path(f, pts)
  }

  const base = useMemo(() => curve(1, 0), [])
  const shifted = curve(effective, direct)
  const ec50 = 10 / effective

  return (
    <Figure title="GABA-A-Rezeptor: Verschiebung der Dosis-Wirkungs-Kurve" interactive {...props}>
      <svg viewBox={`0 0 ${f.w} ${f.h}`} className="chart" role="img" aria-label={`Verschiebung um den Faktor ${de(effective, 1)}`}>
        <Axes
          f={f}
          xTicks={[0.3, 1, 3, 10, 30, 100]}
          yTicks={[0, 0.25, 0.5, 0.75, 1]}
          xLabel="GABA-Konzentration am Rezeptor [willkürliche Einheit]"
          yLabel="Anteil geöffneter Kanäle"
          xFormat={(v) => de(v, v < 1 ? 1 : 0)}
          yFormat={(v) => de(v, 2)}
        />
        <path d={base} fill="none" stroke="var(--fig-line)" strokeWidth={2} strokeDasharray="6 4" />
        <path d={shifted} fill="none" stroke="var(--fig-art)" strokeWidth={2.4} />
        <line x1={sx(ec50)} x2={sx(ec50)} y1={sy(0)} y2={sy(0.5)} stroke="var(--fig-art)" strokeWidth={1} strokeDasharray="3 3" />
        <line x1={sx(10)} x2={sx(10)} y1={sy(0)} y2={sy(0.5)} stroke="var(--fig-line)" strokeWidth={1} strokeDasharray="3 3" />

        <g transform={`translate(${f.w - f.pad.r + 12} ${f.pad.t + 16})`}>
          <line x1={0} x2={24} y1={-4} y2={-4} stroke="var(--fig-line)" strokeWidth={2} strokeDasharray="6 4" />
          <text x={30} className="fig-note">
            ohne Substanz
          </text>
          <line x1={0} x2={24} y1={22} y2={22} stroke="var(--fig-art)" strokeWidth={2.4} />
          <text x={30} y={26} className="fig-note">
            mit Substanz
          </text>
          <text y={64} className="fig-note">
            Verschiebung
          </text>
          <text y={84} className="fig-value">
            {de(effective, 1)}fach
          </text>
          <text y={118} className="fig-note">
            halbe Wirkung bei
          </text>
          <text y={138} className="fig-value">
            {de(ec50, 1)}
          </text>
        </g>
      </svg>

      <div className="controls">
        <Slider label="Verschiebung durch den Modulator (Benzodiazepin, Propofol, Etomidat)" value={shift} min={1} max={10} step={0.5} format={(v) => `${de(v, 1)}fach`} onChange={setShift} />
        <Slider label="Flumazenil" value={flumazenil} min={0} max={10} step={0.5} format={(v) => de(v, 1)} onChange={setFlumazenil} />
        <Slider label="direkte Öffnung ohne GABA (hohe Konzentration von Propofol oder Etomidat)" value={direct} min={0} max={0.6} step={0.05} format={(v) => `${de(v * 100, 0)} %`} onChange={setDirect} />
        <p className="fig-note">
          Der Modulator verschiebt die Kurve nach links, ohne den Höchstwert zu ändern. Erst die direkte Öffnung hebt die Kurve
          an und erklärt, warum Propofol allein eine Narkose erzeugt, ein Benzodiazepin allein aber nicht.
        </p>
      </div>
    </Figure>
  )
}
