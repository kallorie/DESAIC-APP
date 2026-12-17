import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { doakPause, type BleedRisk, type DoakId } from './models/gerinnung'

/** Präoperative Pause der direkten oralen Antikoagulanzien nach Nierenfunktion und Blutungsrisiko. */

const DRUGS: { id: DoakId; label: string }[] = [
  { id: 'dabigatran', label: 'Dabigatran' },
  { id: 'xa', label: 'Apixaban, Rivaroxaban, Edoxaban' },
]
const RISKS: { id: BleedRisk; label: string }[] = [
  { id: 'niedrig', label: 'niedriges Blutungsrisiko' },
  { id: 'hoch', label: 'hohes Blutungsrisiko' },
  { id: 'neuraxial', label: 'rückenmarknahe Punktion' },
]

export default function DoakPause(props: FigureProps) {
  const [drug, setDrug] = useState<DoakId>('dabigatran')
  const [risk, setRisk] = useState<BleedRisk>('hoch')
  const [crcl, setCrcl] = useState(60)
  const h = doakPause(drug, crcl, risk)
  const maxH = 120
  const w = h === null ? 0 : (h / maxH) * 560
  return (
    <Figure title="DOAK: letzte Einnahme vor dem Eingriff" interactive {...props}>
      <div className="chips row">
        {DRUGS.map((d) => (
          <button key={d.id} type="button" className={`chip ${d.id === drug ? 'on' : ''}`} onClick={() => setDrug(d.id)}>
            {d.label}
          </button>
        ))}
      </div>
      <div className="chips row">
        {RISKS.map((r) => (
          <button key={r.id} type="button" className={`chip ${r.id === risk ? 'on' : ''}`} onClick={() => setRisk(r.id)}>
            {r.label}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 720 110" className="chart" role="img" aria-label={h === null ? 'nicht indiziert' : `letzte Einnahme ${h} h vorher`}>
        <rect x={80} y={20} width={560} height={26} rx={4} fill="var(--fig-line)" opacity={0.25} />
        <rect x={640 - w} y={20} width={w} height={26} rx={4} fill={risk === 'niedrig' ? 'var(--fig-ven)' : 'var(--fig-art)'} />
        {[120, 96, 72, 48, 24, 0].map((t) => (
          <text key={t} x={640 - (t / maxH) * 560} y={64} textAnchor="middle" className="fig-note">
            {t === 0 ? 'OP' : `−${t} h`}
          </text>
        ))}
        <text x={80} y={96} className="fig-value" style={{ fontSize: 16 }}>
          {h === null
            ? 'Bei dieser Nierenfunktion nicht zugelassen: Umstellung, Spiegelmessung'
            : `Letzte Einnahme mindestens ${h} h vorher (${(h / 24).toLocaleString('de-DE', { maximumFractionDigits: 1 })} Tage)`}
        </text>
      </svg>
      <div className="controls">
        <Slider label="Kreatinin-Clearance (Cockcroft-Gault)" min={10} max={120} step={5} value={crcl} onChange={setCrcl} format={(v) => `${v} ml/min`} />
        <p className="muted small">
          Werte nach EHRA 2021 für Eingriffe und nach ESAIC/ESRA 2022 für rückenmarknahe Verfahren bei therapeutischer Dosis. Kein Bridging mit
          Heparin; der Wiederbeginn erfolgt nach 24 h bei niedrigem und nach 48–72 h bei hohem Blutungsrisiko. Im Notfall entscheidet der
          Spiegel (Anti-Xa-Aktivität, verdünnte Thrombinzeit) über das Vorgehen.
        </p>
      </div>
    </Figure>
  )
}
