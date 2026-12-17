import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { DIVALENT_IONS, divalentHandling } from './models/renal'

/**
 * Kalzium, Magnesium und Phosphat werden in unterschiedlichen Abschnitten des
 * Nephrons zurückgewonnen. Daraus folgt, warum ein Schleifendiuretikum Kalzium
 * und Magnesium ausschwemmt, während Parathormon vor allem das Phosphat
 * betrifft.
 */

const W = 720
const H = 330
const X0 = 150
const BAR = 440
const TOP = 96
const ROW = 64

const SEGMENTS = [
  { key: 'proximal' as const, label: 'proximaler Tubulus', color: 'var(--fig-art)' },
  { key: 'thickAscending' as const, label: 'aufsteigender Schenkel', color: 'var(--fig-ven)' },
  { key: 'distal' as const, label: 'distaler Tubulus und Sammelrohr', color: 'var(--brand)' },
]

export default function RenalDivalents(props: FigureProps) {
  const [pth, setPth] = useState(1)
  const [loop, setLoop] = useState(false)

  const rows = DIVALENT_IONS.map((ion) => ({ ion, handling: divalentHandling(ion, { pth, loopDiuretic: loop }) }))

  return (
    <Figure title="Rückresorption von Kalzium, Magnesium und Phosphat" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Anteile der Rückresorption zweiwertiger Ionen nach Nephronabschnitt">
        <text x={16} y={24} className="fig-label">
          Anteil der filtrierten Menge, der zurückgewonnen wird
        </text>
        <text x={16} y={44} className="fig-note">
          {pth === 0 ? 'Parathormon fehlt' : pth === 1 ? 'Parathormon normal' : 'Parathormon gesteigert'}
          {loop ? ' · Schleifendiuretikum' : ''}
        </text>

        {SEGMENTS.map((s, i) => (
          <g key={s.key}>
            <rect x={16 + i * 230} y={58} width={12} height={12} fill={s.color} opacity={0.75} />
            <text x={34 + i * 230} y={68} className="fig-note">
              {s.label}
            </text>
          </g>
        ))}

        {rows.map(({ ion, handling }, r) => {
          const y = TOP + r * ROW
          let x = X0
          return (
            <g key={ion.id}>
              <text x={X0 - 12} y={y + 18} textAnchor="end" className="fig-value">
                {ion.label}
              </text>
              <text x={X0 - 12} y={y + 34} textAnchor="end" className="fig-note">
                {ion.reference}
              </text>
              {SEGMENTS.map((s) => {
                const width = handling[s.key] * BAR
                const seg = (
                  <rect key={s.key} x={x} y={y} width={Math.max(0, width)} height={26} fill={s.color} opacity={0.75} />
                )
                x += width
                return seg
              })}
              <rect x={X0} y={y} width={BAR} height={26} fill="none" stroke="var(--fig-line)" strokeWidth={0.6} />
              <text x={X0 + BAR + 10} y={y + 18} className="fig-value">
                {(handling.excreted * 100).toFixed(0).replace('.', ',')} %
              </text>
              <text x={X0 + BAR + 10} y={y + 33} className="fig-note">
                im Harn
              </text>
            </g>
          )
        })}

        <text x={16} y={H - 40} className="fig-note">
          Das Schleifendiuretikum hebt die parazelluläre Triebkraft im aufsteigenden Schenkel auf; Kalzium und
        </text>
        <text x={16} y={H - 24} className="fig-note">
          Magnesium gehen verloren. Parathormon hemmt dagegen die Phosphatrückresorption im proximalen Tubulus.
        </text>
      </svg>

      <div className="controls">
        <div className="chips row">
          {[
            { v: 0, t: 'kein Parathormon' },
            { v: 1, t: 'Parathormon normal' },
            { v: 2, t: 'Parathormon hoch' },
          ].map((o) => (
            <button key={o.v} type="button" className={pth === o.v ? 'chip on' : 'chip'} onClick={() => setPth(o.v)}>
              {o.t}
            </button>
          ))}
          <button type="button" className={loop ? 'chip on' : 'chip'} onClick={() => setLoop(!loop)}>
            Schleifendiuretikum
          </button>
        </div>
        <p className="muted small">
          Fraktionelle Exkretion unter diesen Bedingungen: Kalzium {(rows[0].handling.excreted * 100).toFixed(0)} %, Magnesium{' '}
          {(rows[1].handling.excreted * 100).toFixed(0)} %, Phosphat {(rows[2].handling.excreted * 100).toFixed(0)} %.
        </p>
      </div>
    </Figure>
  )
}
