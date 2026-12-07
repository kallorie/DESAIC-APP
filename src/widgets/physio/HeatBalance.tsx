import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { de } from './lib/scale'
import { CORE_NORMAL, shellTemperature } from './models/thermoreg'

/**
 * Der Körper hält einen konstanten Kern (etwa 37 °C) und eine variable Schale.
 * In kühler Umgebung fällt die Schalentemperatur mehrere Grad ab, während der
 * Kern durch Gegenregulation gehalten wird. Der Schieber verschiebt die
 * Umgebungstemperatur und zeigt, wie die Schale schrumpft und abkühlt.
 */

const CX = 200
const CY = 150

/** Farbe von kühl (blau) über neutral zu warm (rot) für eine Temperatur. */
function tempColor(t: number): string {
  if (t >= 36) return 'var(--fig-art)'
  if (t >= 34) return 'var(--warn)'
  if (t >= 31) return 'var(--brand)'
  return 'var(--fig-ven)'
}

export default function HeatBalance(props: FigureProps) {
  const [ambient, setAmbient] = useState(22)
  const shell = shellTemperature(ambient)
  // Schalendicke wächst, je kühler die Umgebung (dickere isolierende Schale)
  const shellThickness = Math.max(6, Math.min(44, (CORE_NORMAL - ambient) * 2.2))

  return (
    <Figure title="Kern-Schale-Modell der Körpertemperatur" interactive {...props}>
      <svg viewBox="0 0 700 300" className="chart" role="img" aria-label={`Kerntemperatur 37 Grad, Schale ${de(shell, 1)} Grad bei ${de(ambient, 0)} Grad Umgebung`}>
        {/* Schale */}
        <ellipse cx={CX} cy={CY} rx={110} ry={120} fill={tempColor(shell)} opacity={0.18} stroke={tempColor(shell)} strokeWidth={1} />
        {/* Kern */}
        <ellipse cx={CX} cy={CY} rx={110 - shellThickness} ry={120 - shellThickness} fill="var(--fig-art)" opacity={0.3} stroke="var(--fig-art)" strokeWidth={1.4} />
        <text x={CX} y={CY - 6} textAnchor="middle" className="fig-value" style={{ fill: 'var(--fig-art)', fontSize: 15 }}>
          Kern
        </text>
        <text x={CX} y={CY + 14} textAnchor="middle" className="fig-value" style={{ fill: 'var(--fig-art)', fontSize: 15 }}>
          {de(CORE_NORMAL, 0)} °C
        </text>
        <text x={CX} y={CY - 96} textAnchor="middle" className="fig-note">
          Schale {de(shell, 1)} °C
        </text>

        <g transform="translate(400 70)">
          <text x={0} y={0} className="fig-label">
            Umgebung {de(ambient, 0)} °C
          </text>
          <text x={0} y={30} className="fig-note">
            Der Kern wird konstant gehalten;
          </text>
          <text x={0} y={46} className="fig-note">
            die Schale puffert nach außen.
          </text>
          <text x={0} y={76} className="fig-value" style={{ fill: tempColor(shell) }}>
            Kern − Schale: {de(CORE_NORMAL - shell, 1)} °C
          </text>
          <text x={0} y={108} className="fig-note">
            In warmer Umgebung gleicht sich
          </text>
          <text x={0} y={124} className="fig-note">
            die Schale dem Kern an.
          </text>
          <text x={0} y={154} className="fig-note">
            Das in der Schale gespeicherte
          </text>
          <text x={0} y={170} className="fig-note">
            kühle Blut erklärt die
          </text>
          <text x={0} y={186} className="fig-note">
            Umverteilung bei Narkosebeginn.
          </text>
        </g>
      </svg>

      <div className="controls">
        <Slider label="Umgebungstemperatur" value={ambient} min={15} max={37} step={1} unit="°C" format={(v) => de(v, 0)} onChange={setAmbient} />
        <p className="fig-note">
          Etwa zwei Drittel der Körpermasse bilden den Kern, ein Drittel die Schale. Je kühler die Umgebung, desto dicker
          und kälter die Schale. Dieses kühle periphere Reservoir ist die Grundlage der Umverteilungshypothermie zu
          Narkosebeginn.
        </p>
      </div>
    </Figure>
  )
}
