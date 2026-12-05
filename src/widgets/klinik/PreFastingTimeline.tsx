import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Präoperative Nüchternheitsgrenzen vor elektiven Eingriffen als Zeitstrahl:
 * Erwachsene nach ESAIC/DGAI, Kinder nach der ESAIC-Leitlinie 2022.
 */

const W = 680
const H = 260
const PAD = { l: 200, r: 24, t: 34, b: 44 }
const MAXH = 8

type Item = { name: string; h: number; note?: string }
const ADULT: Item[] = [
  { name: 'klare Flüssigkeit', h: 2, note: 'Wasser, Tee, Kaffee ohne Milch, KH-Drink' },
  { name: 'Milch, leichte Mahlzeit', h: 6 },
  { name: 'fettreiche Mahlzeit, Fleisch', h: 8 },
  { name: 'Kaugummi, Bonbon, Rauchen', h: 0, note: 'kein Grund zur Verschiebung' },
]
const CHILD: Item[] = [
  { name: 'klare Flüssigkeit', h: 1, note: 'bis 3 ml/kg, ausdrücklich erwünscht' },
  { name: 'Muttermilch', h: 3 },
  { name: 'Formula-, Kuhmilch', h: 4 },
  { name: 'feste Nahrung', h: 6 },
]

export default function PreFastingTimeline(props: FigureProps) {
  const [kids, setKids] = useState(false)
  const rows = kids ? CHILD : ADULT
  const pw = W - PAD.l - PAD.r
  const x = (h: number) => W - PAD.r - (h / MAXH) * pw
  const rh = (H - PAD.t - PAD.b) / rows.length
  return (
    <Figure title="Präoperative Nüchternheit" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Nüchternheitsgrenzen für ${kids ? 'Kinder' : 'Erwachsene'}`}>
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((h) => (
          <g key={h}>
            <line x1={x(h)} x2={x(h)} y1={PAD.t - 4} y2={H - PAD.b} className="grid" />
            <text x={x(h)} y={H - PAD.b + 16} textAnchor="middle" className="tick">
              {h === 0 ? 'Einleitung' : `−${h} h`}
            </text>
          </g>
        ))}
        <text x={PAD.l + pw / 2} y={H - 6} textAnchor="middle" className="axis-label">
          Zeit bis zur Narkoseeinleitung [h]
        </text>
        <text x={x(MAXH)} y={PAD.t - 12} className="fig-note">
          erlaubt
        </text>
        <text x={x(0) - 4} y={PAD.t - 12} textAnchor="end" className="fig-note">
          Karenz
        </text>
        {rows.map((r, i) => {
          const y = PAD.t + i * rh + rh / 2
          return (
            <g key={r.name}>
              <text x={PAD.l - 10} y={y + 4} textAnchor="end" className="fig-label">
                {r.name}
              </text>
              <rect x={x(MAXH)} y={y - 9} width={x(r.h) - x(MAXH)} height={18} rx="4" fill="var(--fig-ven)" opacity="0.35" />
              {r.h > 0 && <rect x={x(r.h)} y={y - 9} width={x(0) - x(r.h)} height={18} rx="4" fill="var(--fig-art)" opacity="0.75" />}
              {r.h > 0 && (
                <text x={x(r.h) + 6} y={y + 4} className="fig-label" style={{ fill: 'var(--surface)' }}>
                  {r.h} h
                </text>
              )}
              {r.note && (
                <text x={x(MAXH) + 6} y={y + 4} className="fig-note">
                  {r.note}
                </text>
              )}
            </g>
          )
        })}
      </svg>
      <div className="controls">
        <div className="segmented">
          <button className={!kids ? 'is-active' : ''} onClick={() => setKids(false)}>
            Erwachsene
          </button>
          <button className={kids ? 'is-active' : ''} onClick={() => setKids(true)}>
            Kinder
          </button>
        </div>
        <p className="muted small">
          Die Grenzen gelten für elektive Eingriffe bei Patienten ohne zusätzliches Aspirationsrisiko. Unnötig lange Karenz, vor allem für klare
          Flüssigkeit, fördert Durst, Hypovolämie, Hypoglykämie und beim älteren Menschen das postoperative Delir.
        </p>
      </div>
    </Figure>
  )
}
