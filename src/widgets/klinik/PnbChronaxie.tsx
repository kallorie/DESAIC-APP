import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { chargeNc, stimulationThreshold } from './ra'

/**
 * Reizschwellenkurven (Strom gegen Impulsbreite) für motorische Aα-Fasern
 * und nozizeptive C-Fasern nach I = Rheobase · (1 + Chronaxie / t).
 */

const W = 640
const H = 320
const PAD = { l: 60, r: 24, t: 24, b: 50 }
const TMIN = 0.02
const TMAX = 1
const IMAX = 3

const FIBRES = [
  { name: 'Aα motorisch', chronaxie: 0.06, rheobase: 0.3, color: 'var(--fig-art)' },
  { name: 'C nozizeptiv', chronaxie: 0.4, rheobase: 0.3, color: 'var(--fig-ven)' },
]

export default function PnbChronaxie(props: FigureProps) {
  const [pulse, setPulse] = useState(0.1)
  const [current, setCurrent] = useState(0.5)
  const plotW = W - PAD.l - PAD.r
  const plotH = H - PAD.t - PAD.b
  const lx = (t: number) => PAD.l + ((Math.log10(t) - Math.log10(TMIN)) / (Math.log10(TMAX) - Math.log10(TMIN))) * plotW
  const ly = (i: number) => PAD.t + plotH - (Math.min(i, IMAX) / IMAX) * plotH

  const curves = FIBRES.map((f) => {
    const pts: string[] = []
    for (let k = 0; k <= 80; k++) {
      const t = 10 ** (Math.log10(TMIN) + (k / 80) * (Math.log10(TMAX) - Math.log10(TMIN)))
      pts.push(`${k ? 'L' : 'M'}${lx(t).toFixed(1)} ${ly(stimulationThreshold(t, f.chronaxie, f.rheobase)).toFixed(1)}`)
    }
    return { ...f, d: pts.join(' '), thr: stimulationThreshold(pulse, f.chronaxie, f.rheobase) }
  })

  const de = (v: number, d = 2) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })
  const interpretation =
    current < 0.2
      ? 'Antwort unter 0,2 mA: Hinweis auf intraneurale Lage, Kanüle zurückziehen'
      : current <= 0.5
        ? 'Antwort bei 0,3–0,5 mA: nervennahe Lage, geeignet zur Injektion'
        : current <= 1
          ? 'Antwort erst über 0,5 mA: Kanüle noch zu weit entfernt, weiter annähern'
          : 'Suchstrom: Annäherung an den Nerv'

  return (
    <Figure title="Reizschwelle, Rheobase und Chronaxie" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Impulsbreite ${pulse} ms, motorische Schwelle ${de(curves[0].thr)} mA`}>
        {[0.02, 0.05, 0.1, 0.2, 0.5, 1].map((t) => (
          <g key={t}>
            <line x1={lx(t)} x2={lx(t)} y1={PAD.t} y2={PAD.t + plotH} className="grid" />
            <text x={lx(t)} y={PAD.t + plotH + 16} textAnchor="middle" className="tick">
              {t.toLocaleString('de-DE')}
            </text>
          </g>
        ))}
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <line x1={PAD.l} x2={W - PAD.r} y1={ly(i)} y2={ly(i)} className="grid" />
            <text x={PAD.l - 8} y={ly(i) + 4} textAnchor="end" className="tick">
              {i}
            </text>
          </g>
        ))}
        <text x={PAD.l + plotW / 2} y={H - 8} textAnchor="middle" className="axis-label">
          Impulsbreite [ms], logarithmisch
        </text>
        <text className="axis-label" transform={`translate(16 ${PAD.t + plotH / 2}) rotate(-90)`} textAnchor="middle">
          Schwellenstrom [mA]
        </text>
        {/* Rheobase */}
        <line x1={PAD.l} x2={W - PAD.r} y1={ly(0.3)} y2={ly(0.3)} className="fig-dash" />
        <text x={W - PAD.r - 4} y={ly(0.3) - 5} textAnchor="end" className="fig-note">
          Rheobase
        </text>
        <line x1={PAD.l} x2={W - PAD.r} y1={ly(0.6)} y2={ly(0.6)} stroke="var(--border)" strokeDasharray="2 4" />
        <text x={W - PAD.r - 4} y={ly(0.6) - 5} textAnchor="end" className="fig-note">
          2 × Rheobase → Chronaxie
        </text>
        {curves.map((c) => (
          <g key={c.name}>
            <path d={c.d} fill="none" stroke={c.color} strokeWidth="2.4" />
            <line x1={lx(c.chronaxie)} x2={lx(c.chronaxie)} y1={ly(0.6)} y2={PAD.t + plotH} stroke={c.color} strokeDasharray="3 3" />
            <circle cx={lx(pulse)} cy={ly(c.thr)} r="4.5" fill={c.color} />
          </g>
        ))}
        <text x={lx(0.03)} y={ly(2.2)} className="fig-label" fill="var(--fig-ven)">
          C-Fasern
        </text>
        <text x={lx(0.022)} y={ly(1.25)} className="fig-label">
          Aα-Fasern
        </text>
        <line x1={lx(pulse)} x2={lx(pulse)} y1={PAD.t} y2={PAD.t + plotH} stroke="var(--fig-line)" strokeWidth="1.2" />
        <text x={lx(pulse) + 6} y={PAD.t + 12} className="fig-value">
          Aα {de(curves[0].thr)} mA · C {de(Math.min(curves[1].thr, 99))} mA
        </text>
      </svg>
      <div className="controls">
        <Slider label="Impulsbreite" value={pulse} min={0.05} max={1} step={0.05} unit="ms" format={(v) => de(v)} onChange={setPulse} />
        <Slider label="Strom bei sichtbarer Muskelantwort" value={current} min={0.1} max={1.5} step={0.05} unit="mA" format={(v) => de(v)} onChange={setCurrent} />
        <p className="muted small">
          Ladung je Impuls {de(chargeNc(current, pulse), 0)} nC. {interpretation}.
        </p>
      </div>
    </Figure>
  )
}
