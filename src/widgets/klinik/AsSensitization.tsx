import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { Axes } from '../physio/lib/chart'
import { scales, type Frame } from '../physio/lib/scale'
import { painResponse, painThreshold, type SensState } from './models/akutschmerz'

/**
 * Reiz-Antwort-Kurven der Nozizeption: Periphere Sensibilisierung verschiebt die
 * Kurve nach links (primäre Hyperalgesie), zentrale Sensibilisierung lässt auch
 * nicht schmerzhafte Reize schmerzen (Allodynie) und verstärkt die Antwort.
 */

const f: Frame = { w: 470, h: 270, pad: { l: 56, r: 14, t: 18, b: 46 }, x: [0, 10], y: [0, 10] }
const { sx, sy } = scales(f)

const STATES: { id: SensState; label: string; color: string; note: string[] }[] = [
  { id: 'normal', label: 'normal', color: 'var(--fig-ven)', note: ['Schmerz erst bei noxischem Reiz', 'Warnfunktion'] },
  {
    id: 'peripher',
    label: 'periphere Sensibilisierung',
    color: 'var(--fig-cond)',
    note: ['Entzündungsmediatoren senken', 'die Schwelle der Nozizeptoren:', 'primäre Hyperalgesie im Wundgebiet'],
  },
  {
    id: 'zentral',
    label: 'zentrale Sensibilisierung',
    color: 'var(--fig-art)',
    note: ['NMDA-vermittelte Übererregbarkeit', 'im Hinterhorn: Allodynie und', 'sekundäre Hyperalgesie um die Wunde'],
  },
]

const curve = (s: SensState) =>
  Array.from({ length: 101 }, (_, i) => {
    const x = i / 10
    return `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(painResponse(x, s)).toFixed(1)}`
  }).join('')

export default function AsSensitization(props: FigureProps) {
  const [s, setS] = useState<SensState>('peripher')
  const cur = STATES.find((x) => x.id === s) ?? STATES[0]
  return (
    <Figure title="Periphere und zentrale Sensibilisierung" interactive {...props}>
      <div className="chips row">
        {STATES.map((x) => (
          <button key={x.id} type="button" className={`chip ${x.id === s ? 'on' : ''}`} onClick={() => setS(x.id)}>
            {x.label}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 720 270" className="chart" role="img" aria-label={`${cur.label}: Schmerz ab Reizstärke ${painThreshold(s)}`}>
        <Axes f={f} xTicks={[0, 2, 4, 6, 8, 10]} yTicks={[0, 2, 4, 6, 8, 10]} xLabel="Reizstärke" yLabel="Schmerzintensität">
          <rect x={sx(0)} y={sy(10)} width={sx(5) - sx(0)} height={sy(0) - sy(10)} fill="var(--fig-fill)" opacity={0.5} />
          <text x={sx(2.5)} y={sy(9)} textAnchor="middle" className="fig-note">
            nicht noxischer Reiz
          </text>
          <text x={sx(7.5)} y={sy(9)} textAnchor="middle" className="fig-note">
            noxischer Reiz
          </text>
          {STATES.filter((x) => x.id !== s).map((x) => (
            <path key={x.id} d={curve(x.id)} fill="none" stroke={x.color} strokeWidth={1.4} opacity={0.35} />
          ))}
          <path d={curve(s)} fill="none" stroke={cur.color} strokeWidth={2.8} />
        </Axes>
        <g transform="translate(510 50)">
          <text x={0} y={0} className="fig-label" style={{ fill: cur.color }}>
            {cur.label}
          </text>
          {cur.note.map((l, i) => (
            <text key={i} x={0} y={26 + i * 18} className="fig-note">
              {l}
            </text>
          ))}
          {s === 'zentral' && (
            <text x={0} y={100} className="fig-note" style={{ fill: cur.color, fontWeight: 600 }}>
              Allodynie: Schmerz bei Berührung
            </text>
          )}
        </g>
      </svg>
    </Figure>
  )
}
