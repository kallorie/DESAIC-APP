import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { AGENTS, faFi, plateauFaFi } from './models/inhalation'

/**
 * Anflutung: FA/FI über die Zeit für alle Substanzen, mit Reglern für alveoläre
 * Ventilation und Herzzeitvolumen.
 *
 * Das Modell ist eine Näherung aus zwei Zeitkonstanten (Lunge, Gewebe); es gibt
 * die Rangfolge und die Größenordnung der Lehrbuchkurven wieder.
 */

const W = 620
const H = 360
const PAD = { l: 52, r: 128, t: 20, b: 52 }
const MINUTES = 30

const COLORS: Record<string, string> = {
  des: 'var(--fig-art)',
  sevo: 'var(--fig-ven)',
  iso: 'var(--fig-cond)',
  hal: 'var(--fig-line)',
  n2o: 'var(--violet)',
  xe: 'var(--fig-muscle)',
}

const de = (v: number, d = 1) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

export default function AnflutKurven(props: FigureProps) {
  const [ventilation, setVentilation] = useState(4.5)
  const [hzv, setHzv] = useState(5)
  const [zeigeN2O, setZeigeN2O] = useState(false)

  const gase = AGENTS.filter((a) => (a.key === 'n2o' || a.key === 'xe' ? zeigeN2O : true))
  const x = (t: number) => PAD.l + (t / MINUTES) * (W - PAD.l - PAD.r)
  const y = (f: number) => H - PAD.b - f * (H - PAD.t - PAD.b)

  const pfad = (blutGas: number) => {
    let d = ''
    for (let t = 0; t <= MINUTES; t += 0.25) {
      d += `${t === 0 ? 'M' : 'L'}${x(t).toFixed(1)},${y(faFi(t, { blutGas, ventilation, hzv })).toFixed(1)}`
    }
    return d
  }

  // Beschriftungen am rechten Rand ohne Überlappung stapeln
  const beschriftung = gase
    .map((a) => ({ a, end: faFi(MINUTES, { blutGas: a.blutGas, ventilation, hzv }) }))
    .sort((p1, p2) => p2.end - p1.end)
    .reduce<{ a: (typeof gase)[number]; end: number; ly: number }[]>((acc, cur) => {
      const wunsch = y(cur.end) + 4
      const vorher = acc.at(-1)
      acc.push({ ...cur, ly: vorher ? Math.max(wunsch, vorher.ly + 32) : Math.max(wunsch, PAD.t + 12) })
      return acc
    }, [])

  return (
    <Figure title="Anflutung der Inhalationsanästhetika" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Verhältnis von alveolärer zu inspiratorischer Konzentration über die Zeit">
        {[0, 0.25, 0.5, 0.75, 1].map((f) => (
          <g key={f}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(f)} y2={y(f)} className="grid" />
            <text x={PAD.l - 8} y={y(f) + 4} textAnchor="end" className="tick">
              {de(f, 2)}
            </text>
          </g>
        ))}
        {[0, 5, 10, 15, 20, 25, 30].map((t) => (
          <g key={t}>
            <line x1={x(t)} x2={x(t)} y1={PAD.t} y2={H - PAD.b} className="grid" />
            <text x={x(t)} y={H - PAD.b + 18} textAnchor="middle" className="tick">
              {t}
            </text>
          </g>
        ))}
        <text x={PAD.l + (W - PAD.l - PAD.r) / 2} y={H - 10} textAnchor="middle" className="axis-label">
          Zeit nach Beginn der Zufuhr [min]
        </text>
        <text x={14} y={(H - PAD.b + PAD.t) / 2} textAnchor="middle" className="axis-label" transform={`rotate(-90 14 ${(H - PAD.b + PAD.t) / 2})`}>
          FA / FI
        </text>

        {beschriftung.map(({ a, end, ly }) => {
          return (
            <g key={a.key}>
              <path d={pfad(a.blutGas)} fill="none" stroke={COLORS[a.key]} strokeWidth={a.key === 'hal' ? 1.8 : 2.6} />
              <line x1={W - PAD.r} x2={W - PAD.r + 5} y1={y(end)} y2={ly - 4} stroke={COLORS[a.key]} strokeWidth="1" />
              <text x={W - PAD.r + 8} y={ly} className="fig-label" style={{ fill: COLORS[a.key] }}>
                {a.name}
              </text>
              <text x={W - PAD.r + 8} y={ly + 14} className="fig-note">
                λ {de(a.blutGas, 2)} · {de(end * 100, 0)} %
              </text>
            </g>
          )
        })}

        <text x={PAD.l + 8} y={PAD.t + 14} className="fig-note">
          Plateau der ersten Phase = V̇A / (V̇A + λ · Q̇)
        </text>
      </svg>

      <div className="controls">
        <Slider label="Alveoläre Ventilation" value={ventilation} min={1.5} max={9} step={0.5} unit="l/min" onChange={setVentilation} />
        <Slider label="Herzzeitvolumen" value={hzv} min={2} max={12} step={0.5} unit="l/min" onChange={setHzv} />
        <div className="row chips">
          <button className={`chip ${zeigeN2O ? 'on' : ''}`} onClick={() => setZeigeN2O(!zeigeN2O)}>
            Lachgas und Xenon {zeigeN2O ? 'ausblenden' : 'einblenden'}
          </button>
        </div>
        <p className="muted small">
          Sevofluran erreicht bei den eingestellten Werten in der ersten Phase {de(plateauFaFi({ blutGas: 0.69, ventilation, hzv }) * 100, 0)} %, Isofluran{' '}
          {de(plateauFaFi({ blutGas: 1.4, ventilation, hzv }) * 100, 0)} % der inspiratorischen Konzentration. Näherungsmodell aus zwei Zeitkonstanten, keine
          Messwerte.
        </p>
      </div>
    </Figure>
  )
}
