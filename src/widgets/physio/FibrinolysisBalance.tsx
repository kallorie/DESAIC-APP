import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { de } from './lib/scale'
import { FIBRINOLYSIS, TXA_REGIMEN, lysisRemaining } from './models/haemostase'

/**
 * Fibrinbildung und Fibrinauflösung stehen im Gleichgewicht. Tranexamsäure
 * verschiebt es, indem sie die Lysinbindungsstellen des Plasminogens besetzt.
 */

const W = 700
const H = 380
const CENTER = 350
const BEAM_Y = 140
const ROLE_COLOR: Record<string, string> = {
  aktivator: 'var(--fig-art)',
  inhibitor: 'var(--fig-ven)',
  substrat: 'var(--fig-line)',
  produkt: 'var(--violet)',
}

export default function FibrinolysisBalance(props: FigureProps) {
  const [txa, setTxa] = useState(0)
  const rest = lysisRemaining(Math.max(txa, 0.01))
  const lysis = txa === 0 ? 1 : rest
  // Neigung des Balkens: volle Lyse neigt nach links, vollständige Hemmung nach rechts.
  const tilt = (0.5 - lysis) * 20

  const aktivatoren = FIBRINOLYSIS.filter((s) => s.role === 'aktivator')
  const inhibitoren = FIBRINOLYSIS.filter((s) => s.role === 'inhibitor')

  return (
    <Figure title="Fibrinolyse und ihre Hemmung" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Gleichgewicht der Fibrinolyse bei ${de(txa, 1)} Milligramm Tranexamsäure je Liter`}>
        <text x={16} y={26} className="fig-label">
          Gleichgewicht zwischen Auflösung und Erhalt des Gerinnsels
        </text>

        {/* Waage */}
        <line x1={CENTER} x2={CENTER} y1={BEAM_Y} y2={BEAM_Y + 72} stroke="var(--fig-line)" strokeWidth={2} />
        <path d={`M${CENTER - 26},${BEAM_Y + 72}L${CENTER + 26},${BEAM_Y + 72}L${CENTER},${BEAM_Y + 44}z`} fill="var(--fig-line)" opacity={0.25} />
        <g transform={`rotate(${tilt} ${CENTER} ${BEAM_Y})`}>
          <line x1={CENTER - 230} x2={CENTER + 230} y1={BEAM_Y} y2={BEAM_Y} stroke="var(--fig-line)" strokeWidth={3} />
          <circle cx={CENTER - 230} cy={BEAM_Y} r={5} fill="var(--fig-art)" />
          <circle cx={CENTER + 230} cy={BEAM_Y} r={5} fill="var(--fig-ven)" />
          <text x={CENTER - 230} y={BEAM_Y - 16} textAnchor="middle" className="fig-label" style={{ fill: 'var(--fig-art)' }}>
            Auflösung
          </text>
          <text x={CENTER + 230} y={BEAM_Y - 16} textAnchor="middle" className="fig-label" style={{ fill: 'var(--fig-ven)' }}>
            Erhalt
          </text>
        </g>

        {/* Listen */}
        {aktivatoren.map((s, i) => (
          <g key={s.id}>
            <circle cx={30} cy={BEAM_Y + 92 + i * 36} r={4} style={{ fill: ROLE_COLOR[s.role] }} />
            <text x={42} y={BEAM_Y + 96 + i * 36} className="fig-label">
              {s.label}
            </text>
            <text x={42} y={BEAM_Y + 110 + i * 36} className="fig-note">
              {s.detail}
            </text>
          </g>
        ))}
        {inhibitoren.map((s, i) => (
          <g key={s.id}>
            <circle cx={366} cy={BEAM_Y + 92 + i * 36} r={4} style={{ fill: ROLE_COLOR[s.role] }} />
            <text x={378} y={BEAM_Y + 96 + i * 36} className="fig-label">
              {s.label}
            </text>
            <text x={378} y={BEAM_Y + 110 + i * 36} className="fig-note">
              {s.detail}
            </text>
          </g>
        ))}

        {/* Lysebalken */}
        <rect x={16} y={54} width={W - 32} height={18} rx={3} fill="var(--fig-fill)" stroke="var(--fig-line)" strokeWidth={0.6} />
        <rect x={16} y={54} width={(W - 32) * lysis} height={18} rx={3} fill="var(--fig-art)" opacity={0.6} />
        <text x={24} y={67} className="fig-value" style={{ fill: lysis > 0.3 ? 'var(--surface)' : 'var(--fig-art)' }}>
          {de(lysis * 100, 0)} % der Fibrinolyse aktiv
        </text>
      </svg>

      <div className="controls">
        <Slider
          label="Tranexamsäure im Plasma"
          value={txa}
          min={0}
          max={20}
          step={0.5}
          unit="mg/l"
          format={(v) => de(v, 1)}
          onChange={setTxa}
        />
        <div className="readout">
          <div>
            <span className="fig-value">{de(lysis * 100, 0)} %</span>
            <span>verbleibende Fibrinolyse</span>
          </div>
          <div>
            <span className="fig-value">{TXA_REGIMEN.bolus}</span>
            <span>übliche Erstgabe, {TXA_REGIMEN.gewicht}</span>
          </div>
          <div>
            <span className="fig-value">{TXA_REGIMEN.fenster}</span>
            <span>Zeitfenster nach dem Trauma</span>
          </div>
        </div>
        <p className="fig-note">
          Ab etwa zehn Milligramm je Liter ist die Hemmung nahezu vollständig; höhere Spiegel bringen keinen weiteren
          Nutzen, erhöhen aber das Risiko von Krampfanfällen, da Tranexamsäure den GABA-A-Rezeptor antagonisiert. Die Kurve ist ein Modell der
          Sättigung der Lysinbindungsstellen und keine gemessene Dosis-Wirkungs-Beziehung.
        </p>
      </div>
    </Figure>
  )
}
