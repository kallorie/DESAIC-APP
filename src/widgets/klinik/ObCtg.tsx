import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { type CtgInput, DELIVERY_CATEGORIES, INTRAUTERINE_RESUSCITATION, ctgCategory } from './models/geburt'

const DECELS: { id: CtgInput['decelerations']; label: string }[] = [
  { id: 'keine', label: 'keine' },
  { id: 'früh', label: 'früh' },
  { id: 'variabel', label: 'variabel' },
  { id: 'spät', label: 'spät' },
]

const W = 720
const H = 300
const X0 = 60
const PLOT = 620

/** Einordnung des Kardiotokogramms und die Maßnahmen der intrauterinen Reanimation. */
export default function ObCtg(props: FigureProps) {
  const [baseline, setBaseline] = useState(140)
  const [variability, setVariability] = useState(12)
  const [decelerations, setDecelerations] = useState<CtgInput['decelerations']>('keine')
  const r = ctgCategory({ baseline, variability, decelerations })
  const colour = r.category === 'pathologisch' ? 'var(--bad)' : r.category === 'suspekt' ? 'var(--fig-cond)' : 'var(--brand)'

  // Herzfrequenzkurve: Basislinie, Variabilität als Zickzack, Dezelerationen als Einbrüche.
  const y = (hr: number) => 150 - ((hr - 80) / 120) * 110
  const points: string[] = []
  for (let i = 0; i <= 240; i++) {
    const t = i / 240
    let hr = baseline + (variability / 2) * Math.sin(i * 1.1) * (0.6 + 0.4 * Math.sin(i * 0.37))
    const phase = (t * 3) % 1
    if (decelerations !== 'keine') {
      const centre = decelerations === 'spät' ? 0.62 : decelerations === 'variabel' ? 0.45 : 0.5
      const depth = decelerations === 'variabel' ? 45 : decelerations === 'spät' ? 30 : 20
      const width = decelerations === 'variabel' ? 0.05 : 0.09
      hr -= depth * Math.exp(-Math.pow((phase - centre) / width, 2))
    }
    points.push(`${X0 + t * PLOT},${y(hr)}`)
  }
  const contractions: string[] = []
  for (let i = 0; i <= 240; i++) {
    const t = i / 240
    const phase = (t * 3) % 1
    const amp = 30 * Math.exp(-Math.pow((phase - 0.5) / 0.1, 2))
    contractions.push(`${X0 + t * PLOT},${236 - amp}`)
  }

  return (
    <Figure title="Kardiotokogramm und intrauterine Reanimation" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Kardiotokogramm ${r.category}`}>
        {[80, 110, 160, 200].map((hr) => (
          <g key={hr}>
            <line x1={X0} y1={y(hr)} x2={X0 + PLOT} y2={y(hr)} className="grid" />
            <text x={X0 - 8} y={y(hr) + 4} className="tick" textAnchor="end">
              {hr}
            </text>
          </g>
        ))}
        <text x={16} y={28} className="fig-note">
          Herzfrequenz des Kindes in Schlägen je Minute
        </text>
        <polyline points={points.join(' ')} fill="none" stroke="var(--fig-art)" strokeWidth={1.6} />
        <text x={16} y={214} className="fig-note">
          Wehen
        </text>
        <polyline points={contractions.join(' ')} fill="none" stroke="var(--fig-ven)" strokeWidth={1.4} />
        <line x1={X0} y1={236} x2={X0 + PLOT} y2={236} className="axis-label" stroke="var(--fig-line)" strokeWidth={0.8} />
        <g transform="translate(16 250)">
          <rect width={688} height={42} rx={6} fill={colour} opacity={0.16} />
          <text x={14} y={20} className="fig-value" style={{ fontSize: 15, fill: colour }}>
            {r.category}
          </text>
          <text x={14} y={36} className="fig-note">
            {r.reasons.join(' · ')}
          </text>
        </g>
      </svg>

      <div className="controls">
        <Slider label="Basisfrequenz" value={baseline} min={80} max={200} step={1} unit="/min" onChange={setBaseline} />
        <Slider label="Variabilität" value={variability} min={1} max={30} step={1} unit="/min" onChange={setVariability} />
        <div className="segmented">
          {DECELS.map((d) => (
            <button key={d.id} type="button" className={decelerations === d.id ? 'on' : ''} onClick={() => setDecelerations(d.id)}>
              {d.label}
            </button>
          ))}
        </div>
        <p className="fig-note">{r.action}</p>
        <ul className="muted small">
          {INTRAUTERINE_RESUSCITATION.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
        <p className="fig-note">
          Dringlichkeit der Sectio: {DELIVERY_CATEGORIES.map((d) => `${d.grade} ${d.label}`).join(' · ')}
        </p>
      </div>
    </Figure>
  )
}
