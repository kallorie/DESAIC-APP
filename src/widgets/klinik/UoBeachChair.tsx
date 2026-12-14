import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { de } from '../physio/lib/scale'
import { MMHG_PER_CM, brainPressure } from './models/urologieortho'

/**
 * Beach-Chair-Lagerung: hydrostatischer Druckunterschied zwischen
 * Messort und Gehirn.
 */

export default function UoBeachChair(props: FigureProps) {
  const [map, setMap] = useState(70)
  const [height, setHeight] = useState(25)
  const brain = brainPressure(map, height)
  const low = brain < 50
  const sx = 330
  const cuffY = 170
  const brainY = cuffY - height * 3
  return (
    <Figure title="Beach-Chair-Lagerung: Blutdruck am Gehirn" interactive {...props}>
      <svg viewBox="0 0 720 240" className="chart" role="img" aria-label={`MAP am Gehirn etwa ${Math.round(brain)} mmHg`}>
        <line x1={60} x2={260} y1={200} y2={200} stroke="var(--fig-line)" strokeWidth={3} />
        <line x1={150} x2={120} y1={200} y2={60} stroke="var(--fig-line)" strokeWidth={3} />
        <circle cx={118} cy={brainY - 10 < 30 ? 30 : brainY - 10} r={20} fill="var(--surface)" stroke="var(--fig-line)" strokeWidth={2} />
        <line x1={140} x2={200} y1={cuffY} y2={cuffY} stroke="var(--fig-art)" strokeWidth={8} strokeLinecap="round" />
        <text x={206} y={cuffY + 4} className="fig-note" style={{ fontSize: 10.5 }}>
          Manschette
        </text>
        <line x1={sx - 40} x2={sx - 40} y1={cuffY} y2={brainY} stroke="var(--bad)" strokeWidth={1.5} strokeDasharray="4 3" />
        <line x1={sx - 48} x2={sx - 32} y1={cuffY} y2={cuffY} stroke="var(--bad)" />
        <line x1={sx - 48} x2={sx - 32} y1={brainY} y2={brainY} stroke="var(--bad)" />
        <text x={sx - 30} y={(cuffY + brainY) / 2 + 4} className="fig-note" style={{ fill: 'var(--bad)' }}>
          {height} cm
        </text>
        <g transform="translate(420,40)">
          <text x={0} y={0} className="fig-note">
            MAP am Messort
          </text>
          <text x={0} y={24} className="fig-value" style={{ fontSize: 17 }}>
            {map} mmHg
          </text>
          <text x={0} y={58} className="fig-note">
            MAP auf Höhe des Gehirns
          </text>
          <text x={0} y={82} className="fig-value" style={{ fontSize: 17, fill: low ? 'var(--bad)' : 'var(--brand)' }}>
            {de(brain, 0)} mmHg
          </text>
          <text x={0} y={112} className="fig-note">
            Differenz {height} cm × {de(MMHG_PER_CM, 2)} = {de(height * MMHG_PER_CM, 0)} mmHg
          </text>
          <text x={0} y={140} className="fig-label" style={{ fill: low ? 'var(--bad)' : 'var(--text)' }}>
            {low ? 'Gefahr zerebraler Minderperfusion' : 'Ausreichender Perfusionsdruck'}
          </text>
        </g>
      </svg>
      <div className="controls">
        <Slider
          label="MAP an der Oberarmmanschette"
          min={50}
          max={100}
          step={1}
          value={map}
          onChange={setMap}
          format={(v) => `${v} mmHg`}
        />
        <Slider
          label="Höhenunterschied Manschette – Gehirn"
          min={0}
          max={35}
          step={1}
          value={height}
          onChange={setHeight}
          format={(v) => `${v} cm`}
        />
        <p className="muted small">
          In sitzender Position wird der Druckwandler auf Höhe des äußeren Gehörgangs genullt oder der gemessene Wert entsprechend
          korrigiert. Kontrollierte Hypotension zur Blutungsreduktion ist in dieser Lagerung besonders riskant; zerebrale Oxymetrie kann
          helfen.
        </p>
      </div>
    </Figure>
  )
}
