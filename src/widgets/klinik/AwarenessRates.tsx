import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { AWARENESS_RATES, expectedCases } from './models/eeg'

/**
 * Gemeldete Awareness nach Situationen, auf logarithmischer Achse je 100 000
 * Narkosen. Der Regler rechnet die Häufigkeiten auf die Fallzahl einer
 * Abteilung um.
 */

const W = 620
const H = 272
const P = { l: 176, r: 80, t: 26, b: 58 }
const LO = 0.5
const HI = 300
const ROW_H = 44

const de = (v: number, d = 0) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

export default function AwarenessRates(props: FigureProps) {
  const [volume, setVolume] = useState(12000)
  const per100k = (oneIn: number) => 100000 / oneIn
  const x = (v: number) => P.l + ((Math.log10(v) - Math.log10(LO)) / (Math.log10(HI) - Math.log10(LO))) * (W - P.l - P.r)

  return (
    <Figure title="Häufigkeit berichteter Awareness" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Awareness-Häufigkeiten je 100 000 Narkosen">
        {[1, 10, 100].map((v) => (
          <g key={v}>
            <line x1={x(v)} x2={x(v)} y1={P.t - 8} y2={H - P.b} className="grid" />
            <text x={x(v)} y={H - P.b + 18} textAnchor="middle" className="tick">
              {de(v)}
            </text>
          </g>
        ))}
        <text x={(W - P.r + P.l) / 2} y={H - 10} textAnchor="middle" className="axis-label">
          Fälle je 100 000 Narkosen (logarithmisch)
        </text>

        {AWARENESS_RATES.map((r, i) => {
          const yTop = P.t + i * ROW_H
          const w = Math.max(2, x(per100k(r.oneIn)) - P.l)
          return (
            <g key={r.id}>
              <text x={P.l - 10} y={yTop + 15} textAnchor="end" className="fig-label">
                {r.label}
              </text>
              <rect x={P.l} y={yTop + 4} width={w} height={14} fill="var(--fig-art)" opacity={0.85} />
              <text x={P.l + w + 8} y={yTop + 15} className="fig-value">
                1 : {de(r.oneIn)}
              </text>
              <text x={P.l - 10} y={yTop + 30} textAnchor="end" className="fig-note">
                {r.note}
              </text>
            </g>
          )
        })}
      </svg>
      <div className="controls">
        <Slider label="Narkosen der Abteilung im Jahr" value={volume} min={1000} max={40000} step={1000} onChange={setVolume} />
        <div className="readout">
          {AWARENESS_RATES.map((r) => (
            <div key={r.id}>
              <span className="muted small">{r.label}</span>
              <strong>{de(expectedCases(volume, r.oneIn), 1)}</strong>
              <span className="muted small">Fälle im Jahr</span>
            </div>
          ))}
        </div>
        <p className="muted small">
          Die Zahlen stammen aus spontan gemeldeten Fällen. Fragt man strukturiert nach, etwa mit dem Brice-Interview, liegen die
          Häufigkeiten etwa zehn- bis hundertfach höher. Die Rechnung gilt daher nur für Meldungen, nicht für das wirkliche
          Auftreten.
        </p>
      </div>
    </Figure>
  )
}
