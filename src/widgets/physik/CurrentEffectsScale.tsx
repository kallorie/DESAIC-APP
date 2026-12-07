import Figure, { type FigureProps } from '../../components/Figure'
import { de } from '../physio/lib/scale'
import { CURRENT_EFFECTS } from './models/elektro'

/**
 * Wirkungen netzfrequenten Wechselstroms in Abhängigkeit von der Stromstärke.
 * Beim Makroschock fließt der Strom über die Haut, und nur ein kleiner Teil
 * erreicht das Herz; beim Mikroschock wird der Strom über einen Katheter oder
 * eine Elektrode direkt ins Herz geleitet, und schon etwa 100 µA können
 * Kammerflimmern auslösen.
 */

const W = 720
const ROW_H = 30
const TOP = 50
const X0 = 210
const X1 = 690
const LOG_MIN = -2
const LOG_MAX = 4
const pos = (ma: number) => X0 + ((Math.log10(ma) - LOG_MIN) / (LOG_MAX - LOG_MIN)) * (X1 - X0)

function fmt(ma: number) {
  if (ma < 1) return `${de(ma * 1000, 0)} µA`
  if (ma >= 1000) return `${de(ma / 1000, 0)} A`
  return `${de(ma, 0)} mA`
}

export default function CurrentEffectsScale(props: FigureProps) {
  const h = TOP + CURRENT_EFFECTS.length * ROW_H + 40
  return (
    <Figure title="Stromstärke und Wirkung" {...props}>
      <svg
        viewBox={`0 0 ${W} ${h}`}
        className="chart"
        role="img"
        aria-label="Schwellen von Mikroschock und Makroschock auf logarithmischer Skala"
      >
        <text x={16} y={28} className="fig-value" style={{ fill: 'var(--violet)', fontSize: 11 }}>
          Mikroschock (direkt am Herzen)
        </text>
        <text x={360} y={28} className="fig-value" style={{ fill: 'var(--bad)', fontSize: 11 }}>
          Makroschock (über die Haut)
        </text>
        {CURRENT_EFFECTS.map((e, i) => {
          const y = TOP + i * ROW_H
          const color = e.micro ? 'var(--violet)' : 'var(--bad)'
          return (
            <g key={e.label}>
              <text x={16} y={y + 4} className="fig-note" style={{ fontSize: 10.5 }}>
                {e.label}
              </text>
              <line x1={X0} y1={y} x2={pos(e.ma)} y2={y} stroke={color} strokeWidth={6} strokeLinecap="round" opacity={0.75} />
              <text x={pos(e.ma) + 8} y={y + 4} className="fig-value" style={{ fill: color, fontSize: 10.5 }}>
                {fmt(e.ma)}
              </text>
            </g>
          )
        })}
        {[0.01, 0.1, 1, 10, 100, 1000, 10000].map((t) => (
          <g key={t}>
            <line x1={pos(t)} y1={h - 34} x2={pos(t)} y2={h - 28} stroke="var(--fig-line)" strokeWidth={1} />
            <text x={pos(t)} y={h - 14} textAnchor="middle" className="fig-note" style={{ fontSize: 9.5 }}>
              {fmt(t)}
            </text>
          </g>
        ))}
        <line x1={X0} y1={h - 34} x2={X1} y2={h - 34} stroke="var(--fig-line)" strokeWidth={0.8} />
      </svg>
    </Figure>
  )
}
