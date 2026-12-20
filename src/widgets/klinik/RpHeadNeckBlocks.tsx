import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { CERVICAL_PLEXUS_LEVELS, HEAD_NECK_NERVES, HEAD_NECK_PROCEDURES } from './models/ra'

const W = 720
const ROW = 23

/** Reihenfolge der Darstellung: von der Stirn nach kaudal. */
const ORDER = [
  'supraorbitalis',
  'supratrochlearis',
  'zygomaticotemporalis',
  'infraorbitalis',
  'auriculotemporalis',
  'mentalis',
  'occipitalis-major',
  'occipitalis-minor',
  'auricularis-magnus',
  'transversus-colli',
  'supraclaviculares',
]

/**
 * Blockaden an Kopf und Hals: welche Nerven ein Eingriff braucht, woher sie
 * stammen, was sie versorgen und wo sie erreicht werden.
 */
export default function RpHeadNeckBlocks(props: FigureProps) {
  const [procedure, setProcedure] = useState(HEAD_NECK_PROCEDURES[0].id)
  const p = HEAD_NECK_PROCEDURES.find((x) => x.id === procedure)!
  const needed = new Set(p.nerves)
  const rows = ORDER.map((id) => HEAD_NECK_NERVES.find((n) => n.id === id)!)
  const H = 54 + rows.length * ROW

  return (
    <Figure title="Blockaden an Kopf und Hals" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Nerven für ${p.label}`}>
        <text x={16} y={20} className="fig-label">
          {p.label}
        </text>
        <text x={16} y={42} className="fig-note">
          Nerv
        </text>
        <text x={230} y={42} className="fig-note">
          Ursprung
        </text>
        <text x={400} y={42} className="fig-note">
          Versorgungsgebiet
        </text>
        {rows.map((n, i) => {
          const on = needed.has(n.id)
          const y = 54 + i * ROW
          return (
            <g key={n.id} opacity={on ? 1 : 0.42}>
              {on && <rect x={10} y={y - 1} width={W - 20} height={ROW - 3} rx={4} fill="var(--fig-art)" opacity={0.14} />}
              <circle cx={20} cy={y + 9} r={on ? 5 : 3} fill={on ? 'var(--fig-art)' : 'var(--fig-line)'} />
              <text x={34} y={y + 13} className={on ? 'fig-label' : 'fig-note'} style={{ fontSize: 12 }}>
                {n.label}
              </text>
              <text x={230} y={y + 13} className="fig-note">
                {n.origin.replace('Plexus cervicalis ', 'Pl. cerv. ')}
              </text>
              <text x={400} y={y + 13} className="fig-note">
                {n.area}
              </text>
            </g>
          )
        })}
      </svg>

      <div className="controls">
        <div className="segmented">
          {HEAD_NECK_PROCEDURES.map((x) => (
            <button key={x.id} type="button" className={procedure === x.id ? 'on' : ''} onClick={() => setProcedure(x.id)}>
              {x.label}
            </button>
          ))}
        </div>
        <p className="fig-note">{p.caution}</p>
        <ul className="muted small">
          {p.nerves.map((id) => {
            const n = HEAD_NECK_NERVES.find((x) => x.id === id)!
            return (
              <li key={id}>
                <strong>{n.label}:</strong> {n.landmark}
              </li>
            )
          })}
        </ul>
        <p className="fig-note">
          Plexus cervicalis: {CERVICAL_PLEXUS_LEVELS.map((l) => `${l.label} – ${l.use}`).join(' · ')}
        </p>
      </div>
    </Figure>
  )
}
