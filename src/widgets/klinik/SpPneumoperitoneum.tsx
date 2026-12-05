import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'

/**
 * Kapnoperitoneum: qualitative Richtung und Größenordnung der Veränderungen
 * gegenüber dem Ausgangswert in Abhängigkeit vom intraabdominellen Druck und
 * von der Lagerung. Didaktische Näherung, keine Messwerte.
 */

type Pos = 'kopftief' | 'flach' | 'kopfhoch'

function effects(p: number, pos: Pos) {
  const k = pos === 'kopftief' ? 1 : pos === 'kopfhoch' ? -1 : 0
  const preload = (p <= 10 ? p : 10 - 3 * (p - 10)) + 8 * k
  const co = (p <= 12 ? -0.8 * p : -9.6 - 2.5 * (p - 12)) + 6 * k
  return [
    ['Gefäßwiderstand (SVR)', 2.6 * p],
    ['arterieller Mitteldruck', 1.2 * p],
    ['venöser Rückstrom', preload],
    ['Herzzeitvolumen', co],
    ['FRC, Compliance', -2 * p - 8 * k],
    ['Spitzendruck', 2.2 * p + 6 * k],
    ['etCO₂ bei gleicher Ventilation', 1.6 * p],
    ['Nierendurchblutung', -2.2 * p],
  ] as [string, number][]
}

const W = 640
const H = 340
const L = 220
const R = 620
const MID = (L + R) / 2
const SCALE = (R - L) / 2 / 60
const ROW = 36

export default function SpPneumoperitoneum(props: FigureProps) {
  const [iap, setIap] = useState(12)
  const [pos, setPos] = useState<Pos>('flach')
  const rows = effects(iap, pos)
  return (
    <Figure title="Hämodynamik und Atmung beim Kapnoperitoneum" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Effekte bei ${iap} mmHg intraabdominellem Druck, Lagerung ${pos}`}>
        {[-60, -30, 0, 30, 60].map((v) => (
          <g key={v}>
            <line x1={MID + v * SCALE} x2={MID + v * SCALE} y1={16} y2={16 + rows.length * ROW} className={v === 0 ? 'fig-line' : 'grid'} />
            <text x={MID + v * SCALE} y={16 + rows.length * ROW + 16} textAnchor="middle" className="tick">
              {v > 0 ? '+' : ''}
              {v}
            </text>
          </g>
        ))}
        <text x={MID} y={H - 6} textAnchor="middle" className="axis-label">
          Änderung gegenüber Ausgangswert [%]
        </text>
        {rows.map(([label, v], i) => {
          const y = 16 + i * ROW + 7
          const c = Math.max(-60, Math.min(60, v))
          return (
            <g key={label}>
              <text x={L - 10} y={y + 15} textAnchor="end" className="fig-label">
                {label}
              </text>
              <rect
                x={c >= 0 ? MID : MID + c * SCALE}
                y={y}
                width={Math.abs(c) * SCALE}
                height={22}
                fill={c >= 0 ? 'var(--fig-art)' : 'var(--fig-ven)'}
                opacity={0.8}
              />
            </g>
          )
        })}
      </svg>
      <div className="controls">
        <Slider label="Intraabdomineller Druck" value={iap} min={0} max={20} step={1} unit="mmHg" onChange={setIap} />
        <div className="row">
          {(['kopftief', 'flach', 'kopfhoch'] as Pos[]).map((p) => (
            <button key={p} className={`btn ${p === pos ? '' : 'secondary'}`} onClick={() => setPos(p)}>
              {p === 'kopftief' ? 'Trendelenburg' : p === 'kopfhoch' ? 'Anti-Trendelenburg' : 'Rückenlage'}
            </button>
          ))}
        </div>
        <p className="muted small">
          Qualitative Näherung. Bis etwa 10 mmHg presst der Druck Blut aus dem Splanchnikusgebiet und erhöht kurzfristig die Vorlast;
          darüber werden V. cava und Splanchnikusvenen komprimiert, der Rückstrom fällt.
        </p>
      </div>
    </Figure>
  )
}
