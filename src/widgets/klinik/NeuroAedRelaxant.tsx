import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { AED_PROFILES, rocuroniumDuration } from './models/neuro'

/** Antiepileptische Dauertherapie und die Wirkdauer nichtdepolarisierender Relaxanzien. */

const W = 720
const H = 300
const PAD = { l: 200, r: 26, t: 30, b: 70 }

export default function NeuroAedRelaxant(props: FigureProps) {
  const [baseline, setBaseline] = useState(35)
  const [activeId, setActiveId] = useState('phenytoin')

  const rowH = 44
  const maxMin = 60
  const plotW = W - PAD.l - PAD.r
  const scale = (v: number) => (Math.min(v, maxMin) / maxMin) * plotW
  const active = AED_PROFILES.find((p) => p.id === activeId) ?? AED_PROFILES[0]

  return (
    <Figure title="Antiepileptika und Muskelrelaxanzien" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Wirkdauer von Rocuronium unter antiepileptischer Dauertherapie">
        {[0, 15, 30, 45, 60].map((t) => (
          <g key={t}>
            <line className="grid" x1={PAD.l + scale(t)} x2={PAD.l + scale(t)} y1={PAD.t - 8} y2={PAD.t + AED_PROFILES.length * rowH} />
            <text className="tick" x={PAD.l + scale(t)} y={PAD.t + AED_PROFILES.length * rowH + 20} textAnchor="middle">
              {t}
            </text>
          </g>
        ))}
        <text className="axis-label" x={PAD.l + plotW / 2} y={PAD.t + AED_PROFILES.length * rowH + 44} textAnchor="middle">
          Wirkdauer von Rocuronium bis TOF-Count 1 (Minuten)
        </text>

        {AED_PROFILES.map((p, i) => {
          const d = rocuroniumDuration(baseline, p)
          const on = p.id === activeId
          return (
            <g key={p.id}>
              <text className="fig-label" x={PAD.l - 12} y={PAD.t + i * rowH + 22} textAnchor="end" style={{ fontWeight: on ? 700 : 400 }}>
                {p.label}
              </text>
              <rect
                x={PAD.l}
                y={PAD.t + i * rowH + 6}
                width={Math.max(2, scale(d))}
                height={22}
                fill={p.inducer ? 'var(--fig-art)' : 'var(--fig-ven)'}
                opacity={on ? 0.85 : 0.35}
              />
              <text className="fig-value" x={PAD.l + scale(d) + 10} y={PAD.t + i * rowH + 23} style={{ fontSize: 13 }}>
                {Math.round(d)} min
              </text>
            </g>
          )
        })}
      </svg>
      <div className="controls">
        <div className="chips row">
          {AED_PROFILES.map((p) => (
            <button key={p.id} type="button" className={`chip ${p.id === activeId ? 'on' : ''}`} onClick={() => setActiveId(p.id)}>
              {p.label}
            </button>
          ))}
        </div>
        <Slider label="Wirkdauer ohne Dauertherapie" value={baseline} min={20} max={50} step={1} unit=" min" onChange={setBaseline} />
      </div>
      <p className="muted small">{active.note}.</p>
    </Figure>
  )
}
