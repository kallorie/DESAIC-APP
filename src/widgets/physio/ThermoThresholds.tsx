import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { de } from './lib/scale'
import { interthresholdRange, THRESHOLDS_ANESTHESIA, THRESHOLDS_AWAKE } from './models/thermoreg'

/**
 * Die thermoregulatorischen Antworten setzen an festen Schwellen ein. Zwischen
 * Schwitzen und Vasokonstriktion liegt der schmale interthreshold range, in dem
 * keine Gegenregulation läuft. Unter Allgemeinanästhesie weitet er sich auf das
 * Zehn- bis Zwanzigfache, weshalb der Patient passiv auskühlt.
 */

const W = 700
const H = 300
const PAD_L = 150
const PAD_R = 220
const scaleY = (t: number) => H - 40 - ((t - 33) / (38 - 33)) * (H - 80)

export default function ThermoThresholds(props: FigureProps) {
  const [anesthetized, setAnesthetized] = useState(false)
  const t = anesthetized ? THRESHOLDS_ANESTHESIA : THRESHOLDS_AWAKE
  const barX = PAD_L + 40
  const barW = W - PAD_L - PAD_R

  const bands = [
    { label: 'Schwitzen', temp: t.sweating, color: 'var(--fig-art)' },
    { label: 'Vasokonstriktion', temp: t.vasoconstriction, color: 'var(--brand)' },
    { label: 'Zittern', temp: t.shivering, color: 'var(--fig-ven)' },
  ]

  return (
    <Figure title="Thermoregulatorische Schwellen und interthreshold range" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Interthreshold range ${de(interthresholdRange(anesthetized), 1)} Grad`}>
        {/* Temperaturachse */}
        {[33, 34, 35, 36, 37, 38].map((v) => (
          <g key={v}>
            <line x1={barX} x2={barX + barW} y1={scaleY(v)} y2={scaleY(v)} className="grid" />
            <text x={barX - 10} y={scaleY(v) + 4} textAnchor="end" className="tick">
              {de(v, 0)}
            </text>
          </g>
        ))}
        <text className="axis-label" transform={`translate(16 ${H / 2}) rotate(-90)`} textAnchor="middle">
          Kerntemperatur [°C]
        </text>

        {/* interthreshold range: Band zwischen Schwitzen und Vasokonstriktion */}
        <rect x={barX} y={scaleY(t.sweating)} width={barW} height={scaleY(t.vasoconstriction) - scaleY(t.sweating)} fill="var(--brand)" opacity={0.12} />
        {scaleY(t.vasoconstriction) - scaleY(t.sweating) > 26 && (
          <text x={barX + barW / 2} y={(scaleY(t.sweating) + scaleY(t.vasoconstriction)) / 2 + 4} textAnchor="middle" className="fig-note">
            keine Gegenregulation
          </text>
        )}

        {bands.map((b) => {
          // Beschriftungen vertikal entzerren, wenn die Schwellen eng beieinanderliegen
          let labelY = scaleY(b.temp)
          const above = bands.filter((o) => o.temp > b.temp)
          for (const o of above) labelY = Math.max(labelY, scaleY(o.temp) + 16)
          return (
            <g key={b.label}>
              <line x1={barX} x2={barX + barW} y1={scaleY(b.temp)} y2={scaleY(b.temp)} stroke={b.color} strokeWidth={2.2} />
              {Math.abs(labelY - scaleY(b.temp)) > 2 && (
                <line x1={barX + barW} y1={scaleY(b.temp)} x2={barX + barW + 8} y2={labelY - 4} stroke={b.color} strokeWidth={0.6} />
              )}
              <text x={barX + barW + 10} y={labelY} className="fig-value" style={{ fill: b.color }}>
                {b.label} {de(b.temp, 1)}
              </text>
            </g>
          )
        })}

        <text x={barX} y={H - 14} className="fig-value" style={{ fill: 'var(--text)' }}>
          interthreshold range: {de(interthresholdRange(anesthetized), 1)} °C
        </text>
      </svg>

      <div className="controls">
        <div className="segmented">
          <button type="button" className={!anesthetized ? 'is-active' : ''} onClick={() => setAnesthetized(false)}>
            wach
          </button>
          <button type="button" className={anesthetized ? 'is-active' : ''} onClick={() => setAnesthetized(true)}>
            Allgemeinanästhesie
          </button>
        </div>
        <p className="fig-note">
          Wach beträgt der interthreshold range nur etwa 0,2 °C, die Temperatur wird also eng geregelt. Anästhetika senken
          die kalte Schwelle und heben die warme leicht an; der range weitet sich auf 2 bis 4 °C, und der Körper verliert
          innerhalb dieser Spanne jede aktive Gegenregulation.
        </p>
      </div>
    </Figure>
  )
}
