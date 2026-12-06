import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { bloodVolumePerKg, cuffedTubeId, estimateWeight, maintenance421, oralTubeDepth, uncuffedTubeId } from './models/pd'

/**
 * Kinderrechner: Aus dem Alter werden Gewicht, Tubusgröße und -tiefe,
 * Blutvolumen, Erhaltungsbedarf und gewichtsbezogene Notfalldosen
 * abgeleitet. Das tatsächliche Gewicht ersetzt die Schätzung, sobald bekannt.
 */

const de = (v: number, d = 0) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

function ageLabel(months: number) {
  if (months < 12) return `${months} Monate`
  const y = Math.floor(months / 12)
  return `${y} ${y === 1 ? 'Jahr' : 'Jahre'}`
}

export default function PdCalculator(props: FigureProps) {
  const [months, setMonths] = useState(48)
  const [override, setOverride] = useState<number | null>(null)
  const age = months / 12
  const est = estimateWeight(age)
  const kg = override ?? est
  const cuffed = cuffedTubeId(age)
  const uncuffed = uncuffedTubeId(age)
  const depth = oralTubeDepth(age, kg)
  const ebv = bloodVolumePerKg(age) * kg

  // Tubusquerschnitt im Vergleich zum Erwachsenentubus 7,5 mm
  const W = 700
  const H = 150
  const s = 9
  return (
    <Figure title="Kinderrechner nach Alter und Gewicht" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Tubusquerschnitt ${de(cuffed, 1)} mm im Vergleich zu 7,5 mm`}>
        <circle cx={120} cy={75} r={(7.5 / 2) * s} fill="var(--fig-fill)" stroke="var(--fig-line)" strokeDasharray="4 3" />
        <circle cx={120} cy={75} r={(cuffed / 2) * s} fill="var(--fig-art)" opacity={0.75} />
        <text x={120} y={145} textAnchor="middle" className="fig-note">
          Querschnitt ID {de(cuffed, 1)} mm (geblockt) gegen 7,5 mm
        </text>
        <text x={240} y={40} className="fig-label">
          Widerstand nach Hagen-Poiseuille ∝ 1/r⁴
        </text>
        <text x={240} y={62} className="fig-note">
          1 mm Schleimhautödem verengt einen 4-mm-Atemweg im Querschnitt auf {de(((4 - 2) / 4) ** 2 * 100)} %,
        </text>
        <text x={240} y={78} className="fig-note">
          der Widerstand steigt auf das {de((4 / 2) ** 4)}-Fache (laminare Strömung).
        </text>
        <text x={240} y={104} className="fig-note">
          Beim Erwachsenen (8 mm) bleiben {de(((8 - 2) / 8) ** 2 * 100)} % Querschnitt, Faktor {de((8 / 6) ** 4, 1)}.
        </text>
      </svg>
      <div className="controls">
        <Slider label="Alter" value={months} min={0} max={168} step={months < 12 ? 1 : 6} format={() => ageLabel(months)} onChange={(v) => { setMonths(v); setOverride(null) }} />
        <Slider label="Gewicht" value={kg} min={2} max={60} step={1} unit="kg" onChange={(v) => setOverride(v)} />
        <p className="muted small">
          Geschätztes Gewicht (APLS): {de(est)} kg{override !== null ? ' · manuell überschrieben' : ''}
        </p>
      </div>
      <div className="readout">
        <div>
          <span className="muted small">Tubus ID geblockt / ungeblockt</span>
          <strong>
            {de(cuffed, 1)} / {de(uncuffed, 1)} mm
          </strong>
          <span className="muted small">oral ca. {depth} cm ab Zahnreihe</span>
        </div>
        <div>
          <span className="muted small">Blutvolumen</span>
          <strong>{de(ebv)} ml</strong>
          <span className="muted small">{bloodVolumePerKg(age)} ml/kg</span>
        </div>
        <div>
          <span className="muted small">Erhaltung 4-2-1</span>
          <strong>{de(maintenance421(kg))} ml/h</strong>
          <span className="muted small">intraoperativ initial 10 ml/kg/h = {de(10 * kg)} ml/h</span>
        </div>
        <div>
          <span className="muted small">Reanimation</span>
          <strong>Adrenalin {de(10 * kg)} µg</strong>
          <span className="muted small">10 µg/kg · Defibrillation {de(4 * kg)} J (4 J/kg)</span>
        </div>
        <div>
          <span className="muted small">Atropin · Volumenbolus</span>
          <strong>{de(20 * kg)} µg · {de(10 * kg)} ml</strong>
          <span className="muted small">20 µg/kg · 10 ml/kg balancierte Lösung</span>
        </div>
      </div>
      <p className="muted small">Faustregeln als Lernhilfe; Tubus jeweils eine halbe Nummer größer und kleiner bereithalten.</p>
    </Figure>
  )
}
