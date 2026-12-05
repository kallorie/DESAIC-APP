import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'

/**
 * Blutsperre an der Extremität: schematischer Verlauf von Blutdruck und
 * endtidalem CO₂ während der Ischämie und nach dem Öffnen. Die Größenordnung
 * des Reperfusionseffekts nimmt mit der Ischämiedauer zu. Qualitative Näherung.
 */

const W = 620
const H = 290
const P = { l: 56, r: 20, t: 24, b: 48 }
const T_MAX = 180

function mapRel(t: number, dur: number) {
  if (t < 0) return 0
  if (t < dur) return t < 45 ? 0 : Math.min(25, (t - 45) * 0.35)
  const drop = -Math.min(30, 8 + dur * 0.12)
  return drop * Math.exp(-(t - dur) / 6)
}

function co2Rel(t: number, dur: number) {
  if (t < dur) return 0
  const peak = Math.min(40, 6 + dur * 0.18)
  const dt = t - dur
  return peak * (dt < 1.5 ? dt / 1.5 : Math.exp(-(dt - 1.5) / 6))
}

export default function SpTourniquet(props: FigureProps) {
  const [dur, setDur] = useState(90)
  const x = (t: number) => P.l + (t / T_MAX) * (W - P.l - P.r)
  const y = (v: number) => H - P.b - ((v + 40) / 80) * (H - P.t - P.b)
  const ts = Array.from({ length: T_MAX * 2 + 1 }, (_, i) => i / 2)
  const line = (f: (t: number, d: number) => number) => ts.map((t) => `${x(t).toFixed(1)},${y(f(t, dur)).toFixed(1)}`).join(' ')
  return (
    <Figure title="Blutsperre: Ischämie und Reperfusion" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Blutsperre über ${dur} Minuten mit Blutdruckabfall und CO₂-Anstieg nach dem Öffnen`}>
        <rect x={x(0)} y={P.t} width={x(dur) - x(0)} height={H - P.t - P.b} fill="var(--fig-muscle)" opacity={0.2} />
        <text x={(x(0) + x(dur)) / 2} y={P.t + 14} textAnchor="middle" className="fig-note">
          Blutsperre geschlossen
        </text>
        {[-40, -20, 0, 20, 40].map((v) => (
          <g key={v}>
            <line x1={P.l} x2={W - P.r} y1={y(v)} y2={y(v)} className={v === 0 ? 'fig-line' : 'grid'} />
            <text x={P.l - 8} y={y(v) + 4} textAnchor="end" className="tick">
              {v > 0 ? '+' : ''}
              {v}
            </text>
          </g>
        ))}
        {[0, 30, 60, 90, 120, 150, 180].map((t) => (
          <text key={t} x={x(t)} y={H - P.b + 18} textAnchor="middle" className="tick">
            {t}
          </text>
        ))}
        <text x={(W + P.l) / 2} y={H - 8} textAnchor="middle" className="axis-label">
          Zeit [min]
        </text>
        <text className="axis-label" transform={`translate(14 ${(H - P.b + P.t) / 2}) rotate(-90)`} textAnchor="middle">
          Änderung [%]
        </text>
        <polyline points={line(mapRel)} className="fig-art" />
        <polyline points={line(co2Rel)} className="fig-ven" />
        <line x1={x(dur)} x2={x(dur)} y1={P.t} y2={H - P.b} className="fig-dash" />
        <text x={x(dur) + 4} y={H - P.b - 6} className="fig-note">
          Öffnen
        </text>
        <text x={x(Math.min(dur - 5, 60))} y={y(mapRel(Math.min(dur - 5, 60), dur)) - 8} className="fig-note" style={{ fill: 'var(--fig-art)' }}>
          MAP
        </text>
        <text x={x(dur) + 8} y={y(co2Rel(dur + 1.5, dur)) - 6} className="fig-note" style={{ fill: 'var(--fig-ven)' }}>
          etCO₂, K⁺, Laktat
        </text>
      </svg>
      <div className="controls">
        <Slider label="Dauer der Blutsperre" value={dur} min={20} max={150} step={5} unit="min" onChange={setDur} />
        <p className="muted small">
          Schematischer Verlauf. Nach 45–60 min kann trotz Regionalanästhesie ein Tourniquet-Schmerz mit Hypertonie auftreten. Nach
          dem Öffnen strömen CO₂, Kalium, Laktat und kaltes Blut aus der Extremität ein, der Widerstand fällt.
        </p>
      </div>
    </Figure>
  )
}
