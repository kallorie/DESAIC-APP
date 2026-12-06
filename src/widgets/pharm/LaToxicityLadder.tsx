import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { de } from './lib/pkScale'
import { CC_CNS_RATIO, TOXICITY_LADDER, laById, toxicThreshold } from './models/lokalanaesthetika'

/**
 * Die Symptome folgen dem Spiegel in fester Reihenfolge, vom metallischen
 * Geschmack bis zur Asystolie. Bei Bupivacain ist der Abstand zwischen
 * Krampfanfall und Herzstillstand am kleinsten.
 */

const W = 700
const H = 386
const P = { l: 92, r: 40, t: 66 }
const ROW = 44

const COLORS: Record<string, string> = {
  früh: 'var(--fig-cond)',
  zns: 'var(--warn)',
  herz: 'var(--bad)',
}

export default function LaToxicityLadder(props: FigureProps) {
  const [id, setId] = useState('lidocain')
  const drug = laById(id)
  const ratio = CC_CNS_RATIO.find((r) => r.id === id)

  return (
    <Figure title="Systemische Toxizität: Symptome nach Plasmaspiegel" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Symptomleiter für ${drug.name}`}>
        <text x={P.l - 80} y={26} className="fig-label">
          Plasmaspiegel von {drug.name} und die zugehörigen Zeichen
        </text>
        <text x={P.l - 80} y={46} className="fig-note">
          Die Schwellen sind aus den Lidocainwerten über die Wirkstärke umgerechnet.
        </text>
        {[...TOXICITY_LADDER].reverse().map((step, i) => {
          const y = P.t + i * ROW
          const threshold = toxicThreshold(drug, step)
          return (
            <g key={step.label}>
              <rect x={P.l} y={y} width={W - P.l - P.r} height={ROW - 8} rx={3} fill={COLORS[step.severity]} opacity={0.18} />
              <rect x={P.l} y={y} width={5} height={ROW - 8} fill={COLORS[step.severity]} />
              <text x={P.l - 12} y={y + 16} textAnchor="end" className="fig-value">
                {de(threshold, 1)}
              </text>
              <text x={P.l - 12} y={y + 30} textAnchor="end" className="fig-note">
                µg/ml
              </text>
              <text x={P.l + 16} y={y + 15} className="fig-label">
                {step.label}
              </text>
              <text x={P.l + 16} y={y + 31} className="fig-note">
                {step.detail}
              </text>
            </g>
          )
        })}
      </svg>

      <div className="controls">
        <div className="segmented">
          {CC_CNS_RATIO.map((r) => (
            <button key={r.id} type="button" className={r.id === id ? 'is-active' : ''} onClick={() => setId(r.id)}>
              {r.label}
            </button>
          ))}
        </div>
        <div className="readout">
          <div>
            <span className="fig-value">{ratio ? de(ratio.ratio, 1) : '–'}</span>
            <span>Verhältnis der Dosis für Herzstillstand zur Dosis für einen Krampfanfall</span>
          </div>
          <div>
            <span className="fig-value">{de(drug.potency, 0)} ×</span>
            <span>Wirkstärke, bezogen auf Lidocain</span>
          </div>
        </div>
        <p className="fig-note">
          Je kleiner das Verhältnis, desto geringer die Vorwarnzeit: Bei Bupivacain kann der Herzstillstand ohne
          vorangehenden Krampfanfall eintreten. Hypoxie, Azidose und Hyperkaliämie senken alle Schwellen, weshalb die
          Oxygenierung in der Behandlung an erster Stelle steht.
        </p>
      </div>
    </Figure>
  )
}
