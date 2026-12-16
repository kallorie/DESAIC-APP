import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { prednisoloneEquivalent, STEROIDS, stressDose, type SurgeryLoad } from './models/weitere'

/**
 * Glukokortikoide: Umrechnung der Dauertherapie in Prednisolonäquivalent,
 * Einschätzung einer Suppression der Nebennierenachse und perioperative
 * Substitution nach Eingriffsgröße. Die Balken zeigen die relative
 * glukokortikoide und mineralokortikoide Wirkung.
 */

export default function SteroidEquivalence(props: FigureProps) {
  const [drug, setDrug] = useState('pred')
  const [dose, setDose] = useState(10)
  const [weeks, setWeeks] = useState(12)
  const [load, setLoad] = useState<SurgeryLoad>('mittel')
  const s = STEROIDS.find((x) => x.id === drug) ?? STEROIDS[1]
  const pe = prednisoloneEquivalent(drug, dose)
  const r = stressDose(pe, weeks, load)
  const maxGluco = 30
  return (
    <Figure title="Glukokortikoide: Äquivalenz und perioperative Substitution" interactive {...props}>
      <div className="chips row">
        {STEROIDS.map((x) => (
          <button key={x.id} type="button" className={`chip ${x.id === drug ? 'on' : ''}`} onClick={() => setDrug(x.id)}>
            {x.label}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 720 250" className="chart" role="img" aria-label={`${dose} mg ${s.label} entsprechen ${pe.toFixed(1)} mg Prednisolon`}>
        <text x={14} y={22} className="fig-label">
          Relative Wirkung, Hydrocortison = 1
        </text>
        {STEROIDS.map((x, i) => {
          const y = 36 + i * 30
          const gluco = 20 / x.eqMg
          const on = x.id === drug
          return (
            <g key={x.id} opacity={on ? 1 : 0.55}>
              <text x={150} y={y + 13} textAnchor="end" className="fig-label" style={{ fontSize: 12 }}>
                {x.label}
              </text>
              <rect x={160} y={y} width={(Math.min(gluco, maxGluco) / maxGluco) * 220} height={9} fill="var(--fig-art)" />
              <rect x={160} y={y + 11} width={(x.mineralo / maxGluco) * 220 + (x.mineralo > 0 ? 2 : 0)} height={6} fill="var(--fig-ven)" />
              <text x={390} y={y + 13} className="fig-note">
                {gluco.toLocaleString('de-DE', { maximumFractionDigits: 1 })} · {x.mineralo.toLocaleString('de-DE')} · {x.eqMg.toLocaleString('de-DE')} mg
              </text>
            </g>
          )
        })}
        <g transform="translate(160 200)">
          <rect x={0} y={-8} width={12} height={8} fill="var(--fig-art)" />
          <text x={16} y={0} className="fig-note">glukokortikoid</text>
          <rect x={110} y={-8} width={12} height={8} fill="var(--fig-ven)" />
          <text x={126} y={0} className="fig-note">mineralokortikoid</text>
          <text x={230} y={0} className="fig-note">Zahl rechts: äquivalente Dosis</text>
        </g>
        <text x={14} y={232} className="fig-value" style={{ fontSize: 15 }}>
          {dose.toLocaleString('de-DE')} mg {s.label} ≈ {pe.toLocaleString('de-DE', { maximumFractionDigits: 1 })} mg Prednisolon/d ·{' '}
          {r.suppressed ? 'Achsensuppression möglich' : 'keine relevante Suppression zu erwarten'}
        </text>
      </svg>
      <div className="controls">
        <Slider label="Tagesdosis" min={0} max={drug === 'dexa' ? 8 : drug === 'hc' ? 200 : 60} step={drug === 'dexa' ? 0.25 : 1} value={dose} onChange={setDose} format={(v) => `${v.toLocaleString('de-DE')} mg`} />
        <Slider label="Dauer der Einnahme" min={0} max={52} step={1} value={weeks} onChange={setWeeks} format={(v) => `${v} Wochen`} />
        <div className="chips row">
          {(['klein', 'mittel', 'groß'] as const).map((k) => (
            <button key={k} type="button" className={`chip ${k === load ? 'on' : ''}`} onClick={() => setLoad(k)}>
              {k === 'klein' ? 'kleiner Eingriff' : k === 'mittel' ? 'mittlerer Eingriff' : 'großer Eingriff'}
            </button>
          ))}
        </div>
        <p className="readout">{r.plan}</p>
        <p className="muted small">
          Die Dauermedikation wird am Operationsmorgen immer eingenommen. Eine Suppression der Hypothalamus-Hypophysen-Nebennieren-Achse ist
          ab etwa 5 mg Prednisolonäquivalent täglich über mehr als vier Wochen möglich, auch bis zu drei Monate nach Absetzen. Dexamethason und
          Triamcinolon haben keine mineralokortikoide Wirkung; bei primärer Nebenniereninsuffizienz wird zusätzlich Fludrocortison gegeben.
        </p>
      </div>
    </Figure>
  )
}
