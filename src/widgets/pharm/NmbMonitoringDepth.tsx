import { useMemo, useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { de } from './lib/pkScale'
import { blockDepth, drugById, nmbCourse, postTetanicCount, tofCount, tofRatio, twitch } from './models/relaxanzien'

/**
 * Welches Reizmuster an welcher Stelle Auskunft gibt: die Post-Tetanic Count
 * im tiefen Block, der TOF-Count im mäßigen, die gemessene Ratio am Ende.
 */

const W = 690
const H = 306
const P = { l: 56, r: 40, t: 36 }
const BAR_Y = 150
const BAR_H = 34
const ROC = drugById('rocuronium')

const COURSE = nmbCourse(ROC, { dose: 0.6, minutes: 120, dt: 0.1 })

export default function NmbMonitoringDepth(props: FigureProps) {
  const [minute, setMinute] = useState(10)
  const point = useMemo(() => COURSE.find((p) => p.t >= minute) ?? COURSE[COURSE.length - 1], [minute])
  const u = point.u
  const count = tofCount(u)
  const ptc = postTetanicCount(u)
  const ratio = tofRatio(u)
  const t1 = twitch(u)

  const stripX = (t: number) => P.l + (t / 120) * (W - P.l - P.r)
  const marks = [
    { t: 0, label: '0' },
    { t: 20, label: '20' },
    { t: 40, label: '40' },
    { t: 60, label: '60' },
    { t: 80, label: '80' },
    { t: 100, label: '100' },
    { t: 120, label: '120' },
  ]

  // Farbe des Streifens nach Blockadetiefe
  const colorFor = (t: number) => {
    const p = COURSE.find((q) => q.t >= t) ?? COURSE[COURSE.length - 1]
    const c = tofCount(p.u)
    if (c === 0) return postTetanicCount(p.u) === 0 ? 'var(--bad)' : 'var(--warn)'
    if (c < 4) return 'var(--violet)'
    return tofRatio(p.u) < 0.9 ? 'var(--brand-soft)' : 'var(--fig-fill)'
  }

  const segments: { from: number; to: number; color: string }[] = []
  for (let t = 0; t < 120; t += 0.5) {
    const color = colorFor(t)
    const last = segments[segments.length - 1]
    if (last && last.color === color) last.to = t + 0.5
    else segments.push({ from: t, to: t + 0.5, color })
  }

  const fourTwitches = [1, 0.95, 0.9, 0.85]

  return (
    <Figure title="Was das Monitoring in welcher Tiefe zeigt" interactive {...props}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="chart"
        role="img"
        aria-label={`Rocuronium 0,6 mg/kg, Minute ${de(minute, 0)}: ${blockDepth(u)}`}
      >
        <text x={P.l} y={24} className="fig-label">
          Rocuronium 0,6 mg/kg: Tiefe der Blockade über die Zeit
        </text>

        {/* Reizantwort als vier Balken */}
        <g transform={`translate(${P.l} ${P.t + 24})`}>
          {fourTwitches.map((relative, i) => {
            const shown = count > i
            const fade = count === 4 ? ratio : 1
            const height = shown ? 58 * t1 * relative * (i === 3 ? fade : 1 - ((1 - fade) * i) / 3) : 0
            return (
              <g key={i}>
                <rect x={i * 34} y={0} width={22} height={58} rx={2} fill="none" stroke="var(--fig-line)" strokeWidth={0.8} strokeDasharray="2 3" />
                <rect x={i * 34} y={58 - Math.max(height, 0)} width={22} height={Math.max(height, 0)} rx={2} fill="var(--fig-art)" />
                <line x1={i * 34} x2={i * 34 + 22} y1={58} y2={58} stroke="var(--fig-line)" strokeWidth={1} />
                <text x={i * 34 + 11} y={74} textAnchor="middle" className="fig-note">
                  T{i + 1}
                </text>
              </g>
            )
          })}
          <text x={168} y={16} className="fig-label">
            {blockDepth(u)}
          </text>
          <text x={168} y={38} className="fig-note">
            {ptc !== null ? `Post-Tetanic Count ${ptc}` : `TOF-Count ${count}`}
          </text>
          <text x={168} y={58} className="fig-note">
            {count === 4 ? `TOF-Ratio ${de(ratio, 2)}` : 'TOF-Ratio nicht messbar'}
          </text>
          <text x={168} y={78} className="fig-note">
            Einzelzuckung {de(t1 * 100, 0)} % des Ausgangswerts
          </text>
        </g>

        {/* Zeitstreifen */}
        {segments.map((s) => (
          <rect key={s.from} x={stripX(s.from)} y={BAR_Y} width={stripX(s.to) - stripX(s.from) + 0.6} height={BAR_H} fill={s.color} />
        ))}
        <rect x={stripX(0)} y={BAR_Y} width={stripX(120) - stripX(0)} height={BAR_H} fill="none" stroke="var(--fig-line)" strokeWidth={0.8} />
        {marks.map((m) => (
          <text key={m.t} x={stripX(m.t)} y={BAR_Y + BAR_H + 18} textAnchor="middle" className="tick">
            {m.label}
          </text>
        ))}
        <text x={(stripX(0) + stripX(120)) / 2} y={BAR_Y + BAR_H + 38} textAnchor="middle" className="axis-label">
          Zeit nach dem Bolus [min]
        </text>
        <line x1={stripX(minute)} x2={stripX(minute)} y1={BAR_Y - 10} y2={BAR_Y + BAR_H + 4} stroke="var(--fig-art)" strokeWidth={2} />

        {/* Legende der Tiefen */}
        <g transform={`translate(${P.l} ${BAR_Y + BAR_H + 58})`}>
          {[
            { color: 'var(--bad)', label: 'intensiv: keine Antwort, PTC 0' },
            { color: 'var(--warn)', label: 'tief: nur PTC' },
            { color: 'var(--violet)', label: 'mäßig: TOF-Count 1 bis 3' },
            { color: 'var(--brand-soft)', label: 'flach: vier Antworten, Ratio unter 0,9' },
            { color: 'var(--fig-fill)', label: 'erholt: Ratio mindestens 0,9' },
          ].map((l, i) => (
            <g key={l.label} transform={`translate(${(i % 3) * 206} ${Math.floor(i / 3) * 22})`}>
              <rect x={0} y={-10} width={14} height={12} fill={l.color} stroke="var(--fig-line)" strokeWidth={0.6} />
              <text x={20} className="fig-note">
                {l.label}
              </text>
            </g>
          ))}
        </g>
      </svg>

      <div className="controls">
        <Slider label="Zeit nach dem Bolus" value={minute} min={0} max={120} step={1} unit="min" format={(v) => de(v, 0)} onChange={setMinute} />
        <p className="fig-note">
          Die Reihenfolge der Erholung ist fest: erst die Post-Tetanic Count, dann T1 bis T4, und erst danach steigt die Ratio.
          Vier sichtbare Antworten sagen deshalb noch nichts über eine Restblockade aus.
        </p>
      </div>
    </Figure>
  )
}
