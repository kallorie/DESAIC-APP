import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { Axes } from './lib/pkChart'
import { de, scales, type Frame } from './lib/pkScale'
import { prophylaxisCoverage } from './models/weitere'

/**
 * Die Gewebekonzentration des prophylaktischen Antibiotikums zum Hautschnitt
 * hängt vom Abstand der Gabe ab. Optimal ist die Applikation 0 bis 60 Minuten vor
 * dem Schnitt: Zu spät ist der Spiegel noch nicht aufgebaut, zu früh schon wieder
 * abgefallen. Eine Gabe nach dem Schnitt ist unzureichend.
 */

const f: Frame = { w: 470, h: 290, pad: { l: 48, r: 16, t: 20, b: 46 }, x: [-60, 180], y: [0, 100] }
const { sx, sy } = scales(f)

const curve: [number, number][] = Array.from({ length: 49 }, (_, i) => {
  const t = -60 + i * 5
  return [t, prophylaxisCoverage(t)]
})

function line(pts: [number, number][]) {
  return pts.map(([a, b], i) => `${i ? 'L' : 'M'}${sx(a).toFixed(1)},${sy(b).toFixed(1)}`).join('')
}

export default function AntibioticTiming(props: FigureProps) {
  const [minutes, setMinutes] = useState(45)
  const cov = prophylaxisCoverage(minutes)
  const optimal = minutes >= 0 && minutes <= 60
  const color = optimal ? 'var(--fig-ven)' : cov >= 60 ? 'var(--fig-cond)' : 'var(--bad)'

  return (
    <Figure title="Antibiotikaprophylaxe: Zeitpunkt der Gabe" interactive {...props}>
      <svg viewBox="0 0 720 290" className="chart" role="img" aria-label={`Gewebekonzentration ${de(cov, 0)} Prozent bei Gabe ${de(minutes, 0)} Minuten vor Schnitt`}>
        <Axes
          f={f}
          xTicks={[-60, 0, 60, 120, 180]}
          yTicks={[0, 25, 50, 75, 100]}
          xLabel="Minuten vor Hautschnitt"
          yLabel="Gewebespiegel [%]"
          xFormat={(v) => de(v, 0)}
          yFormat={(v) => de(v, 0)}
        >
          {/* optimales Fenster 0–60 min */}
          <rect x={sx(0)} y={sy(100)} width={sx(60) - sx(0)} height={sy(0) - sy(100)} fill="var(--fig-ven)" opacity={0.1} />
          <path d={line(curve)} fill="none" stroke="var(--brand)" strokeWidth={2.4} />
          <line x1={sx(0)} y1={sy(0)} x2={sx(0)} y2={sy(100)} stroke="var(--fig-line)" strokeWidth={0.8} strokeDasharray="2 3" />
          <line x1={sx(minutes)} y1={sy(0)} x2={sx(minutes)} y2={sy(cov)} stroke="var(--fig-line)" strokeWidth={0.8} strokeDasharray="3 3" />
          <circle cx={sx(minutes)} cy={sy(cov)} r={5} fill={color} />
        </Axes>

        <g transform="translate(500 54)">
          <text x={0} y={0} className="fig-note">
            Gewebespiegel
          </text>
          <text x={0} y={28} className="fig-value" style={{ fontSize: 22, fill: color }}>
            {de(cov, 0)} %
          </text>
          <text x={0} y={58} className="fig-note">
            {minutes >= 0 ? `${de(minutes, 0)} min vorher` : `${de(-minutes, 0)} min nachher`}
          </text>
          <text x={0} y={90} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
            {optimal ? 'im Zielfenster' : minutes < 0 ? 'zu spät' : 'zu früh'}
          </text>
          <text x={0} y={120} className="fig-note">
            Hautschnitt = 0 min
          </text>
        </g>
      </svg>

      <div className="controls">
        <Slider label="Gabe vor Hautschnitt" value={minutes} min={-60} max={180} step={5} unit="min" format={(v) => de(v, 0)} onChange={setMinutes} />
        <p className="muted small">
          Das Zielfenster liegt 0 bis 60 Minuten vor dem Hautschnitt (für Vancomycin und Fluorchinolone wegen langsamer
          Infusion bis 120 Minuten). Eine Gabe erst nach dem Schnitt senkt die Schutzwirkung deutlich.
        </p>
      </div>
    </Figure>
  )
}
