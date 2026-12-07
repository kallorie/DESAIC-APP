import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { de } from '../physio/lib/scale'
import { hydrostaticError } from './models/monitoring'

/**
 * Hydrostatischer Fehler der invasiven Druckmessung: Liegt der Druckwandler
 * über dem Referenzpunkt (Herzhöhe, phlebostatische Achse), zeigt der Monitor
 * zu niedrig an, liegt er darunter, zu hoch — 10 cm entsprechen etwa 7,4 mmHg.
 */

const W = 720
const H = 270
const REF_Y = 150
const PX_PER_CM = 3
const TRUE_MAP = 80
const TRUE_CVP = 8

export default function HydrostaticOffset(props: FigureProps) {
  const [height, setHeight] = useState(0)
  const err = height === 0 ? 0 : hydrostaticError(height)
  const yT = REF_Y - height * PX_PER_CM
  const errColor = Math.abs(err) < 1 ? 'var(--brand)' : 'var(--bad)'

  return (
    <Figure title="Höhe des Druckwandlers" interactive {...props}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="chart"
        role="img"
        aria-label={`Wandler ${de(height, 0)} cm relativ zum Herzen: Fehler ${de(err, 1)} mmHg`}
      >
        {/* Patient schematisch */}
        <rect x={40} y={REF_Y - 18} width={220} height={36} rx={18} fill="var(--fig-fill)" stroke="var(--fig-line)" strokeWidth={1} />
        <circle cx={120} cy={REF_Y} r={11} fill="var(--fig-art)" opacity={0.8} />
        <text x={120} y={REF_Y + 34} textAnchor="middle" className="fig-note" style={{ fontSize: 10 }}>
          Herzhöhe
        </text>
        <line x1={40} y1={REF_Y} x2={420} y2={REF_Y} stroke="var(--fig-line)" strokeWidth={0.8} strokeDasharray="5 4" />
        <text x={424} y={REF_Y + 4} className="fig-note" style={{ fontSize: 10 }}>
          Referenzpunkt
        </text>

        {/* Wandler */}
        <line x1={330} y1={REF_Y - 100} x2={330} y2={REF_Y + 100} stroke="var(--fig-line)" strokeWidth={0.6} />
        <path d={`M120 ${REF_Y} C 200 ${REF_Y}, 260 ${yT}, 318 ${yT}`} fill="none" stroke="var(--fig-art)" strokeWidth={1.4} />
        <rect x={318} y={yT - 9} width={24} height={18} rx={3} fill="var(--surface)" stroke="var(--brand)" strokeWidth={1.6} />
        {height !== 0 && (
          <text x={352} y={(yT + REF_Y) / 2 + 4} className="fig-note" style={{ fontSize: 10 }}>
            {height > 0 ? '+' : ''}
            {de(height, 0)} cm
          </text>
        )}

        <g transform="translate(520 60)">
          <text x={0} y={0} className="fig-note">
            Messfehler
          </text>
          <text x={0} y={28} className="fig-value" style={{ fontSize: 22, fill: errColor }}>
            {err > 0 ? '+' : ''}
            {de(err, 1)} mmHg
          </text>
          <text x={0} y={66} className="fig-note">
            angezeigter MAP
          </text>
          <text x={0} y={88} className="fig-value" style={{ fontSize: 15, fill: 'var(--text)' }}>
            {de(TRUE_MAP + err, 0)} mmHg (wahr {TRUE_MAP})
          </text>
          <text x={0} y={120} className="fig-note">
            angezeigter ZVD
          </text>
          <text x={0} y={142} className="fig-value" style={{ fontSize: 15, fill: errColor }}>
            {de(TRUE_CVP + err, 0)} mmHg (wahr {TRUE_CVP})
          </text>
        </g>
      </svg>

      <div className="controls">
        <Slider
          label="Höhe des Wandlers über dem Herzen"
          value={height}
          min={-30}
          max={30}
          step={1}
          unit="cm"
          format={(x) => de(x, 0)}
          onChange={setHeight}
        />
        <p className="muted small">
          Der Fehler ist für alle Drücke derselbe absolute Betrag. Für den arteriellen Mitteldruck ist er relativ klein, für den
          zentralvenösen Druck dagegen von derselben Größenordnung wie der Messwert.
        </p>
      </div>
    </Figure>
  )
}
