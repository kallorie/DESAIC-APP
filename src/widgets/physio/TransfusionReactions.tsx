import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { de } from './lib/scale'
import { TRANSFUSION_REACTIONS, VIRUS_RISK } from './models/haemostase'

/**
 * Transfusionsreaktionen ordnen sich nach zwei Achsen: wie schnell sie
 * beginnen und wie häufig sie sind. Die seltenen frühen Reaktionen sind die
 * gefährlichen, die häufigen späten die unterschätzten.
 */

const W = 700
const H = 420
const PAD = { l: 76, r: 188, t: 54, b: 74 }

/** Logarithmische Achsen: Zeit in Minuten, Häufigkeit als Kehrwert. */
const T0 = Math.log10(3)
const T1 = Math.log10(10000)
const F0 = Math.log10(50)
const F1 = Math.log10(100000)

const sx = (min: number) => PAD.l + ((Math.log10(min) - T0) / (T1 - T0)) * (W - PAD.l - PAD.r)
const sy = (oneIn: number) => H - PAD.b - ((Math.log10(oneIn) - F0) / (F1 - F0)) * (H - PAD.t - PAD.b)

const TIME_TICKS = [
  { v: 5, label: '5 min' },
  { v: 30, label: '30 min' },
  { v: 360, label: '6 h' },
  { v: 1440, label: '1 Tag' },
  { v: 7200, label: '5 Tage' },
]
const FREQ_TICKS = [100, 1000, 10000, 100000]
const OFFSET: Record<string, [number, number]> = {
  ahtr: [10, 4],
  fnhtr: [10, 16],
  allergisch: [10, -10],
  trali: [10, -10],
  taco: [8, 18],
  spaet: [-10, 16],
  infekt: [10, -10],
}

export default function TransfusionReactions(props: FigureProps) {
  const [sel, setSel] = useState('trali')
  const current = TRANSFUSION_REACTIONS.find((r) => r.id === sel)!

  return (
    <Figure title="Transfusionsreaktionen nach Zeitpunkt und Häufigkeit" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Transfusionsreaktionen, ausgewählt ${current.label}`}>
        <text x={16} y={26} className="fig-label">
          Beginn und Häufigkeit der Transfusionsreaktionen
        </text>
        {FREQ_TICKS.map((v) => (
          <g key={v}>
            <line x1={PAD.l} x2={W - PAD.r} y1={sy(v)} y2={sy(v)} className="grid" />
            <text x={PAD.l - 8} y={sy(v) + 4} textAnchor="end" className="tick">
              1:{de(v, 0)}
            </text>
          </g>
        ))}
        {TIME_TICKS.map((t) => (
          <text key={t.v} x={sx(t.v)} y={H - PAD.b + 18} textAnchor="middle" className="tick">
            {t.label}
          </text>
        ))}
        <text x={(PAD.l + W - PAD.r) / 2} y={H - 34} textAnchor="middle" className="axis-label">
          Beginn nach Transfusionsbeginn, logarithmisch
        </text>
        <text className="axis-label" transform={`translate(16 ${(PAD.t + H - PAD.b) / 2}) rotate(-90)`} textAnchor="middle">
          Häufigkeit je Einheit
        </text>
        <line x1={PAD.l} x2={W - PAD.r} y1={H - PAD.b} y2={H - PAD.b} stroke="var(--fig-line)" strokeWidth={1.2} />
        <line x1={PAD.l} x2={PAD.l} y1={PAD.t} y2={H - PAD.b} stroke="var(--fig-line)" strokeWidth={1.2} />

        <rect x={PAD.l} y={PAD.t} width={sx(60) - PAD.l} height={H - PAD.b - PAD.t} fill="var(--bad)" opacity={0.06} />
        <text x={PAD.l + 6} y={H - PAD.b - 8} className="fig-note" style={{ fill: 'var(--bad)' }}>
          erste Stunde: sofort beenden
        </text>

        {TRANSFUSION_REACTIONS.map((r) => {
          const active = r.id === sel
          const [dx, dy] = OFFSET[r.id] ?? [8, -10]
          return (
            <g key={r.id} onClick={() => setSel(r.id)} style={{ cursor: 'pointer' }}>
              <circle
                cx={sx(r.onsetMin)}
                cy={sy(r.oneIn)}
                r={active ? 9 : 6}
                fill={r.onsetMin <= 60 ? 'var(--fig-art)' : 'var(--fig-ven)'}
                opacity={active ? 1 : 0.65}
                stroke={active ? 'var(--text)' : 'none'}
                strokeWidth={1.2}
              />
              <text
                x={sx(r.onsetMin) + dx}
                y={sy(r.oneIn) + dy}
                textAnchor={dx < 0 ? 'end' : 'start'}
                className="fig-note"
                paintOrder="stroke"
                stroke="var(--surface)"
                strokeWidth={4}
              >
                {r.label}
              </text>
            </g>
          )
        })}

        <g transform={`translate(${W - PAD.r + 14} ${PAD.t + 10})`}>
          <text className="fig-label">Restrisiko einer Übertragung</text>
          {VIRUS_RISK.map((v, i) => (
            <text key={v.id} y={22 + i * 18} className="fig-note">
              {v.label}: unter 1:{de(v.oneIn / 1000000, 0)} Mio.
            </text>
          ))}
          {['Die Verwechslung am Bett', 'ist um Größenordnungen', 'wahrscheinlicher als jede', 'Virusübertragung.'].map((line, i) => (
            <text key={line} y={92 + i * 16} className="fig-note">
              {line}
            </text>
          ))}
        </g>
      </svg>

      <div className="controls">
        <div className="segmented">
          {TRANSFUSION_REACTIONS.map((r) => (
            <button key={r.id} type="button" className={r.id === sel ? 'is-active' : ''} onClick={() => setSel(r.id)}>
              {r.label}
            </button>
          ))}
        </div>
        <div className="readout">
          <div>
            <span className="fig-value">{current.leitsymptom}</span>
            <span>Leitsymptom</span>
          </div>
          <div>
            <span className="fig-value">{current.mechanismus}</span>
            <span>Mechanismus</span>
          </div>
          <div>
            <span className="fig-value">{current.massnahme}</span>
            <span>Maßnahme</span>
          </div>
        </div>
        <p className="fig-note">
          Unter Allgemeinanästhesie fehlen Schmerz, Unruhe und Übelkeit als Warnzeichen. Übrig bleiben ein
          unerklärlicher Blutdruckabfall, eine diffuse Blutung im Operationsgebiet und eine dunkle Verfärbung des Urins.
        </p>
      </div>
    </Figure>
  )
}
