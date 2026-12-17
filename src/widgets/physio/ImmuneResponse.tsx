import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { SURGICAL_INSULTS, type SurgicalInsult, crpCourse, il6Course, lymphocyteCourse } from './models/haemostase'

/**
 * Zeitlicher Ablauf der perioperativen Immunreaktion: früher Zytokingipfel,
 * verzögerter Anstieg des C-reaktiven Proteins und ein Lymphozytentief als
 * Ausdruck der kompensatorischen Gegenregulation.
 */

const W = 660
const H = 330
const PAD = { l: 54, r: 54, t: 24, b: 76 }
const HOURS = 120

const de = (v: number, d = 0) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

export default function ImmuneResponse(props: FigureProps) {
  const [insult, setInsult] = useState<SurgicalInsult>(SURGICAL_INSULTS[2])
  const [hours, setHours] = useState(24)

  const il6 = il6Course(insult, hours)
  const crp = crpCourse(insult, hours)
  const lymph = lymphocyteCourse(insult, hours)

  const x = (h: number) => PAD.l + (h / HOURS) * (W - PAD.l - PAD.r)
  const yLeft = (v: number) => PAD.t + (1 - v / 700) * (H - PAD.t - PAD.b)
  const yRight = (frac: number) => PAD.t + (1 - frac) * (H - PAD.t - PAD.b)
  const path = (f: (h: number) => number, scale: (v: number) => number) =>
    Array.from({ length: 121 }, (_, h) => `${h ? 'L' : 'M'}${x(h).toFixed(1)},${scale(f(h)).toFixed(1)}`).join('')

  return (
    <Figure title="Perioperative Immunreaktion über die Zeit" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Interleukin 6 ${de(il6)} ng/l nach ${hours} Stunden`}>
        {[0, 175, 350, 525, 700].map((v) => (
          <g key={v}>
            <line x1={PAD.l} x2={W - PAD.r} y1={yLeft(v)} y2={yLeft(v)} className="grid" />
            <text x={PAD.l - 8} y={yLeft(v) + 4} textAnchor="end" className="tick">
              {v}
            </text>
          </g>
        ))}
        {[0, 0.25, 0.5, 0.75, 1].map((f) => (
          <text key={f} x={W - PAD.r + 8} y={yRight(f) + 4} className="tick">
            {de(f * 100)}
          </text>
        ))}
        {[0, 24, 48, 72, 96, 120].map((h) => (
          <text key={h} x={x(h)} y={H - PAD.b + 18} textAnchor="middle" className="tick">
            {h}
          </text>
        ))}
        <text x={(PAD.l + W - PAD.r) / 2} y={H - PAD.b + 38} textAnchor="middle" className="axis-label">
          Stunden nach dem Schnitt
        </text>
        <text className="axis-label" transform={`translate(14 ${(PAD.t + H - PAD.b) / 2}) rotate(-90)`} textAnchor="middle">
          IL-6 [ng/l], CRP [mg/l]
        </text>
        <text className="axis-label" transform={`translate(${W - 10} ${(PAD.t + H - PAD.b) / 2}) rotate(-90)`} textAnchor="middle">
          Lymphozyten [% des Ausgangswerts]
        </text>

        <path d={path((h) => il6Course(insult, h), yLeft)} className="fig-art" />
        <path d={path((h) => crpCourse(insult, h), yLeft)} className="fig-ven" />
        <path d={path((h) => lymphocyteCourse(insult, h), yRight)} stroke="var(--brand)" strokeWidth={2.2} fill="none" strokeDasharray="6 3" />
        <line x1={x(hours)} x2={x(hours)} y1={PAD.t} y2={H - PAD.b} stroke="var(--fig-line)" strokeDasharray="2 4" />

        <text x={PAD.l + 8} y={PAD.t + 14} className="fig-note" style={{ fill: 'var(--fig-art)' }}>
          Interleukin 6
        </text>
        <text x={PAD.l + 8} y={PAD.t + 30} className="fig-note" style={{ fill: 'var(--fig-ven)' }}>
          C-reaktives Protein
        </text>
        <text x={PAD.l + 8} y={PAD.t + 46} className="fig-note" style={{ fill: 'var(--brand)' }}>
          Lymphozyten
        </text>

        <text x={PAD.l} y={H - 26} className="fig-note">
          Nach {hours} h: IL-6 {de(il6)} ng/l · CRP {de(crp)} mg/l · Lymphozyten {de(lymph * 100)} % des Ausgangswerts
        </text>
        <text x={PAD.l} y={H - 8} className="fig-note">
          {insult.label} · {insult.example}
        </text>
      </svg>
      <div className="controls">
        <div className="chips row">
          {SURGICAL_INSULTS.map((s) => (
            <button key={s.id} type="button" className={s.id === insult.id ? 'chip on' : 'chip'} onClick={() => setInsult(s)}>
              {s.label}
            </button>
          ))}
        </div>
        <Slider label="Zeit nach dem Schnitt" min={0} max={120} step={2} value={hours} onChange={setHours} format={(v) => `${v} h`} />
        <p className="muted small">
          Die Werte sind typische Verläufe, keine gemessenen Kurven. Das Muster ist entscheidend: Interleukin 6 steigt innerhalb von
          Stunden und ist der beste Marker für das Ausmaß des Gewebetraumas, das C-reaktive Protein folgt mit einem Tag Verzögerung, und das
          Lymphozytentief am ersten Tag kennzeichnet die Phase der verminderten Abwehr.
        </p>
      </div>
    </Figure>
  )
}
