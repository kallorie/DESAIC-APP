import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { CERVICAL_PLEXUS_LEVELS, HEAD_NECK_NERVES, HEAD_NECK_PROCEDURES } from './models/ra'

const W = 720
const H = 300

/** Lage der Einstichpunkte im Schema: x, y auf dem Kopf-Hals-Umriss. */
const POINTS: Record<string, [number, number]> = {
  supratrochlearis: [196, 92],
  supraorbitalis: [214, 84],
  zygomaticotemporalis: [238, 104],
  auriculotemporalis: [262, 124],
  'occipitalis-major': [168, 112],
  'occipitalis-minor': [182, 138],
  'auricularis-magnus': [232, 168],
  'transversus-colli': [250, 196],
  supraclaviculares: [236, 222],
  infraorbitalis: [224, 124],
  mentalis: [226, 160],
}

/**
 * Blockaden an Kopf und Hals: welche Nerven ein Eingriff braucht, wo sie
 * erreicht werden und welche Tiefe am Plexus cervicalis gewählt wird.
 */
export default function RpHeadNeckBlocks(props: FigureProps) {
  const [procedure, setProcedure] = useState(HEAD_NECK_PROCEDURES[0].id)
  const p = HEAD_NECK_PROCEDURES.find((x) => x.id === procedure)!
  const needed = new Set(p.nerves)

  return (
    <Figure title="Blockaden an Kopf und Hals" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Nerven für ${p.label}`}>
        {/* Kopf-Hals-Umriss, von der Seite nach links blickend */}
        <path
          d="M214 44 C254 44 274 70 274 104 C274 126 266 140 258 148 L258 170 C258 186 268 196 282 202 L282 258 L160 258 L160 200 C160 182 168 168 176 158 C164 146 156 126 156 102 C156 68 176 44 214 44 Z"
          fill="var(--fig-tissue)"
          opacity={0.25}
          stroke="var(--fig-line)"
          strokeWidth={1.2}
        />
        <circle cx={252} cy={126} r={13} fill="none" stroke="var(--fig-line)" strokeWidth={1} />
        {HEAD_NECK_NERVES.map((n) => {
          const pt = POINTS[n.id]
          if (!pt) return null
          const on = needed.has(n.id)
          return (
            <circle
              key={n.id}
              cx={pt[0]}
              cy={pt[1]}
              r={on ? 6 : 3.5}
              fill={on ? 'var(--fig-art)' : 'var(--fig-line)'}
              opacity={on ? 1 : 0.45}
            />
          )
        })}
        <text x={160} y={278} className="fig-note">
          Kopf von links, Tragus als Kreis
        </text>

        <text x={330} y={26} className="fig-label">
          {p.label}
        </text>
        {p.nerves.map((id, i) => {
          const n = HEAD_NECK_NERVES.find((x) => x.id === id)!
          return (
            <g key={id} transform={`translate(330 ${40 + i * 38})`}>
              <circle cx={6} cy={10} r={5} fill="var(--fig-art)" />
              <text x={20} y={14} className="fig-label" style={{ fontSize: 12 }}>
                {n.label} ({n.origin})
              </text>
              <text x={20} y={29} className="fig-note">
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
