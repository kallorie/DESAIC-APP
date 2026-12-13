import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { camIcu } from './models/icuweitere'

/**
 * Confusion Assessment Method for the ICU: Merkmal 1 und 2 sowie
 * Merkmal 3 oder 4 ergeben ein positives Delirscreening.
 */

interface Box {
  nr: number
  head: string
  lines: string[]
  on: boolean
}

export default function IeCamIcu(props: FigureProps) {
  const [acute, setAcute] = useState(true)
  const [inattention, setInattention] = useState(true)
  const [disorganized, setDisorganized] = useState(false)
  const [rass, setRass] = useState(-1)
  const r = camIcu({ acute, inattention, rass, disorganized })
  const color = r.result === 'positiv' ? 'var(--bad)' : r.result === 'negativ' ? 'var(--brand)' : 'var(--fig-cond)'
  const boxes: Box[] = [
    { nr: 1, head: 'Akuter Beginn', lines: ['oder fluktuierender', 'Verlauf'], on: acute },
    { nr: 2, head: 'Unaufmerksamkeit', lines: ['mehr als 2 Fehler', 'im Buchstabentest'], on: inattention },
    { nr: 3, head: 'Bewusstsein verändert', lines: ['RASS ungleich 0'], on: r.feature3 },
    { nr: 4, head: 'Unorganisiertes Denken', lines: ['mehr als 1 Fehler', 'bei Fragen und Befehl'], on: disorganized },
  ]
  const pos = [
    { x: 10, y: 60 },
    { x: 200, y: 60 },
    { x: 410, y: 14 },
    { x: 410, y: 112 },
  ]
  const BW = 176
  const BH = 84
  const chips: [string, boolean, (b: boolean) => void][] = [
    ['Merkmal 1', acute, setAcute],
    ['Merkmal 2', inattention, setInattention],
    ['Merkmal 4', disorganized, setDisorganized],
  ]
  return (
    <Figure title="CAM-ICU: Delirscreening" interactive {...props}>
      <div className="chips row">
        {chips.map(([label, v, set]) => (
          <button key={label} type="button" className={`chip ${v ? 'on' : ''}`} onClick={() => set(!v)}>
            {label}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 720 260" className="chart" role="img" aria-label={`CAM-ICU ${r.result}`}>
        {boxes.map((b, i) => {
          const p = pos[i]
          return (
            <g key={b.nr}>
              <rect
                x={p.x}
                y={p.y}
                width={BW}
                height={BH}
                rx={8}
                fill={b.on ? 'color-mix(in srgb, var(--bad) 14%, var(--surface))' : 'var(--surface)'}
                stroke={b.on ? 'var(--bad)' : 'var(--fig-line)'}
                strokeWidth={b.on ? 2 : 1}
              />
              <text x={p.x + 10} y={p.y + 22} className="fig-label" style={{ fontSize: 12 }}>
                {b.nr} {b.head}
              </text>
              {b.lines.map((l, k) => (
                <text key={k} x={p.x + 10} y={p.y + 44 + k * 16} className="fig-note" style={{ fontSize: 11 }}>
                  {l}
                </text>
              ))}
              <text x={p.x + BW - 10} y={p.y + BH - 10} textAnchor="end" className="fig-label" style={{ fontSize: 11 }}>
                {b.on ? 'ja' : 'nein'}
              </text>
            </g>
          )
        })}
        <text x={193} y={108} textAnchor="middle" className="fig-label">
          +
        </text>
        <text x={387} y={108} textAnchor="middle" className="fig-label">
          +
        </text>
        <path d="M 406 56 L 398 56 L 398 154 L 406 154" fill="none" stroke="var(--fig-line)" strokeWidth={1.5} />
        <text x={498} y={107} textAnchor="middle" className="fig-note" style={{ fontSize: 11 }}>
          oder
        </text>
        <text x={600} y={92} className="fig-note">
          Ergebnis
        </text>
        <text x={600} y={116} className="fig-value" style={{ fontSize: 17, fill: color }}>
          {r.result === 'nicht beurteilbar' ? 'nicht prüfbar' : r.result}
        </text>
        <text x={10} y={236} className="fig-label">
          {r.result === 'nicht beurteilbar'
            ? 'RASS −4 oder −5: zu tief sediert, CAM-ICU später wiederholen'
            : r.result === 'positiv'
              ? 'Delir: Auslöser suchen und behandeln, nichtmedikamentöse Maßnahmen, Sedativa prüfen'
              : 'Kein Delir zum Zeitpunkt der Prüfung; Screening mindestens einmal pro Schicht'}
        </text>
      </svg>
      <div className="controls">
        <Slider label="RASS" min={-5} max={4} step={1} value={rass} onChange={setRass} format={(v) => (v > 0 ? `+${v}` : `${v}`)} />
        <p className="muted small">
          Die Unaufmerksamkeit wird mit einer Buchstabenfolge geprüft, bei der der Patient bei einem bestimmten Buchstaben die Hand drückt.
          Das hypoaktive Delir ist häufiger als das agitierte und wird ohne strukturiertes Screening meist übersehen.
        </p>
      </div>
    </Figure>
  )
}
