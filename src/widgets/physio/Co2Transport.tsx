import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { co2Content, co2TransportShares } from './models/physiology'

/**
 * Transport des CO₂ im Blut. Links der Weg durch den Erythrozyten mit
 * Kohlensäureanhydrase und Chloridverschiebung, rechts die drei
 * Transportformen — einmal als Gesamtgehalt, einmal als Anteil an der
 * arteriovenösen Differenz, also an dem, was tatsächlich transportiert wird.
 */

const W = 820
const H = 352

const de = (v: number, d = 1) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

export default function Co2Transport(props: FigureProps) {
  const [side, setSide] = useState<'arterial' | 'venous'>('venous')
  const [view, setView] = useState<'gehalt' | 'transport'>('gehalt')

  const content = co2Content(side)
  const shares = co2TransportShares()

  const rows =
    view === 'gehalt'
      ? [
          { label: 'Bikarbonat', value: content.bicarbonate / content.total, note: `${de(content.bicarbonate, 2)} mmol/l` },
          { label: 'Carbamat', value: content.carbamate / content.total, note: `${de(content.carbamate, 2)} mmol/l` },
          { label: 'gelöst', value: content.dissolved / content.total, note: `${de(content.dissolved, 2)} mmol/l` },
        ]
      : [
          { label: 'Bikarbonat', value: shares.share.bicarbonate, note: `${de(shares.bicarbonate, 2)} mmol/l` },
          { label: 'Carbamat', value: shares.share.carbamate, note: `${de(shares.carbamate, 2)} mmol/l` },
          { label: 'gelöst', value: shares.share.dissolved, note: `${de(shares.dissolved, 2)} mmol/l` },
        ]

  const BAR_X = 452
  const BAR_W = 236

  return (
    <Figure title="Transport des Kohlendioxids im Blut" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Erythrozyt mit Kohlensäureanhydrase und Chloridverschiebung, daneben die Anteile der drei Transportformen">
        <defs>
          <marker id="co2-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--fig-line)" />
          </marker>
        </defs>

        <text x="24" y="28" className="fig-note">
          Erythrozyt im Gewebekapillarbett
        </text>
        <rect x="24" y="40" width="390" height="250" rx="90" fill="var(--fig-fill)" stroke="var(--fig-line)" strokeWidth="1.2" />

        <text x="48" y="78" className="fig-label">
          CO₂ aus dem Gewebe
        </text>
        <line x1="48" x2="48" y1="88" y2="124" stroke="var(--fig-line)" strokeWidth="2" markerEnd="url(#co2-arrow)" />

        <text x="48" y="146" className="fig-note">
          CO₂ + H₂O
        </text>
        <line x1="128" x2="186" y1="140" y2="140" stroke="var(--fig-line)" strokeWidth="2" markerEnd="url(#co2-arrow)" />
        <text x="130" y="128" className="fig-value">
          CA
        </text>
        <text x="196" y="146" className="fig-note">
          H₂CO₃ → H⁺ + HCO₃⁻
        </text>

        <text x="48" y="196" className="fig-label">
          H⁺ an Hämoglobin
        </text>
        <text x="48" y="216" className="fig-note">
          desoxygeniertes Hb puffert besser: Haldane-Effekt
        </text>

        <text x="58" y="246" className="fig-label">
          CO₂ an Aminogruppen: Carbamat
        </text>
        <text x="58" y="264" className="fig-note">
          Affinität des desoxygenierten Hb etwa 3,5-fach
        </text>

        {/* Chloridverschiebung über die Membran */}
        <line x1="330" x2="412" y1="168" y2="168" stroke="var(--fig-ven)" strokeWidth="2" markerEnd="url(#co2-arrow)" />
        <text x="332" y="160" className="fig-note">
          HCO₃⁻ hinaus
        </text>
        <line x1="412" x2="330" y1="196" y2="196" stroke="var(--fig-art)" strokeWidth="2" markerEnd="url(#co2-arrow)" />
        <text x="332" y="212" className="fig-note">
          Cl⁻ herein (Hamburger)
        </text>

        {/* Balken der Transportformen */}
        <text x={BAR_X} y="40" className="fig-label">
          {view === 'gehalt' ? `Gesamtgehalt, ${side === 'venous' ? 'gemischtvenös' : 'arteriell'}` : 'Anteil am Transport (arteriovenöse Differenz)'}
        </text>
        {rows.map((r, i) => {
          const y = 72 + i * 62
          return (
            <g key={r.label}>
              <text x={BAR_X} y={y - 8} className="fig-note">
                {r.label}
              </text>
              <rect x={BAR_X} y={y} width={BAR_W} height={24} fill="var(--fig-fill)" stroke="var(--fig-line)" strokeWidth="0.8" />
              <rect x={BAR_X} y={y} width={BAR_W * r.value} height={24} fill="var(--fig-ven)" fillOpacity="0.45" stroke="var(--fig-line)" strokeWidth="1" />
              <text x={r.value > 0.3 ? BAR_X + 8 : BAR_X + BAR_W * r.value + 8} y={y + 17} className="fig-value">
                {de(r.value * 100)} %
              </text>
              <text x={BAR_X + BAR_W + 10} y={y + 17} className="fig-note">
                {r.note}
              </text>
            </g>
          )
        })}
        <text x={BAR_X} y="262" className="fig-note">
          {view === 'gehalt'
            ? `Gesamt ${de(content.total, 2)} mmol/l`
            : `Gesamte arteriovenöse Differenz ${de(shares.total, 2)} mmol/l`}
        </text>
        <text x="24" y={H - 40} className="fig-note">
          Zahlen nach Geers und Gros; die Lehrbücher geben den Carbamatanteil am Transport unterschiedlich an, von etwa 5 bis 30 %.
        </text>
        <text x="24" y={H - 18} className="fig-note">
          Die Kohlensäureanhydrase beschleunigt die Hydratation etwa 25 000-fach: aus Sekunden werden Millisekunden.
        </text>
      </svg>

      <div className="controls">
        <div className="segmented">
          <button className={view === 'gehalt' ? 'is-active' : ''} onClick={() => setView('gehalt')}>
            Gesamtgehalt
          </button>
          <button className={view === 'transport' ? 'is-active' : ''} onClick={() => setView('transport')}>
            Anteil am Transport
          </button>
        </div>
        {view === 'gehalt' && (
          <div className="segmented">
            <button className={side === 'arterial' ? 'is-active' : ''} onClick={() => setSide('arterial')}>
              arteriell
            </button>
            <button className={side === 'venous' ? 'is-active' : ''} onClick={() => setSide('venous')}>
              gemischtvenös
            </button>
          </div>
        )}
        <p className="muted small">
          {view === 'gehalt'
            ? 'Im Gesamtgehalt überwiegt das Bikarbonat deutlich; arteriell wie venös liegen rund 90 % des CO₂ in dieser Form vor. Das sagt aber noch nichts darüber, welche Form den Transport leistet.'
            : 'Transportiert wird nur die Differenz zwischen arteriellem und venösem Gehalt, rund 1,7 mmol/l. Auch daran hat das Bikarbonat den größten Anteil; der Carbamatanteil ist je Molekül aber deutlich wirksamer, weil die Carbamatmenge klein ist.'}
        </p>
      </div>
    </Figure>
  )
}
