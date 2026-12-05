import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Typische Kapnogramme: normale Kurve mit Phasen I bis IV und Abweichungen,
 * die für die Lagekontrolle und die Narkoseführung bedeutsam sind.
 */

const W = 600
const H = 260
const PAD = { l: 50, r: 16, t: 20, b: 40 }
const T = 16 // Sekunden
const PERIOD = 4

type Pattern = 'normal' | 'oesophagus' | 'bronchospasmus' | 'rueckatmung' | 'spontan' | 'abfall'

const PATTERNS: { id: Pattern; label: string; text: string }[] = [
  { id: 'normal', label: 'normal', text: 'Phase I Totraumgas, II steiler Anstieg, III Plateau mit leichtem Anstieg, IV inspiratorischer Abfall. Endtidaler Wert 35 bis 45 mmHg.' },
  { id: 'oesophagus', label: 'ösophageal', text: 'Nach Fehlintubation können einige Atemzüge noch CO₂ aus dem Magen fördern; die Kurve fällt dann auf null. Nur eine über mehrere Atemzüge stabile Kurve beweist die tracheale Lage.' },
  { id: 'bronchospasmus', label: 'Obstruktion', text: 'Haifischflossenform: verzögerte Entleerung ungleich belüfteter Alveolen, kein Plateau. Bei Bronchospasmus, COPD, abgeknicktem Tubus.' },
  { id: 'rueckatmung', label: 'Rückatmung', text: 'Die Grundlinie kehrt nicht auf null zurück: Inspiration enthält CO₂, etwa bei erschöpftem Atemkalk oder defektem Ventil.' },
  { id: 'spontan', label: 'Spontanatmung', text: 'Einkerbung im Plateau (curare cleft): spontane Atembemühungen bei nachlassender Relaxierung oder zu flacher Narkose.' },
  { id: 'abfall', label: 'Abfall', text: 'Rascher Abfall des endtidalen CO₂ bei erhaltener Kurvenform: Abnahme des Herzzeitvolumens, Lungenembolie, Kreislaufstillstand. Auch Diskonnektion und Hyperventilation prüfen.' },
]

function value(p: Pattern, t: number) {
  const k = Math.floor(t / PERIOD)
  const s = t - k * PERIOD
  let peak = 38
  let base = 0
  if (p === 'oesophagus') peak = k === 0 ? 14 : k === 1 ? 6 : 0
  if (p === 'rueckatmung') base = 8
  if (p === 'abfall') peak = 38 - k * 8
  // Exspiration 0–2,4 s, Inspiration 2,4–4 s
  if (s < 0.3) return base
  if (s < 2.4) {
    const u = s - 0.3
    if (p === 'bronchospasmus') return base + (peak - base) * (1 - Math.exp(-u / 0.9)) * 1.05
    const rise = base + (peak - base) * Math.min(1, u / 0.25) ** 1.4
    const plateau = u > 0.25 ? (u - 0.25) * 1.2 : 0
    let v = Math.min(rise, peak - 2) + plateau
    if (p === 'spontan' && u > 1 && u < 1.4) v -= 10 * Math.sin(((u - 1) / 0.4) * Math.PI)
    return v
  }
  const top = value(p, k * PERIOD + 2.39)
  const d = (s - 2.4) / 0.2
  return d >= 1 ? base : top - (top - base) * d
}

export default function AwCapnogram(props: FigureProps) {
  const [p, setP] = useState<Pattern>('normal')
  const pw = W - PAD.l - PAD.r
  const ph = H - PAD.t - PAD.b
  const x = (t: number) => PAD.l + (t / T) * pw
  const y = (v: number) => PAD.t + (1 - v / 50) * ph
  const pts: string[] = []
  for (let t = 0; t <= T; t += 0.02) pts.push(`${pts.length ? 'L' : 'M'}${x(t).toFixed(1)} ${y(Math.max(0, value(p, t))).toFixed(1)}`)
  const info = PATTERNS.find((q) => q.id === p)!

  return (
    <Figure title="Kapnographie" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Kapnogramm: ${info.label}`}>
        {[0, 10, 20, 30, 40, 50].map((v) => (
          <g key={v}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} className="grid" />
            <text x={PAD.l - 6} y={y(v) + 4} textAnchor="end" className="tick">
              {v}
            </text>
          </g>
        ))}
        {[0, 4, 8, 12, 16].map((t) => (
          <text key={t} x={x(t)} y={H - PAD.b + 16} textAnchor="middle" className="tick">
            {t}
          </text>
        ))}
        <text x={PAD.l + pw / 2} y={H - 6} textAnchor="middle" className="axis-label">
          Zeit [s]
        </text>
        <text className="axis-label" transform={`translate(14 ${PAD.t + ph / 2}) rotate(-90)`} textAnchor="middle">
          PCO₂ [mmHg]
        </text>
        <path d={pts.join(' ')} className="fig-art" />
        {p === 'normal' && (
          <g className="fig-note">
            <text x={x(0.1)} y={y(3)} className="fig-note">
              I
            </text>
            <text x={x(0.55)} y={y(20)} className="fig-note">
              II
            </text>
            <text x={x(1.4)} y={y(43)} className="fig-note">
              III
            </text>
            <text x={x(2.6)} y={y(20)} className="fig-note">
              IV
            </text>
          </g>
        )}
      </svg>
      <div className="controls">
        <div className="row">
          {PATTERNS.map((q) => (
            <button key={q.id} className={`btn small ${p === q.id ? '' : 'secondary'}`} onClick={() => setP(q.id)}>
              {q.label}
            </button>
          ))}
        </div>
        <p className="muted small">{info.text}</p>
      </div>
    </Figure>
  )
}
