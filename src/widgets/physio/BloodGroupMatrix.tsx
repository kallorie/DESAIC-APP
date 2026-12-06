import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { de } from './lib/scale'
import { BLOOD_GROUPS, plasmaCompatible, redCellsCompatible } from './models/haemostase'

/**
 * Erythrozyten und Plasma sind gegenläufig verträglich: 0 ist
 * Universalspender für Erythrozyten, AB für Plasma. Die Matrix zeigt beides.
 */

const W = 700
const CELL = 54
const P = { l: 182, t: 112 }
const H = P.t + BLOOD_GROUPS.length * CELL + 128

export default function BloodGroupMatrix(props: FigureProps) {
  const [mode, setMode] = useState<'ery' | 'plasma'>('ery')
  const compatible = mode === 'ery' ? redCellsCompatible : plasmaCompatible

  return (
    <Figure title="AB0-System und Verträglichkeit" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Verträglichkeitsmatrix für ${mode === 'ery' ? 'Erythrozytenkonzentrate' : 'Plasma'}`}>
        <text x={16} y={26} className="fig-label">
          {mode === 'ery' ? 'Erythrozytenkonzentrat: welcher Spender für welchen Empfänger' : 'Plasma: welcher Spender für welchen Empfänger'}
        </text>
        <text x={16} y={46} className="fig-note">
          Grün bedeutet verträglich, rot bedeutet Hämolyse durch die Isoagglutinine des Empfängers.
        </text>

        <text x={P.l + (BLOOD_GROUPS.length * CELL) / 2} y={P.t - 44} textAnchor="middle" className="fig-label">
          Empfänger
        </text>
        {BLOOD_GROUPS.map((g, j) => (
          <g key={`h${g.id}`}>
            <text x={P.l + j * CELL + CELL / 2} y={P.t - 22} textAnchor="middle" className="fig-label">
              {g.label}
            </text>
            <text x={P.l + j * CELL + CELL / 2} y={P.t - 8} textAnchor="middle" className="fig-note">
              {de(g.frequency, 0)} %
            </text>
          </g>
        ))}
        <text className="fig-label" transform={`translate(26 ${P.t + (BLOOD_GROUPS.length * CELL) / 2}) rotate(-90)`} textAnchor="middle">
          Spender
        </text>

        {BLOOD_GROUPS.map((donor, i) => (
          <g key={donor.id}>
            <text x={P.l - 14} y={P.t + i * CELL + CELL / 2 + 5} textAnchor="end" className="fig-label">
              {donor.label}
            </text>
            <text x={P.l - 14} y={P.t + i * CELL + CELL / 2 + 19} textAnchor="end" className="fig-note">
              {donor.antibodies.length ? donor.antibodies.join(', ') : 'keine Isoagglutinine'}
            </text>
            {BLOOD_GROUPS.map((rec, j) => {
              const ok = compatible(donor.id, rec.id)
              return (
                <g key={rec.id}>
                  <rect
                    x={P.l + j * CELL}
                    y={P.t + i * CELL}
                    width={CELL - 4}
                    height={CELL - 4}
                    rx={4}
                    fill={ok ? 'var(--fig-ven)' : 'var(--bad)'}
                    opacity={ok ? 0.28 : 0.22}
                    stroke={ok ? 'var(--fig-ven)' : 'var(--bad)'}
                    strokeWidth={1}
                  />
                  <text
                    x={P.l + j * CELL + (CELL - 4) / 2}
                    y={P.t + i * CELL + (CELL - 4) / 2 + 6}
                    textAnchor="middle"
                    className="fig-value"
                    style={{ fill: ok ? 'var(--fig-ven)' : 'var(--bad)' }}
                  >
                    {ok ? '✓' : '✗'}
                  </text>
                </g>
              )
            })}
          </g>
        ))}

        <text x={16} y={H - 76} className="fig-note">
          Antigene auf dem Erythrozyten: A trägt A, B trägt B, AB trägt beide, 0 trägt keines.
        </text>
        <text x={16} y={H - 58} className="fig-note">
          Isoagglutinine im Plasma sind spiegelbildlich: 0 hat anti-A und anti-B, AB hat keine.
        </text>
        <text x={16} y={H - 36} className="fig-value">
          {mode === 'ery' ? '0 negativ ist das Notfallpräparat für Erythrozyten.' : 'AB ist der Universalspender für Plasma; in der Praxis wird AB oder gruppengleich gegeben.'}
        </text>
        <text x={16} y={H - 14} className="fig-note">
          Rhesus-D: etwa 85 % sind positiv. Rhesus-negative Mädchen und Frauen im gebärfähigen Alter erhalten
          Rhesus-negative Präparate, um eine Immunisierung gegen D zu vermeiden.
        </text>
      </svg>

      <div className="controls">
        <div className="segmented">
          <button type="button" className={mode === 'ery' ? 'is-active' : ''} onClick={() => setMode('ery')}>
            Erythrozytenkonzentrat
          </button>
          <button type="button" className={mode === 'plasma' ? 'is-active' : ''} onClick={() => setMode('plasma')}>
            Plasma
          </button>
        </div>
        <p className="fig-note">
          Die Richtung kehrt sich um, weil beim Erythrozytenkonzentrat die Antigene des Spenders auf die Antikörper des
          Empfängers treffen, beim Plasma aber die Antikörper des Spenders auf die Antigene des Empfängers. Das
          Thrombozytenkonzentrat enthält beides in kleiner Menge und wird möglichst gruppengleich gegeben.
        </p>
      </div>
    </Figure>
  )
}
