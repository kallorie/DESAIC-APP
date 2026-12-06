import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { AGENTS, washout, washoutTime } from './models/inhalation'

/**
 * Abflutung: FA/FA0 nach Ende der Zufuhr, mit Reglern für Narkosedauer und
 * Minutenventilation. Zeigt, dass Blutlöslichkeit und Narkosedauer zusammen die
 * Aufwachzeit bestimmen.
 */

const W = 620
const H = 350
const PAD = { l: 52, r: 128, t: 20, b: 52 }
const MINUTES = 20

const COLORS: Record<string, string> = {
  des: 'var(--fig-art)',
  sevo: 'var(--fig-ven)',
  iso: 'var(--fig-cond)',
  hal: 'var(--fig-line)',
  n2o: 'var(--violet)',
  xe: 'var(--fig-muscle)',
}

const de = (v: number, d = 1) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

export default function AbflutKurven(props: FigureProps) {
  const [dauer, setDauer] = useState(120)
  const [ventilation, setVentilation] = useState(4.5)
  const gase = AGENTS.filter((a) => ['des', 'sevo', 'iso', 'hal'].includes(a.key))

  const x = (t: number) => PAD.l + (t / MINUTES) * (W - PAD.l - PAD.r)
  const y = (f: number) => H - PAD.b - f * (H - PAD.t - PAD.b)

  const pfad = (blutGas: number) => {
    let d = ''
    for (let t = 0; t <= MINUTES; t += 0.25) {
      d += `${t === 0 ? 'M' : 'L'}${x(t).toFixed(1)},${y(washout(t, { blutGas, ventilation, hzv: 5, dauerMin: dauer })).toFixed(1)}`
    }
    return d
  }

  // Beschriftungen am rechten Rand ohne Überlappung stapeln
  const beschriftung = gase
    .map((a) => ({
      a,
      end: washout(MINUTES, { blutGas: a.blutGas, ventilation, hzv: 5, dauerMin: dauer }),
      t34: washoutTime(0.34, { blutGas: a.blutGas, ventilation, hzv: 5, dauerMin: dauer }, 240),
    }))
    .sort((p1, p2) => p2.end - p1.end)
    .reduce<{ a: (typeof gase)[number]; end: number; t34: number | null; ly: number }[]>((acc, cur) => {
      const wunsch = y(cur.end) + 4
      const vorher = acc.at(-1)
      acc.push({ ...cur, ly: vorher ? Math.max(wunsch, vorher.ly + 32) : Math.max(wunsch, PAD.t + 12) })
      return acc
    }, [])

  return (
    <Figure title="Abflutung nach Ende der Zufuhr" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Abfall der alveolären Konzentration nach Ende der Anästhetikazufuhr">
        {[0, 0.25, 0.5, 0.75, 1].map((f) => (
          <g key={f}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(f)} y2={y(f)} className="grid" />
            <text x={PAD.l - 8} y={y(f) + 4} textAnchor="end" className="tick">
              {de(f, 2)}
            </text>
          </g>
        ))}
        {[0, 5, 10, 15, 20].map((t) => (
          <g key={t}>
            <line x1={x(t)} x2={x(t)} y1={PAD.t} y2={H - PAD.b} className="grid" />
            <text x={x(t)} y={H - PAD.b + 18} textAnchor="middle" className="tick">
              {t}
            </text>
          </g>
        ))}
        <text x={PAD.l + (W - PAD.l - PAD.r) / 2} y={H - 10} textAnchor="middle" className="axis-label">
          Zeit nach Ende der Zufuhr [min]
        </text>
        <text x={14} y={(H - PAD.b + PAD.t) / 2} textAnchor="middle" className="axis-label" transform={`rotate(-90 14 ${(H - PAD.b + PAD.t) / 2})`}>
          FA / FA0
        </text>

        {/* Schwelle der MAC-awake, grob ein Drittel der Ausgangskonzentration */}
        <line x1={PAD.l} x2={W - PAD.r} y1={y(0.34)} y2={y(0.34)} className="fig-dash" />
        <text x={PAD.l + 6} y={y(0.34) - 6} className="fig-note">
          Bereich der MAC-awake
        </text>

        {beschriftung.map(({ a, end, t34, ly }) => (
          <g key={a.key}>
            <path d={pfad(a.blutGas)} fill="none" stroke={COLORS[a.key]} strokeWidth={a.key === 'hal' ? 1.8 : 2.6} />
            <line x1={W - PAD.r} x2={W - PAD.r + 5} y1={y(end)} y2={ly - 4} stroke={COLORS[a.key]} strokeWidth="1" />
            <text x={W - PAD.r + 8} y={ly} className="fig-label" style={{ fill: COLORS[a.key] }}>
              {a.name}
            </text>
            <text x={W - PAD.r + 8} y={ly + 14} className="fig-note">
              {t34 === null ? '> 240 min' : `${de(t34, 1)} min`} bis 0,34
            </text>
          </g>
        ))}
      </svg>

      <div className="controls">
        <Slider label="Dauer der Narkose" value={dauer} min={15} max={480} step={15} unit="min" onChange={setDauer} />
        <Slider label="Alveoläre Ventilation" value={ventilation} min={1.5} max={9} step={0.5} unit="l/min" onChange={setVentilation} />
        <p className="muted small">
          Mit zunehmender Dauer füllen sich Muskel- und Fettspeicher; die zweite, langsame Phase der Abflutung gewinnt an Gewicht. Näherungsmodell, keine
          Messwerte.
        </p>
      </div>
    </Figure>
  )
}
