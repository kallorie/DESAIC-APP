import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { de } from './lib/pkScale'
import { LOCAL_ANAESTHETICS, TISSUE_PH, unionisedFraction } from './models/lokalanaesthetika'

/**
 * Nur die ungeladene Base durchdringt die Membran; blockieren kann erst das
 * Kation von innen. Der pKa entscheidet, wie viel Base zur Verfügung steht,
 * und der Gewebe-pH verschiebt das Verhältnis dramatisch.
 */

const W = 690
const H = 340
const P = { l: 148, r: 150, t: 54 }
const ROW = 32
const BAR_MAX = 300

export default function LaPkaOnset(props: FigureProps) {
  const [pH, setPH] = useState(7.4)
  const sorted = [...LOCAL_ANAESTHETICS].sort((a, b) => a.pKa - b.pKa)
  const maxFraction = unionisedFraction(Math.min(...LOCAL_ANAESTHETICS.map((d) => d.pKa)), 7.8)
  const scale = (fraction: number) => (fraction / maxFraction) * BAR_MAX

  return (
    <Figure title="pKa, Gewebe-pH und der Anteil der wirksamen Base" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Anteil der ungeladenen Base bei pH ${de(pH, 1)}`}>
        <text x={P.l} y={26} className="fig-label">
          Anteil der ungeladenen Base bei pH {de(pH, 1)}
        </text>
        {sorted.map((drug, i) => {
          const y = P.t + i * ROW
          const fraction = unionisedFraction(drug.pKa, pH)
          const reference = unionisedFraction(drug.pKa, 7.4)
          return (
            <g key={drug.id}>
              <text x={P.l - 12} y={y + 13} textAnchor="end" className="fig-note">
                {drug.name}
              </text>
              <rect x={P.l} y={y} width={Math.max(scale(reference), 1)} height={18} rx={2} fill="var(--fig-fill)" stroke="var(--fig-line)" strokeWidth={0.6} />
              <rect x={P.l} y={y} width={Math.max(scale(fraction), 1)} height={18} rx={2} fill={drug.type === 'Ester' ? 'var(--violet)' : 'var(--fig-art)'} />
              <text x={P.l + BAR_MAX + 14} y={y + 13} className="fig-value">
                {de(fraction * 100, 1)} %
              </text>
              <text x={P.l + BAR_MAX + 76} y={y + 13} className="fig-note">
                pKa {de(drug.pKa, 1)}
              </text>
            </g>
          )
        })}
        <g transform={`translate(${P.l} ${P.t + sorted.length * ROW + 18})`}>
          <rect x={0} y={-10} width={14} height={12} fill="var(--fig-art)" />
          <text x={20} className="fig-note">
            Amid
          </text>
          <rect x={90} y={-10} width={14} height={12} fill="var(--violet)" />
          <text x={110} className="fig-note">
            Ester
          </text>
          <rect x={180} y={-10} width={14} height={12} fill="var(--fig-fill)" stroke="var(--fig-line)" strokeWidth={0.6} />
          <text x={200} className="fig-note">
            zum Vergleich: pH 7,4
          </text>
        </g>
      </svg>

      <div className="controls">
        <div className="segmented">
          {TISSUE_PH.map((t) => (
            <button key={t.id} type="button" className={Math.abs(t.pH - pH) < 0.01 ? 'is-active' : ''} onClick={() => setPH(t.pH)}>
              {t.label}
            </button>
          ))}
        </div>
        <Slider label="Gewebe-pH" value={pH} min={5.5} max={8} step={0.1} format={(v) => de(v, 1)} onChange={setPH} />
        <p className="fig-note">
          Im entzündeten Gewebe liegt fast alles als Kation vor, und das Lokalanästhetikum kommt nicht mehr an seinen
          Wirkort. Deshalb versagt die Infiltration am Abszess, während die Leitungsanästhesie außerhalb des entzündeten
          Bezirks wirkt. Umgekehrt beschleunigt ein Zusatz von Bikarbonat den Anschlag.
        </p>
      </div>
    </Figure>
  )
}
