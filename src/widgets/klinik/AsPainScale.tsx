import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { needsTreatment } from './models/akutschmerz'

/**
 * Numerische Ratingskala mit Interventionsgrenzen: In Ruhe sind Werte über 3,
 * unter Belastung (Husten, Mobilisation) Werte über 5 behandlungsbedürftig.
 */

const X = 40
const W = 640
const CELL = W / 11
const LABELS: [number, string][] = [
  [0, 'kein Schmerz'],
  [2, 'leicht'],
  [5, 'mittelstark'],
  [7, 'stark'],
  [10, 'maximal'],
]

export default function AsPainScale(props: FigureProps) {
  const [nrs, setNrs] = useState(4)
  const [load, setLoad] = useState(false)
  const limit = load ? 5 : 3
  const treat = needsTreatment(nrs, load)
  return (
    <Figure title="Schmerzmessung und Interventionsgrenze" interactive {...props}>
      <div className="chips row">
        <button type="button" className={`chip ${!load ? 'on' : ''}`} onClick={() => setLoad(false)}>
          in Ruhe
        </button>
        <button type="button" className={`chip ${load ? 'on' : ''}`} onClick={() => setLoad(true)}>
          unter Belastung
        </button>
      </div>
      <svg
        viewBox="0 0 720 170"
        className="chart"
        role="img"
        aria-label={`NRS ${nrs} ${load ? 'unter Belastung' : 'in Ruhe'}: ${treat ? 'behandlungsbedürftig' : 'akzeptabel'}`}
      >
        {Array.from({ length: 11 }, (_, i) => (
          <g key={i}>
            <rect
              x={X + i * CELL + 2}
              y={40}
              width={CELL - 4}
              height={40}
              rx={6}
              fill={i > limit ? 'var(--bad)' : 'var(--brand)'}
              opacity={i === nrs ? 1 : 0.25}
            />
            <text
              x={X + i * CELL + CELL / 2}
              y={66}
              textAnchor="middle"
              className="fig-value"
              style={{ fontSize: 16, fill: i === nrs ? 'var(--surface)' : 'var(--text)' }}
            >
              {i}
            </text>
          </g>
        ))}
        <line
          x1={X + (limit + 1) * CELL}
          y1={30}
          x2={X + (limit + 1) * CELL}
          y2={90}
          stroke="var(--text)"
          strokeWidth={2}
          strokeDasharray="4 3"
        />
        <text x={X + (limit + 1) * CELL} y={24} textAnchor="middle" className="fig-note">
          Interventionsgrenze
        </text>
        {LABELS.map(([v, l]) => (
          <text
            key={v}
            x={X + v * CELL + CELL / 2}
            y={104}
            textAnchor={v === 0 ? 'start' : v === 10 ? 'end' : 'middle'}
            className="fig-note"
            style={{ fontSize: 10.5 }}
          >
            {l}
          </text>
        ))}
        <text x={X} y={140} className="fig-value" style={{ fontSize: 17, fill: treat ? 'var(--bad)' : 'var(--brand)' }}>
          {treat ? 'behandlungsbedürftig: Analgetikum, nach 30 min erneut messen' : 'akzeptabel: Basistherapie fortführen'}
        </text>
      </svg>
      <div className="controls">
        <Slider label="Angegebener Schmerz (NRS)" min={0} max={10} step={1} value={nrs} onChange={setNrs} format={(v) => `${v}/10`} />
        <p className="muted small">
          Gemessen wird bei Aufnahme, regelmäßig mindestens alle 8 h, vor und nach schmerzhaften Maßnahmen und nach jeder Analgetikagabe.
          Bei kognitiv eingeschränkten Menschen und Beatmeten werden Fremdbeurteilungsskalen verwendet.
        </p>
      </div>
    </Figure>
  )
}
