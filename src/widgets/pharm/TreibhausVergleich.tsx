import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { AGENTS, co2AequivalentProMacStunde } from './models/inhalation'

/**
 * Klimawirkung einer Stunde mit 1 MAC, je Substanz und Frischgasfluss, als
 * CO₂-Äquivalent und als Fahrstrecke eines Mittelklassewagens.
 */

const W = 620
const H = 320
const PAD = { l: 92, r: 130, t: 40, b: 70 }
/** Mittlerer CO₂-Ausstoß eines Pkw in kg je Kilometer, Richtwert. */
const PKW_KG_PRO_KM = 0.12

const KEYS = ['des', 'iso', 'sevo', 'n2o']
const de = (v: number, d = 1) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

export default function TreibhausVergleich(props: FigureProps) {
  const [fluss, setFluss] = useState(1)
  const gase = KEYS.map((k) => AGENTS.find((a) => a.key === k)!)
  const werte = gase.map((a) => ({ a, kg: co2AequivalentProMacStunde(a, fluss) }))
  const max = Math.max(...werte.map((w) => w.kg), 1)
  const plotW = W - PAD.l - PAD.r
  const rowH = (H - PAD.t - PAD.b) / gase.length

  return (
    <Figure title="Klimawirkung je MAC-Stunde" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="CO2-Äquivalent einer Stunde Anästhesie mit einer MAC je Substanz">
        <text x={PAD.l} y={PAD.t - 18} className="fig-label">
          CO₂-Äquivalent [kg je MAC-Stunde]
        </text>
        {werte.map((w, i) => {
          const y = PAD.t + i * rowH + rowH / 2
          const len = (w.kg / max) * plotW
          return (
            <g key={w.a.key}>
              <text x={PAD.l - 10} y={y + 4} textAnchor="end" className="fig-label">
                {w.a.name}
              </text>
              <text x={PAD.l - 10} y={y + 19} textAnchor="end" className="fig-note">
                GWP₁₀₀ {w.a.gwp100.toLocaleString('de-DE')}
              </text>
              <rect x={PAD.l} y={y - 12} width={Math.max(2, len)} height={24} rx={3} fill="var(--fig-art)" opacity={0.8} />
              <text x={PAD.l + Math.max(2, len) + 8} y={y + 1} className="fig-value">
                {de(w.kg, w.kg < 10 ? 1 : 0)} kg
              </text>
              <text x={PAD.l + Math.max(2, len) + 8} y={y + 16} className="fig-note">
                ≈ {de(w.kg / PKW_KG_PRO_KM, 0)} km Pkw
              </text>
            </g>
          )
        })}
        <text x={PAD.l} y={H - 44} className="fig-note">
          Rechnung: Verbrauch aus Fluss und MAC, Dampfvolumen je ml Flüssigkeit, Masse mal Treibhauspotenzial. Lachgas mit 60 Vol.-% gerechnet.
        </text>
        <text x={PAD.l} y={H - 28} className="fig-note">
          Nicht enthalten: Strombedarf, Herstellung, Fortleitung. Richtwerte, keine Bilanzierung.
        </text>
      </svg>

      <div className="controls">
        <Slider label="Frischgasfluss" value={fluss} min={0.3} max={6} step={0.1} unit="l/min" format={(v) => de(v, 1)} onChange={setFluss} />
        <p className="muted small">
          Die Klimawirkung ist dem Frischgasfluss direkt proportional: Halbierung des Flusses halbiert den Verbrauch. Zwischen Desfluran und Sevofluran liegt
          bei gleicher MAC-Dosis ungefähr der Faktor{' '}
          {de(co2AequivalentProMacStunde(AGENTS.find((a) => a.key === 'des')!, fluss) / co2AequivalentProMacStunde(AGENTS.find((a) => a.key === 'sevo')!, fluss), 0)}.
        </p>
      </div>
    </Figure>
  )
}
