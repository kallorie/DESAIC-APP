import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { de } from '../physio/lib/scale'
import { readBloodGas } from './models/befund'

const PRESETS: { id: string; label: string; ph: number; pco2: number; hco3: number; na: number; cl: number; alb: number }[] = [
  { id: 'dka', label: 'diabetische Ketoazidose', ph: 7.12, pco2: 20, hco3: 6, na: 138, cl: 100, alb: 40 },
  { id: 'copd', label: 'COPD-Exazerbation', ph: 7.26, pco2: 70, hco3: 31, na: 140, cl: 98, alb: 38 },
  { id: 'hyperventilation', label: 'Hyperventilation', ph: 7.52, pco2: 28, hco3: 22, na: 140, cl: 104, alb: 42 },
  { id: 'erbrechen', label: 'Erbrechen', ph: 7.52, pco2: 46, hco3: 37, na: 140, cl: 92, alb: 40 },
  { id: 'sepsis', label: 'Sepsis mit Laktat', ph: 7.28, pco2: 30, hco3: 14, na: 139, cl: 103, alb: 22 },
]

/** Blutgasanalyse in vier Schritten befunden. */
export default function BfBloodGas(props: FigureProps) {
  const [p, setP] = useState(PRESETS[0])
  const [ph, setPh] = useState(PRESETS[0].ph)
  const [pco2, setPco2] = useState(PRESETS[0].pco2)
  const [hco3, setHco3] = useState(PRESETS[0].hco3)
  const r = readBloodGas({ ph, pco2, hco3, natrium: p.na, chlorid: p.cl, albumin: p.alb })
  const apply = (x: (typeof PRESETS)[number]) => {
    setP(x)
    setPh(x.ph)
    setPco2(x.pco2)
    setHco3(x.hco3)
  }
  const W = 720
  const H = 54 + r.steps.length * 26

  return (
    <Figure title="Blutgasanalyse Schritt für Schritt" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`${r.primary}, Kompensation ${r.compensation}`}>
        {r.steps.map((s, i) => (
          <g key={s} transform={`translate(10 ${10 + i * 26})`}>
            <rect width={W - 20} height={22} rx={4} fill="var(--fig-ven)" opacity={i % 2 ? 0.07 : 0.12} />
            <text x={12} y={15} className="fig-value" style={{ fontSize: 11.5 }}>
              {i + 1}
            </text>
            <text x={32} y={15} className="fig-note">
              {s}
            </text>
          </g>
        ))}
        <text x={16} y={H - 14} className="fig-value" style={{ fontSize: 13 }}>
          {r.primary} · Kompensation {r.compensation}
        </text>
      </svg>

      <div className="controls">
        <div className="chips row">
          {PRESETS.map((x) => (
            <button key={x.id} type="button" className={`chip ${x.id === p.id ? 'on' : ''}`} onClick={() => apply(x)}>
              {x.label}
            </button>
          ))}
        </div>
        <Slider label="pH" min={6.9} max={7.7} step={0.01} value={ph} onChange={setPh} format={(v) => de(v, 2)} />
        <Slider label="pCO₂" min={15} max={90} step={1} value={pco2} onChange={setPco2} unit="mmHg" />
        <Slider label="Bikarbonat" min={4} max={45} step={1} value={hco3} onChange={setHco3} unit="mmol/l" />
        <div className="readout">
          <div>
            <span>Natrium / Chlorid / Albumin</span>
            <strong>
              {p.na} / {p.cl} mmol/l · {p.alb} g/l
            </strong>
          </div>
          <div>
            <span>Anionenlücke, albuminkorrigiert</span>
            <strong>{de(r.correctedAnionGap, 1)} mmol/l</strong>
          </div>
        </div>
        <p className="fig-note">
          Die Elektrolyte und das Albumin gehören zum gewählten Beispiel; pH, pCO₂ und Bikarbonat lassen sich frei verändern,
          auch zu Kombinationen, die so nicht vorkommen.
        </p>
      </div>
    </Figure>
  )
}
