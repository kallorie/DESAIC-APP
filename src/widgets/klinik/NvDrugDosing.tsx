import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { RRT_DRUGS, dosingRelevance, extracorporealClearance, sievingCoefficient } from './models/nierenersatz'

/**
 * Antiinfektiva unter kontinuierlicher Nierenersatztherapie: Wie viel der
 * Elimination das Verfahren tatsächlich ausmacht und was daraus für die
 * Dosis folgt.
 */

const de = (v: number, d = 0) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

export default function NvDrugDosing(props: FigureProps) {
  const [id, setId] = useState('meropenem')
  const [effluent, setEffluent] = useState(25)
  const [kg, setKg] = useState(80)
  const drug = RRT_DRUGS.find((d) => d.id === id) ?? RRT_DRUGS[0]
  const c = extracorporealClearance(drug, effluent, kg)
  const relevance = dosingRelevance(c.share)
  const colour = relevance === 'bestimmend' ? 'var(--fig-art)' : relevance === 'mäßig' ? 'var(--fig-cond)' : 'var(--fig-ven)'
  const barW = 560
  const crrtW = Math.max(2, (c.crrt / c.total) * barW)

  return (
    <Figure title="Antiinfektiva unter Nierenersatztherapie" interactive {...props}>
      <svg viewBox="0 0 720 210" className="chart" role="img" aria-label={`${drug.label}: extrakorporale Clearance ${de(c.crrt, 1)} ml/min, Anteil ${de(c.share * 100)} Prozent`}>
        <text x={16} y={26} className="fig-label">
          Anteil des Verfahrens an der gesamten Elimination
        </text>
        <rect x={80} y={44} width={barW} height={30} rx={6} fill="var(--fig-ven)" opacity={0.18} />
        <rect x={80} y={44} width={crrtW} height={30} rx={6} fill={colour} opacity={0.75} />
        <text x={80 + crrtW / 2} y={64} textAnchor="middle" className="fig-note" style={{ fill: 'var(--surface)' }}>
          {de(c.share * 100)} %
        </text>
        <text x={80} y={96} className="fig-note">
          Nierenersatz {de(c.crrt, 1)} ml/min
        </text>
        <text x={80 + barW} y={96} textAnchor="end" className="fig-note">
          übrige Elimination {de(c.nonRenal, 1)} ml/min
        </text>
        <text x={16} y={132} className="fig-value" style={{ fontSize: 16, fill: colour }}>
          Einfluss des Verfahrens: {relevance}
        </text>
        <text x={16} y={160} className="fig-note">
          Siebkoeffizient {de(sievingCoefficient(drug), 2)} · Eiweißbindung {de(drug.bound * 100)} % · Verteilungsvolumen{' '}
          {de(drug.vd, 2)} l/kg
        </text>
        <text x={16} y={186} className="fig-note">
          ohne Nierenersatz: {drug.standard}
        </text>
      </svg>

      <div className="controls">
        <div className="chips row">
          {RRT_DRUGS.map((d) => (
            <button key={d.id} type="button" className={`chip ${d.id === id ? 'on' : ''}`} onClick={() => setId(d.id)}>
              {d.label}
            </button>
          ))}
        </div>
        <Slider label="Effluentdosis" value={effluent} min={15} max={45} step={1} unit="ml/kg/h" onChange={setEffluent} />
        <Slider label="Körpergewicht" value={kg} min={50} max={120} step={5} unit="kg" onChange={setKg} />
        <div className="readout">
          <div>
            <span className="fig-value">{drug.crrt}</span>
            <span>unter kontinuierlicher Nierenersatztherapie</span>
          </div>
        </div>
        <p className="fig-note">{drug.note}</p>
      </div>
    </Figure>
  )
}
