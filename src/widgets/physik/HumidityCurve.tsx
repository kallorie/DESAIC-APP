import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { absoluteHumidity } from './models/gasfluss'

/** Sättigungskurve von Wasserdampf: absolute Feuchte gegen Temperatur, mit relativer Feuchte und Zielwerten. */

const X0 = 70
const W = 460
const Y0 = 210
const H = 180
const sx = (t: number) => X0 + (t / 45) * W
const sy = (ah: number) => Y0 - (ah / 70) * H
const fmt = (v: number) => v.toLocaleString('de-DE', { maximumFractionDigits: 0 })

export default function HumidityCurve(props: FigureProps) {
  const [t, setT] = useState(22)
  const [rh, setRh] = useState(50)
  const ah = absoluteHumidity(t, rh)
  const sat = absoluteHumidity(t, 100)
  const ts = Array.from({ length: 46 }, (_, i) => i)
  const curve = ts.map((x, i) => `${i ? 'L' : 'M'}${sx(x)},${sy(absoluteHumidity(x, 100))}`).join(' ')
  const deficit = absoluteHumidity(37, 100) - ah
  return (
    <Figure title="Absolute und relative Feuchte" interactive {...props}>
      <svg viewBox="0 0 720 250" className="chart" role="img" aria-label={`${fmt(ah)} mg/l bei ${t} °C und ${rh} % relativer Feuchte`}>
        <line x1={X0} x2={X0 + W} y1={Y0} y2={Y0} stroke="var(--fig-line)" />
        <line x1={X0} x2={X0} y1={Y0} y2={Y0 - H} stroke="var(--fig-line)" />
        {[0, 10, 20, 30, 37, 45].map((v) => (
          <text key={v} x={sx(v)} y={Y0 + 16} textAnchor="middle" className="fig-note">
            {v}
          </text>
        ))}
        {[0, 20, 40, 60].map((v) => (
          <text key={v} x={X0 - 8} y={sy(v) + 4} textAnchor="end" className="fig-note">
            {v}
          </text>
        ))}
        <text x={X0 + W / 2} y={Y0 + 34} textAnchor="middle" className="fig-label">
          Temperatur [°C]
        </text>
        <text x={18} y={Y0 - H / 2} textAnchor="middle" className="fig-label" transform={`rotate(-90 18 ${Y0 - H / 2})`}>
          absolute Feuchte [mg/l]
        </text>
        <rect x={sx(0)} y={sy(44)} width={W} height={sy(33) - sy(44)} fill="var(--fig-ven)" opacity={0.12} />
        <text x={sx(1)} y={sy(44) - 4} className="fig-note">
          Ziel aktive Befeuchtung 33–44 mg/l
        </text>
        <line x1={sx(0)} x2={sx(45)} y1={sy(30)} y2={sy(30)} stroke="var(--fig-cond)" strokeDasharray="4 3" />
        <text x={sx(1)} y={sy(30) + 13} className="fig-note">
          HME mindestens 30 mg/l
        </text>
        <path d={curve} fill="none" stroke="var(--fig-art)" strokeWidth={2.5} />
        <text x={sx(39)} y={sy(absoluteHumidity(39, 100)) - 6} className="fig-note">
          100 %
        </text>
        <line x1={sx(t)} x2={sx(t)} y1={sy(ah)} y2={sy(sat)} stroke="var(--fig-line)" strokeDasharray="3 3" />
        <circle cx={sx(t)} cy={sy(ah)} r={6} fill="var(--fig-ven)" />
        <text x={560} y={60} className="fig-value" style={{ fontSize: 17 }}>
          {fmt(ah)} mg/l
        </text>
        <text x={560} y={82} className="fig-note">
          Sättigung bei {t} °C: {fmt(sat)} mg/l
        </text>
        <text x={560} y={104} className="fig-note">
          bei 37 °C entspricht das
        </text>
        <text x={560} y={122} className="fig-note">
          {fmt((ah / absoluteHumidity(37, 100)) * 100)} % relativer Feuchte
        </text>
        <text x={560} y={150} className="fig-label" style={{ fill: deficit > 14 ? 'var(--bad)' : 'var(--brand)' }}>
          Defizit {fmt(Math.max(deficit, 0))} mg/l
        </text>
        <text x={560} y={168} className="fig-note">
          bis zur Sättigung bei 37 °C
        </text>
      </svg>
      <div className="controls">
        <Slider label="Gastemperatur" min={0} max={45} step={1} value={t} onChange={setT} format={(v) => `${v} °C`} />
        <Slider label="Relative Feuchte" min={0} max={100} step={5} value={rh} onChange={setRh} format={(v) => `${v} %`} />
        <p className="muted small">
          Trockenes Frischgas aus der Wandversorgung enthält praktisch kein Wasser. Die Atemwege müssen es bis zur isothermen Sättigungsgrenze
          unterhalb der Carina auf 37 °C und 44 mg/l bringen; das Defizit entzieht der Schleimhaut Wasser und Wärme.
        </p>
      </div>
    </Figure>
  )
}
