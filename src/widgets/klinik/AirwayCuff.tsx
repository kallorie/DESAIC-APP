import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { MUCOSAL_PERFUSION_PRESSURE, cuffPressure } from './models/airway'

/**
 * Cuffdruck über die Zeit: Lachgas diffundiert in den Cuff und hebt den Druck
 * über den Kapillardruck der Trachealschleimhaut.
 */

const W = 640
const H = 320
const PAD = { l: 54, r: 20, t: 22, b: 78 }
const MINUTES = 120
const P_MAX = 100

const de = (v: number, d = 0) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

export default function AirwayCuff(props: FigureProps) {
  const [initial, setInitial] = useState(25)
  const [nitrous, setNitrous] = useState(60)
  const [minutes, setMinutes] = useState(45)

  const now = cuffPressure(initial, nitrous, minutes)
  const critical = now > MUCOSAL_PERFUSION_PRESSURE

  const x = (t: number) => PAD.l + (t / MINUTES) * (W - PAD.l - PAD.r)
  const y = (p: number) => PAD.t + (1 - Math.min(p, P_MAX) / P_MAX) * (H - PAD.t - PAD.b)
  const curve = (n: number) =>
    Array.from({ length: 121 }, (_, t) => `${t ? 'L' : 'M'}${x(t).toFixed(1)},${y(cuffPressure(initial, n, t)).toFixed(1)}`).join('')

  return (
    <Figure title="Cuffdruck unter Lachgas" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Cuffdruck ${de(now)} cmH2O nach ${minutes} Minuten`}>
        {[0, 20, 40, 60, 80, 100].map((p) => (
          <g key={p}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(p)} y2={y(p)} className="grid" />
            <text x={PAD.l - 8} y={y(p) + 4} textAnchor="end" className="tick">
              {p}
            </text>
          </g>
        ))}
        {[0, 30, 60, 90, 120].map((t) => (
          <text key={t} x={x(t)} y={H - PAD.b + 18} textAnchor="middle" className="tick">
            {t}
          </text>
        ))}
        <text x={(PAD.l + W - PAD.r) / 2} y={H - PAD.b + 38} textAnchor="middle" className="axis-label">
          Zeit nach dem Blocken [min]
        </text>
        <text className="axis-label" transform={`translate(14 ${(PAD.t + H - PAD.b) / 2}) rotate(-90)`} textAnchor="middle">
          Cuffdruck [cmH₂O]
        </text>

        <rect x={PAD.l} y={y(30)} width={W - PAD.l - PAD.r} height={y(20) - y(30)} fill="var(--brand)" opacity={0.12} />
        <line x1={PAD.l} x2={W - PAD.r} y1={y(MUCOSAL_PERFUSION_PRESSURE)} y2={y(MUCOSAL_PERFUSION_PRESSURE)} stroke="var(--bad)" strokeDasharray="5 4" />
        <text x={W - PAD.r} y={y(MUCOSAL_PERFUSION_PRESSURE) - 6} textAnchor="end" className="fig-note" style={{ fill: 'var(--bad)' }}>
          Kapillardruck der Schleimhaut
        </text>
        <text x={PAD.l + 6} y={y(20) + 12} className="fig-note">
          Zielbereich 20 bis 30 cmH₂O
        </text>

        {nitrous > 0 && <path d={curve(0)} className="fig-dash" />}
        <path d={curve(nitrous)} className="fig-art" />
        <circle cx={x(minutes)} cy={y(now)} r={5} fill={critical ? 'var(--bad)' : 'var(--brand)'} />

        <text x={PAD.l} y={H - 26} className="fig-note" style={{ fill: critical ? 'var(--bad)' : 'var(--text)' }}>
          Nach {minutes} min: {de(now)} cmH₂O{critical ? ' – über dem Kapillardruck' : ' – im Zielbereich'}
        </text>
        <text x={PAD.l} y={H - 8} className="fig-note">
          Gestrichelt: derselbe Cuff ohne Lachgas. Gemessen wird mit dem Manometer, nicht durch Tasten des Kontrollballons.
        </text>
      </svg>
      <div className="controls">
        <Slider label="Druck beim Blocken" min={15} max={40} step={5} value={initial} onChange={setInitial} format={(v) => `${v} cmH₂O`} />
        <Slider label="Lachgasanteil" min={0} max={70} step={10} value={nitrous} onChange={setNitrous} format={(v) => `${v} %`} />
        <Slider label="Zeit" min={0} max={120} step={5} value={minutes} onChange={setMinutes} format={(v) => `${v} min`} />
        <p className="muted small">
          Lachgas diffundiert in den Cuff, bis sein Partialdruck dort dem der Narkosegasmischung entspricht. Ohne Lachgas bleibt der Druck
          weitgehend stabil, steigt aber bei Lagewechsel, Temperaturänderung und Husten. Dauerhaft über etwa 30 cmH₂O drohen
          Schleimhautischämie, Halsschmerzen, Heiserkeit und auf Dauer eine Trachealstenose.
        </p>
      </div>
    </Figure>
  )
}
