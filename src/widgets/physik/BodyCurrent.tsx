import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { de } from '../physio/lib/scale'
import { currentMa, macroEffect } from './models/elektro'

/**
 * Nach dem Ohmschen Gesetz bestimmt der Widerstand des Strompfads, welcher Strom
 * bei einer gegebenen Spannung durch den Körper fließt. Den größten Anteil hat
 * die Haut: Trocken schützt sie, feucht oder umgangen (Katheter, Wunde) nicht.
 */

const PATHS = [
  { key: 'trocken', label: 'Haut trocken', r: 100000 },
  { key: 'feucht', label: 'Haut feucht', r: 1000 },
  { key: 'intern', label: 'Haut umgangen', r: 500 },
]

const W = 720
const H = 220
const BAR_X = 40
const BAR_W = 640
const LOG_MIN = -1 // 0,1 mA
const LOG_MAX = 3 // 1000 mA

const pos = (ma: number) => BAR_X + ((Math.log10(Math.max(ma, 0.1)) - LOG_MIN) / (LOG_MAX - LOG_MIN)) * BAR_W

const ZONES = [
  { from: 0.1, to: 1, color: 'var(--fig-fill)' },
  { from: 1, to: 15, color: 'var(--warn-soft)' },
  { from: 15, to: 100, color: 'var(--warn)' },
  { from: 100, to: 1000, color: 'var(--bad)' },
]

export default function BodyCurrent(props: FigureProps) {
  const [path, setPath] = useState('feucht')
  const [voltage, setVoltage] = useState(230)
  const r = PATHS.find((p) => p.key === path)?.r ?? 1000
  const ma = currentMa(voltage, r)
  const x = Math.min(pos(ma), BAR_X + BAR_W)

  return (
    <Figure title="Spannung, Widerstand und Körperstrom" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`${de(voltage, 0)} V über ${de(r, 0)} Ω: ${de(ma, 1)} mA`}>
        <text x={BAR_X} y={34} className="fig-value" style={{ fill: 'var(--text)', fontSize: 13 }}>
          I = U / R = {de(voltage, 0)} V / {de(r, 0)} Ω = {ma >= 10 ? de(ma, 0) : de(ma, 2)} mA
        </text>
        <text
          x={BAR_X}
          y={58}
          className="fig-value"
          style={{ fill: ma >= 100 ? 'var(--bad)' : ma >= 15 ? 'var(--warn)' : 'var(--brand)', fontSize: 12 }}
        >
          {macroEffect(ma)}
        </text>

        {ZONES.map((z) => (
          <rect key={z.from} x={pos(z.from)} y={90} width={pos(z.to) - pos(z.from)} height={28} fill={z.color} opacity={0.75} />
        ))}
        {[0.1, 1, 10, 100, 1000].map((t) => (
          <g key={t}>
            <line x1={pos(t)} y1={118} x2={pos(t)} y2={124} stroke="var(--fig-line)" strokeWidth={1} />
            <text x={pos(t)} y={140} textAnchor="middle" className="fig-note" style={{ fontSize: 10 }}>
              {de(t, t < 1 ? 1 : 0)} mA
            </text>
          </g>
        ))}
        <path d={`M${x} 84 L${x - 7} 72 L${x + 7} 72 Z`} fill="var(--text)" />
        <line x1={x} y1={84} x2={x} y2={122} stroke="var(--text)" strokeWidth={2} />

        <text x={pos(1)} y={170} textAnchor="middle" className="fig-note" style={{ fontSize: 10 }}>
          Wahrnehmung
        </text>
        <text x={pos(15)} y={170} textAnchor="middle" className="fig-note" style={{ fontSize: 10 }}>
          Loslassen unmöglich
        </text>
        <text x={pos(100)} y={170} textAnchor="middle" className="fig-note" style={{ fontSize: 10 }}>
          Kammerflimmern
        </text>
        <text x={BAR_X} y={204} className="fig-note" style={{ fontSize: 10, fontStyle: 'italic' }}>
          Netzfrequenter Wechselstrom, Durchströmung über die Haut (Makroschock); logarithmische Skala
        </text>
      </svg>

      <div className="controls">
        <div className="chips row">
          {PATHS.map((p) => (
            <button
              key={p.key}
              type="button"
              className={`chip ${path === p.key ? 'on' : ''}`}
              aria-pressed={path === p.key}
              onClick={() => setPath(p.key)}
            >
              {p.label}
            </button>
          ))}
        </div>
        <Slider label="Spannung" value={voltage} min={10} max={400} step={10} unit="V" format={(v) => de(v, 0)} onChange={setVoltage} />
        <p className="muted small">
          Die Widerstände sind grobe Größenordnungen. Entscheidend sind Stromstärke, Stromweg und Einwirkdauer; der Strom durch das Herz ist
          nur ein Bruchteil des Gesamtstroms.
        </p>
      </div>
    </Figure>
  )
}
