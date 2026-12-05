import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Prozentuale Veränderung physiologischer Kenngrößen im Schwangerschaftsverlauf
 * gegenüber dem nichtschwangeren Ausgangswert. Gerundete Lehrbuchwerte,
 * zwischen den Stützstellen linear verbunden.
 */

type Param = { key: string; label: string; pts: [number, number][]; color: string }

const PARAMS: Param[] = [
  { key: 'hzv', label: 'Herzzeitvolumen', pts: [[0, 0], [8, 20], [20, 35], [32, 45], [40, 45]], color: 'var(--fig-art)' },
  { key: 'bv', label: 'Blutvolumen', pts: [[0, 0], [10, 10], [20, 25], [32, 45], [40, 45]], color: 'var(--fig-ven)' },
  { key: 'pv', label: 'Plasmavolumen', pts: [[0, 0], [10, 10], [20, 30], [32, 50], [40, 50]], color: 'var(--fig-ven)' },
  { key: 'ery', label: 'Erythrozytenvolumen', pts: [[0, 0], [10, 3], [20, 10], [32, 20], [40, 25]], color: 'var(--fig-art)' },
  { key: 'mv', label: 'Minutenventilation', pts: [[0, 0], [8, 20], [20, 35], [40, 50]], color: 'var(--fig-cond)' },
  { key: 'vo2', label: 'O₂-Verbrauch', pts: [[0, 0], [20, 10], [40, 25]], color: 'var(--fig-cond)' },
  { key: 'frc', label: 'FRC', pts: [[0, 0], [20, 0], [28, -5], [40, -20]], color: 'var(--fig-line)' },
  { key: 'svr', label: 'Systemischer Gefäßwiderstand', pts: [[0, 0], [8, -15], [20, -30], [40, -20]], color: 'var(--fig-line)' },
]

const W = 620
const H = 310
const PAD = { l: 56, r: 24, t: 20, b: 46 }
const YMIN = -40
const YMAX = 60

function at(pts: [number, number][], w: number) {
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1]
    const [x1, y1] = pts[i]
    if (w <= x1) return y0 + ((w - x0) / (x1 - x0)) * (y1 - y0)
  }
  return pts[pts.length - 1][1]
}

export default function ObPhysiology(props: FigureProps) {
  const [shown, setShown] = useState<string[]>(['hzv', 'pv', 'ery', 'frc'])
  const x = (w: number) => PAD.l + (w / 40) * (W - PAD.l - PAD.r)
  const y = (v: number) => PAD.t + ((YMAX - v) / (YMAX - YMIN)) * (H - PAD.t - PAD.b)
  const toggle = (k: string) => setShown((s) => (s.includes(k) ? s.filter((x) => x !== k) : [...s, k]))
  const visible = PARAMS.filter((p) => shown.includes(p.key))
  return (
    <Figure title="Physiologische Veränderungen im Schwangerschaftsverlauf" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Prozentuale Veränderungen von Kreislauf- und Atemgrößen bis zur 40. Schwangerschaftswoche">
        {[-40, -20, 0, 20, 40, 60].map((v) => (
          <g key={v}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} className={v === 0 ? 'fig-line' : 'grid'} />
            <text x={PAD.l - 8} y={y(v) + 4} textAnchor="end" className="tick">
              {v > 0 ? `+${v}` : v}
            </text>
          </g>
        ))}
        {[0, 10, 20, 30, 40].map((w) => (
          <text key={w} x={x(w)} y={H - PAD.b + 18} textAnchor="middle" className="tick">
            {w}
          </text>
        ))}
        <text x={(PAD.l + W - PAD.r) / 2} y={H - 8} textAnchor="middle" className="axis-label">
          Schwangerschaftswoche
        </text>
        <text className="axis-label" transform={`translate(14 ${(PAD.t + H - PAD.b) / 2}) rotate(-90)`} textAnchor="middle">
          Änderung [%]
        </text>
        {visible.map((p, i) => {
          const pts = Array.from({ length: 81 }, (_, k) => k / 2).map((w) => `${x(w)},${y(at(p.pts, w))}`)
          const dashed = ['pv', 'svr', 'vo2'].includes(p.key)
          const end = at(p.pts, 40)
          return (
            <g key={p.key}>
              <polyline points={pts.join(' ')} fill="none" stroke={p.color} strokeWidth="2.4" strokeDasharray={dashed ? '6 4' : undefined} />
              <text x={x(40) - 4} y={y(end) - 6 - (i % 2) * 0} textAnchor="end" className="fig-note">
                {p.label} {end > 0 ? '+' : ''}
                {Math.round(end)} %
              </text>
            </g>
          )
        })}
      </svg>
      <div className="controls">
        <div className="row" style={{ flexWrap: 'wrap' }}>
          {PARAMS.map((p) => (
            <button key={p.key} className={`btn small ${shown.includes(p.key) ? '' : 'secondary'}`} onClick={() => toggle(p.key)}>
              {p.label}
            </button>
          ))}
        </div>
        <p className="muted small">
          Gerundete Richtwerte am Termin gegenüber dem nichtschwangeren Zustand; der Verlauf zwischen den Stützstellen ist linear genähert.
          Plasma- und Erythrozytenvolumen steigen ungleich: Daraus folgt die Verdünnungsanämie.
        </p>
      </div>
    </Figure>
  )
}
