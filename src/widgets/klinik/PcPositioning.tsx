import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { POSITIONS, SITES, sitesFor, type SiteId } from './models/komplikationen'

/**
 * Lagerungsschäden: gefährdete Nerven, Augen und Hautareale je nach
 * Lagerung, auf einer schematischen Körperfigur markiert.
 */

const POS: Record<SiteId, [number, number]> = {
  auge: [160, 52],
  plexus: [128, 112],
  radialis: [96, 160],
  ulnaris: [84, 200],
  femoralis: [142, 262],
  ischiadicus: [182, 270],
  peronaeus: [190, 380],
  haut: [160, 440],
}

export default function PcPositioning(props: FigureProps) {
  const [pos, setPos] = useState('steinschnitt')
  const active = sitesFor(pos)
  const p = POSITIONS.find((x) => x.id === pos)!
  return (
    <Figure title="Lagerungsschäden" interactive {...props}>
      <div className="chips row">
        {POSITIONS.map((x) => (
          <button key={x.id} type="button" className={`chip ${x.id === pos ? 'on' : ''}`} onClick={() => setPos(x.id)}>
            {x.label}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 720 470" className="chart" role="img" aria-label={`${p.label}: gefährdet ${active.map((s) => SITES[s]).join(', ')}`}>
        <g fill="var(--fig-line)" opacity={0.18}>
          <circle cx={160} cy={55} r={32} />
          <rect x={118} y={92} width={84} height={160} rx={24} />
          <rect x={86} y={100} width={28} height={150} rx={14} transform="rotate(8 100 100)" />
          <rect x={206} y={100} width={28} height={150} rx={14} transform="rotate(-8 220 100)" />
          <rect x={124} y={240} width={34} height={200} rx={16} />
          <rect x={162} y={240} width={34} height={200} rx={16} />
        </g>
        {(Object.keys(POS) as SiteId[]).map((s) => {
          const [x, y] = POS[s]
          const on = active.includes(s)
          return <circle key={s} cx={x} cy={y} r={on ? 9 : 5} fill={on ? 'var(--bad)' : 'var(--fig-line)'} opacity={on ? 0.9 : 0.4} />
        })}
        <g transform="translate(300 60)">
          <text x={0} y={0} className="fig-label">
            Gefährdet bei {p.label}
          </text>
          {active.map((s, i) => (
            <text key={s} x={0} y={32 + i * 26} className="fig-note" style={{ fontSize: 14 }}>
              • {SITES[s]}
            </text>
          ))}
          <text x={0} y={60 + active.length * 26} className="fig-note">
            {p.note}
          </text>
        </g>
      </svg>
      <div className="controls">
        <p className="muted small">
          Schematische Lage der Prädilektionsstellen. Druck, Dehnung und Minderperfusion wirken zusammen; Hypotension, lange OP-Dauer, Diabetes,
          sehr schlanker oder adipöser Habitus erhöhen das Risiko.
        </p>
      </div>
    </Figure>
  )
}
