import Figure, { type FigureProps } from '../../components/Figure'
import { TEMPERATURE_SITES } from './models/thermoreg'

/**
 * Die Temperaturmessung zielt auf die Kerntemperatur. Kernnahe Orte wie der
 * distale Ösophagus oder der Nasopharynx folgen raschen Änderungen; Blase und
 * Rektum sind träge, Haut und Axilla unterschätzen den Kern.
 */

const W = 700
const H = 300

export default function TemperatureSites(props: FigureProps) {
  const core = TEMPERATURE_SITES.filter((s) => s.typ.startsWith('Kern'))
  const peripheral = TEMPERATURE_SITES.filter((s) => s.typ === 'peripher')

  return (
    <Figure title="Orte der Temperaturmessung" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Kernnahe und periphere Messorte der Temperatur">
        <text x={24} y={30} className="fig-value" style={{ fill: 'var(--fig-art)', fontSize: 14 }}>
          kernnahe Orte
        </text>
        {core.map((s, i) => {
          const y = 56 + i * 40
          return (
            <g key={s.ort}>
              <circle cx={30} cy={y + 4} r={4} fill="var(--fig-art)" />
              <text x={46} y={y + 8} className="fig-value" style={{ fill: 'var(--text)' }}>
                {s.ort}
              </text>
              <text x={46} y={y + 24} className="fig-note">
                {s.hinweis}
              </text>
            </g>
          )
        })}

        <line x1={W / 2} y1={24} x2={W / 2} y2={H - 24} stroke="var(--fig-line)" strokeWidth={0.6} />

        <text x={W / 2 + 20} y={30} className="fig-value" style={{ fill: 'var(--brand)', fontSize: 14 }}>
          periphere Orte
        </text>
        {peripheral.map((s, i) => {
          const y = 56 + i * 40
          return (
            <g key={s.ort}>
              <circle cx={W / 2 + 26} cy={y + 4} r={4} fill="var(--brand)" />
              <text x={W / 2 + 42} y={y + 8} className="fig-value" style={{ fill: 'var(--text)' }}>
                {s.ort}
              </text>
              <text x={W / 2 + 42} y={y + 24} className="fig-note">
                {s.hinweis}
              </text>
            </g>
          )
        })}
        <text x={W / 2 + 20} y={140} className="fig-note">
          Für den intraoperativen Alltag gilt der
        </text>
        <text x={W / 2 + 20} y={156} className="fig-note">
          distale Ösophagus als praktikabler Standard;
        </text>
        <text x={W / 2 + 20} y={172} className="fig-note">
          die Pulmonalarterie ist der Goldstandard.
        </text>
      </svg>
    </Figure>
  )
}
