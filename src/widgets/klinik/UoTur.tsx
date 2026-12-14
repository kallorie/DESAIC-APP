import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { de } from '../physio/lib/scale'
import { turSodium } from './models/urologieortho'

/**
 * TUR-Syndrom: Verdünnungshyponatriämie durch Einschwemmung natriumfreier
 * Spüllösung in Abhängigkeit von Volumen und Körpergewicht.
 */

const W = 720
const x = (na: number) => 20 + ((Math.min(Math.max(na, 110), 145) - 110) / 35) * (W - 40)
const BANDS = [
  { from: 110, to: 120, label: 'schwer', op: 0.35 },
  { from: 120, to: 125, label: 'mittel', op: 0.25 },
  { from: 125, to: 130, label: 'leicht', op: 0.15 },
  { from: 130, to: 145, label: 'unauffällig', op: 0.06 },
]
const SYMPT: Record<string, string> = {
  keine: 'Keine Symptome zu erwarten',
  leicht: 'Unruhe, Übelkeit, Kopfschmerz, Sehstörungen (Glycin)',
  mittel: 'Verwirrtheit, Bradykardie, Hypertonie, Lungenödem',
  schwer: 'Krampfanfälle, Koma, Hirnödem, Kreislaufversagen',
}

export default function UoTur(props: FigureProps) {
  const [weight, setWeight] = useState(75)
  const [vol, setVol] = useState(2)
  const [bipolar, setBipolar] = useState(false)
  const r = turSodium(140, weight, bipolar ? 0 : vol)
  const color = r.severity === 'keine' ? 'var(--brand)' : r.severity === 'leicht' ? 'var(--fig-cond)' : 'var(--bad)'
  return (
    <Figure title="TUR-Syndrom: Einschwemmung von Spüllösung" interactive {...props}>
      <div className="chips row">
        <button type="button" className={`chip ${!bipolar ? 'on' : ''}`} onClick={() => setBipolar(false)}>
          monopolar, Glycin/Sorbit-Mannit
        </button>
        <button type="button" className={`chip ${bipolar ? 'on' : ''}`} onClick={() => setBipolar(true)}>
          bipolar, NaCl 0,9 %
        </button>
      </div>
      <svg viewBox={`0 0 ${W} 180`} className="chart" role="img" aria-label={`Natrium ${de(r.na, 0)} mmol/l`}>
        {BANDS.map((b) => (
          <g key={b.label}>
            <rect x={x(b.from)} y={26} width={x(b.to) - x(b.from) - 2} height={28} rx={4} fill="var(--bad)" opacity={b.op} />
            <text x={x(b.from) + 8} y={45} className="fig-note" style={{ fontSize: 10.5 }}>
              {b.label}
            </text>
          </g>
        ))}
        <path d={`M ${x(r.na)} 24 l -7 -11 h 14 z`} fill="var(--text)" />
        {[110, 120, 125, 130, 140, 145].map((t) => (
          <text key={t} x={x(t)} y={72} textAnchor="middle" className="fig-note" style={{ fontSize: 10.5 }}>
            {t}
          </text>
        ))}
        <text x={W - 20} y={88} textAnchor="end" className="fig-note" style={{ fontSize: 10.5 }}>
          Serumnatrium, mmol/l
        </text>
        <text x={20} y={120} className="fig-value" style={{ fontSize: 17, fill: color }}>
          Na⁺ etwa {de(r.na, 0)} mmol/l
        </text>
        <text x={20} y={148} className="fig-label">
          {bipolar ? 'Isotone Spüllösung: keine Hyponatriämie, aber Volumenüberladung möglich' : SYMPT[r.severity]}
        </text>
        <text x={20} y={170} className="fig-note">
          Ausgang 140 mmol/l; Verdünnung im Gesamtkörperwasser (60 % des Körpergewichts)
        </text>
      </svg>
      <div className="controls">
        <Slider label="Eingeschwemmtes Volumen" min={0} max={6} step={0.25} value={vol} onChange={setVol} format={(v) => `${de(v, 2)} l`} />
        <Slider label="Körpergewicht" min={50} max={120} step={1} value={weight} onChange={setWeight} format={(v) => `${v} kg`} />
        <p className="muted small">
          Die Einschwemmung steigt mit Resektionsdauer, Höhe des Spülbeutels und eröffneten Venensinus. Ein Teil verteilt sich rasch weiter;
          die Rechnung zeigt den Verdünnungseffekt. Therapie: Eingriff beenden, Schleifendiuretikum bei Überwässerung, bei schweren
          Symptomen hypertone Kochsalzlösung mit langsamem Ausgleich.
        </p>
      </div>
    </Figure>
  )
}
