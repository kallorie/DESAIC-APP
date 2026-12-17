import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { METABOLITES, metaboliteAccumulation, metaboliteBurden } from './models/opioids'

/**
 * Aktive Metaboliten bei nachlassender Nierenfunktion. Nicht die Muttersubstanz
 * kumuliert, sondern ihr renal eliminierter Metabolit.
 */

const X0 = 120
const BAR = 220
const ROW = 42
const PX_PER_UNIT = 55

const de = (v: number, d = 2) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

export default function OpMetabolites(props: FigureProps) {
  const [gfr, setGfr] = useState(90)
  const rows = METABOLITES.map((d) => ({ drug: d, burden: metaboliteBurden(d, gfr), factor: metaboliteAccumulation(d, gfr) }))
  const H = 44 + rows.length * ROW + 52

  return (
    <Figure title="Aktive Metaboliten bei eingeschränkter Nierenfunktion" interactive {...props}>
      <svg viewBox={`0 0 760 ${H}`} className="chart" role="img" aria-label={`Metabolitenlast bei einer GFR von ${gfr} Millilitern je Minute`}>
        <text x={20} y={24} className="fig-label">
          Substanz
        </text>
        <text x={X0} y={24} className="fig-label">
          wirksamer Metabolit, bezogen auf die Muttersubstanz
        </text>
        <line x1={X0 + PX_PER_UNIT} x2={X0 + PX_PER_UNIT} y1={34} y2={H - 44} stroke="var(--fig-line)" strokeDasharray="3 3" />
        {rows.map((r, i) => {
          const y = 44 + i * ROW
          const width = Math.min(BAR, r.burden * PX_PER_UNIT)
          const critical = r.burden >= 1
          return (
            <g key={r.drug.id}>
              <text x={20} y={y + 16} className="fig-note">
                {r.drug.name}
              </text>
              <rect
                x={X0}
                y={y + 2}
                width={Math.max(2, width)}
                height={20}
                rx={4}
                fill={critical ? 'var(--bad)' : 'var(--fig-ven)'}
                opacity={0.75}
              />
              <text x={X0 + Math.max(2, width) + 10} y={y + 17} className="fig-value" style={{ fontSize: 13, fill: critical ? 'var(--bad)' : 'var(--text)' }}>
                {de(r.burden)}
              </text>
              <text x={X0 + BAR + 20} y={y + 10} className="fig-note">
                {r.drug.metabolite}
              </text>
              <text x={X0 + BAR + 20} y={y + 24} className="fig-note">
                {r.drug.note}
                {r.factor > 1.2 ? ` · Anreicherung ${de(r.factor, 1)}-fach` : ''}
              </text>
            </g>
          )
        })}
        <text x={20} y={H - 28} className="fig-note">
          Glomeruläre Filtrationsrate {gfr} ml/min
        </text>
        <text x={20} y={H - 10} className="fig-note">
          Werte über 1 – gestrichelte Linie – bedeuten, dass der Metabolit die Muttersubstanz an Wirkmenge übertrifft.
        </text>
      </svg>
      <div className="controls">
        <Slider label="Glomeruläre Filtrationsrate" min={5} max={120} step={5} value={gfr} onChange={setGfr} format={(v) => `${v} ml/min`} />
        <p className="muted small">
          Die Zahlen sind didaktische Näherungen. Entscheidend ist die Rangfolge: Morphin und Hydromorphon reichern bei Niereninsuffizienz
          wirksame beziehungsweise neuroexzitatorische Metaboliten an, Piritramid kaum, Fentanyl und Sufentanil gar nicht. Deshalb werden bei
          Niereninsuffizienz Fentanyl, Sufentanil und Piritramid bevorzugt.
        </p>
      </div>
    </Figure>
  )
}
