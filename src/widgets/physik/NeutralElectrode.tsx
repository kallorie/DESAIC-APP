import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { de } from '../physio/lib/scale'
import { currentDensity, relativeHeating } from './models/elektro'

/**
 * Die Erwärmung unter der Neutralelektrode wächst mit dem Quadrat der
 * Stromdichte. Löst sich die Elektrode teilweise ab, sinkt die Kontaktfläche,
 * und die Erwärmung steigt überproportional — die Ursache von Verbrennungen.
 * Geteilte Elektroden mit Kontaktüberwachung erkennen dies.
 */

const W = 720
const H = 230
const FULL = 150 // cm²
const CURRENT = 500 // mA

export default function NeutralElectrode(props: FigureProps) {
  const [contact, setContact] = useState(100)
  const area = (FULL * contact) / 100
  const j = currentDensity(CURRENT, area)
  const heat = relativeHeating(area, FULL)
  const color = heat >= 4 ? 'var(--bad)' : heat >= 2 ? 'var(--warn)' : 'var(--brand)'
  const pw = 260
  const ph = 120

  return (
    <Figure title="Kontaktfläche der Neutralelektrode" interactive {...props}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="chart"
        role="img"
        aria-label={`Kontaktfläche ${de(contact, 0)} Prozent: Erwärmung ${de(heat, 1)}-fach`}
      >
        <rect x={40} y={50} width={pw} height={ph} rx={10} fill="var(--fig-fill)" stroke="var(--fig-line)" strokeWidth={1.2} />
        <rect x={40} y={50} width={(pw * contact) / 100} height={ph} rx={10} fill={color} opacity={0.6} />
        <text x={40 + pw / 2} y={36} textAnchor="middle" className="fig-note" style={{ fontSize: 10.5 }}>
          Neutralelektrode ({FULL} cm²)
        </text>
        <text x={40 + (pw * contact) / 200} y={116} textAnchor="middle" className="fig-value" style={{ fill: 'var(--text)', fontSize: 11 }}>
          Kontakt {de(contact, 0)} %
        </text>

        <g transform="translate(380 60)">
          <text x={0} y={0} className="fig-note">
            Stromdichte bei {CURRENT} mA
          </text>
          <text x={0} y={26} className="fig-value" style={{ fontSize: 18, fill: 'var(--text)' }}>
            {de(j, 1)} mA/cm²
          </text>
          <text x={0} y={64} className="fig-note">
            Erwärmung (∝ Stromdichte²)
          </text>
          <text x={0} y={94} className="fig-value" style={{ fontSize: 24, fill: color }}>
            {de(heat, 1)} ×
          </text>
        </g>
        <text x={40} y={212} className="fig-note" style={{ fontSize: 10, fontStyle: 'italic' }}>
          Halbe Kontaktfläche: doppelte Stromdichte, vierfache Wärmeentwicklung
        </text>
      </svg>
      <div className="controls">
        <Slider label="Kontaktfläche" value={contact} min={10} max={100} step={5} unit="%" format={(v) => de(v, 0)} onChange={setContact} />
        <p className="muted small">
          Die Elektrode gehört auf gut durchblutete, haarfreie Muskulatur nahe dem OP-Gebiet, fern von Knochenvorsprüngen und
          Metallimplantaten; der Stromweg soll das Herz und Schrittmachersonden nicht kreuzen.
        </p>
      </div>
    </Figure>
  )
}
