import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { EPIDURAL_PROCEDURES, SEGMENTS, coversSegments, epiduralSpread } from './models/akutschmerz'

/**
 * Segmentale Begrenzung der Periduralanalgesie: Der Katheter wird in der Mitte
 * des Operationsgebietes platziert, das Volumen bestimmt die Ausbreitung nach
 * kranial und kaudal. Ein zu tief liegender Katheter erreicht die benötigten
 * Segmente nur mit einem Volumen, das eine unnötig breite Sympathikolyse
 * verursacht.
 */

const X0 = 46
const W = 600
const CELL = W / SEGMENTS.length
const H = 250

export default function AsEpiduralSegments(props: FigureProps) {
  const [proc, setProc] = useState(EPIDURAL_PROCEDURES[0])
  const [volume, setVolume] = useState(12)
  const [insertion, setInsertion] = useState(EPIDURAL_PROCEDURES[0].insertion)
  const spread = epiduralSpread(insertion, volume)
  const ok = coversSegments(spread, proc.need)
  const choose = (p: (typeof EPIDURAL_PROCEDURES)[number]) => {
    setProc(p)
    setInsertion(p.insertion)
  }
  return (
    <Figure title="Segmentale Ausbreitung der Periduralanalgesie" interactive {...props}>
      <div className="chips row">
        {EPIDURAL_PROCEDURES.map((p) => (
          <button key={p.id} type="button" className={`chip ${p.id === proc.id ? 'on' : ''}`} onClick={() => choose(p)}>
            {p.label}
          </button>
        ))}
      </div>
      <svg
        viewBox={`0 0 720 ${H}`}
        className="chart"
        role="img"
        aria-label={`Punktion ${SEGMENTS[insertion]}, Ausbreitung ${SEGMENTS[spread[0]]} bis ${SEGMENTS[spread[1]]}, benötigt ${SEGMENTS[proc.need[0]]} bis ${SEGMENTS[proc.need[1]]}`}
      >
        <text x={X0} y={26} className="fig-label">
          benötigt
        </text>
        <rect
          x={X0 + proc.need[0] * CELL}
          y={34}
          width={(proc.need[1] - proc.need[0] + 1) * CELL}
          height={26}
          rx={5}
          fill="var(--fig-tissue)"
          opacity={0.45}
        />
        <text x={X0 + proc.need[0] * CELL + 8} y={52} className="fig-value" style={{ fontSize: 13 }}>
          {SEGMENTS[proc.need[0]]}–{SEGMENTS[proc.need[1]]}
        </text>
        <text x={X0} y={88} className="fig-label">
          erreicht
        </text>
        {SEGMENTS.map((s, i) => {
          const inside = i >= spread[0] && i <= spread[1]
          return (
            <g key={s}>
              <rect
                x={X0 + i * CELL + 1}
                y={96}
                width={CELL - 2}
                height={26}
                rx={4}
                fill={inside ? (ok ? 'var(--brand)' : 'var(--bad)') : 'var(--fig-line)'}
                opacity={inside ? 0.85 : 0.25}
              />
              <text x={X0 + i * CELL + CELL / 2} y={138} textAnchor="middle" className="fig-note" style={{ fontSize: 9.5 }}>
                {s}
              </text>
            </g>
          )
        })}
        <line x1={X0 + insertion * CELL + CELL / 2} y1={150} x2={X0 + insertion * CELL + CELL / 2} y2={92} stroke="var(--text)" strokeWidth={2} />
        <text x={X0 + insertion * CELL + CELL / 2} y={166} textAnchor="middle" className="fig-note">
          Punktion {SEGMENTS[insertion]}
        </text>
        <text x={X0} y={200} className="fig-value" style={{ fontSize: 16, fill: ok ? 'var(--brand)' : 'var(--bad)' }}>
          {ok
            ? `${SEGMENTS[proc.need[0]]}–${SEGMENTS[proc.need[1]]} abgedeckt`
            : `Lücke: ${SEGMENTS[proc.need[0]]}–${SEGMENTS[proc.need[1]]} nicht vollständig erreicht`}
        </text>
        <text x={X0} y={226} className="fig-note">
          {spread[1] - spread[0] + 1} Segmente aus {volume.toLocaleString('de-DE')} ml · empfohlene Höhe {SEGMENTS[proc.insertion]} · {proc.note}
        </text>
      </svg>
      <div className="controls">
        <Slider
          label="Punktionshöhe"
          min={0}
          max={SEGMENTS.length - 1}
          step={1}
          value={insertion}
          onChange={setInsertion}
          format={(v) => SEGMENTS[v]}
        />
        <Slider
          label="Einzeldosis"
          min={3}
          max={20}
          step={1}
          value={volume}
          onChange={setVolume}
          format={(v) => `${v.toLocaleString('de-DE')} ml`}
        />
        <p className="muted small">
          Faustregel: etwa 1,3 ml Lokalanästhetikum je Segment beim Erwachsenen, thorakal eher weniger. Die Ausbreitung nimmt im Alter,
          in der Schwangerschaft und bei erhöhtem intraabdominellem Druck zu. Entscheidend ist nicht die Konzentration, sondern das
          Volumen.
        </p>
      </div>
    </Figure>
  )
}
