import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { thermodilutionCo } from './models/monitoring'

/** Thermodilutionskurve: Fläche unter der Kurve und Herzzeitvolumen. */

const W = 720
const H = 230
const fmt = (v: number, d = 1) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })
const px = (t: number) => 70 + (t / 30) * (W - 120)
const py = (dT: number) => 170 - dT * 150

export default function ThermodilutionCurve(props: FigureProps) {
  const [co, setCo] = useState(5)
  const [shunt, setShunt] = useState(false)
  // Lognormale Indikatorkurve; Fläche ist umgekehrt proportional zum Herzzeitvolumen.
  const area = 60 / co
  const curve = (t: number) => {
    if (t <= 1) return 0
    const peak = 0.9 * (area / 12)
    const base = peak * Math.exp(-Math.pow(Math.log(t / 5), 2) / 0.6)
    return shunt ? base * 0.55 + peak * 0.35 * Math.exp(-Math.pow(Math.log(t / 14), 2) / 1.6) : base
  }
  const pts = Array.from({ length: 121 }, (_, i) => [i * 0.25, curve(i * 0.25)] as const)
  return (
    <Figure title="Thermodilution: Kurvenfläche und Herzzeitvolumen" interactive {...props}>
      <div className="chips row">
        <button type="button" className={`chip ${!shunt ? 'on' : ''}`} onClick={() => setShunt(false)}>
          normale Kurve
        </button>
        <button type="button" className={`chip ${shunt ? 'on' : ''}`} onClick={() => setShunt(true)}>
          Trikuspidalinsuffizienz
        </button>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Herzzeitvolumen ${fmt(co)} Liter pro Minute`}>
        <line x1={70} y1={170} x2={W - 40} y2={170} stroke="var(--fig-line)" />
        <line x1={70} y1={20} x2={70} y2={170} stroke="var(--fig-line)" />
        <path
          d={`M ${px(0)} ${py(0)} ` + pts.map(([t, v]) => `L ${px(t)} ${py(v)}`).join(' ') + ` L ${px(30)} ${py(0)} Z`}
          fill="var(--fig-ven)"
          opacity={0.3}
        />
        <path d={pts.map(([t, v], i) => `${i ? 'L' : 'M'} ${px(t)} ${py(v)}`).join(' ')} fill="none" stroke="var(--brand)" strokeWidth={2.5} />
        {[0, 10, 20, 30].map((t) => (
          <text key={t} x={px(t)} y={188} textAnchor="middle" className="fig-note" style={{ fontSize: 10.5 }}>
            {t}
          </text>
        ))}
        <text x={W - 40} y={206} textAnchor="end" className="fig-note" style={{ fontSize: 10.5 }}>
          Sekunden nach Injektion
        </text>
        <text x={62} y={28} textAnchor="end" className="fig-note" style={{ fontSize: 10.5 }}>
          ΔT
        </text>
        <text x={px(14)} y={60} className="fig-value" style={{ fontSize: 16 }}>
          HZV = {fmt(co)} l/min
        </text>
        <text x={px(14)} y={84} className="fig-note">
          Fläche unter der Kurve {fmt(area)} K·s · Stewart-Hamilton: HZV ∝ 1 / Fläche
        </text>
        {shunt ? (
          <text x={px(14)} y={106} className="fig-note" style={{ fill: 'var(--bad)' }}>
            Rezirkulation verbreitert die Kurve: Fläche zu groß, Herzzeitvolumen zu niedrig geschätzt
          </text>
        ) : null}
      </svg>
      <div className="controls">
        <Slider label="Tatsächliches Herzzeitvolumen" min={2} max={10} step={0.5} value={co} onChange={setCo} format={(v) => `${fmt(v)} l/min`} />
        <p className="muted small">
          Ein hohes Herzzeitvolumen spült den kalten Indikator rasch vorbei: Die Kurve ist schmal und flach, die Fläche klein. Fehlerquellen
          sind zu warme oder zu kleine Injektatmengen, eine Injektion während der Inspiration, intrakardiale Shunts und eine
          Trikuspidalinsuffizienz, bei der ein Teil des Indikators zurückpendelt.
        </p>
      </div>
    </Figure>
  )
}
