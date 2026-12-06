import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { AGENT_PROFILES } from './models/ivanaesthetika'

/**
 * Die Wahl des Einleitungsmittels entscheidet sich am Kreislauf: dieselbe
 * Hypnose, aber sehr verschiedene Wirkung auf Druck, Frequenz und Atmung.
 */

const W = 700
const H = 330
const P = { l: 118, r: 32, t: 48, b: 46 }
const ROW = 42
const ZERO = 300
const SCALE = 3.2

export default function IvHaemodynamics(props: FigureProps) {
  const [metric, setMetric] = useState<'map' | 'hr' | 'apnoea' | 'cmro2'>('map')
  const METRICS = {
    map: { label: 'mittlerer arterieller Druck', unit: '%', signed: true },
    hr: { label: 'Herzfrequenz', unit: '%', signed: true },
    apnoea: { label: 'Apnoe nach Einleitungsdosis', unit: '%', signed: false },
    cmro2: { label: 'zerebraler Sauerstoffverbrauch', unit: '%', signed: true },
  } as const
  const m = METRICS[metric]
  const value = (p: (typeof AGENT_PROFILES)[number]) => p[metric]

  return (
    <Figure title="Wirkung der Einleitungsmittel auf Kreislauf, Atmung und Gehirn" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Vergleich: ${m.label}`}>
        <text x={P.l} y={26} className="fig-label">
          Änderung nach einer Einleitungsdosis: {m.label}
        </text>
        {m.signed && <line x1={ZERO} x2={ZERO} y1={P.t - 6} y2={H - P.b} stroke="var(--fig-line)" strokeWidth={1.2} />}
        {AGENT_PROFILES.map((p, i) => {
          const v = value(p)
          const y = P.t + i * ROW
          const base = m.signed ? ZERO : P.l + 10
          const w = Math.abs(v) * SCALE
          const x = m.signed && v < 0 ? base - w : base
          return (
            <g key={p.id}>
              <text x={P.l - 10} y={y + 14} textAnchor="end" className="fig-note">
                {p.label}
              </text>
              <rect
                x={x}
                y={y}
                width={w}
                height={19}
                rx={3}
                fill={m.signed && v < 0 ? 'var(--fig-ven)' : 'var(--fig-art)'}
              />
              <text x={m.signed && v < 0 ? x - 8 : x + w + 8} y={y + 14} textAnchor={m.signed && v < 0 ? 'end' : 'start'} className="fig-value">
                {v > 0 && m.signed ? '+' : ''}
                {v.toLocaleString('de-DE')} {m.unit}
              </text>
            </g>
          )
        })}
        <text x={P.l} y={H - 16} className="fig-note">
          Werte als grobe Mittelwerte aus Lehrbuchangaben; der einzelne Patient weicht davon ab.
        </text>
      </svg>

      <div className="controls">
        <div className="segmented">
          {(Object.keys(METRICS) as (keyof typeof METRICS)[]).map((k) => (
            <button key={k} type="button" className={k === metric ? 'is-active' : ''} onClick={() => setMetric(k)}>
              {METRICS[k].label}
            </button>
          ))}
        </div>
        <ul className="fig-note">
          {AGENT_PROFILES.map((p) => (
            <li key={p.id}>
              <strong>{p.label}:</strong> {p.note}
            </li>
          ))}
        </ul>
      </div>
    </Figure>
  )
}
