import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { de } from '../physio/lib/scale'
import { DOSING, weightScalars, type Scalar } from './models/begleit'

/**
 * Gewichtsbezüge bei Adipositas: Gesamt-, Ideal-, fettfreies und
 * adjustiertes Körpergewicht und die Wahl des Bezugs je Medikament.
 */

const W = 720
const MAXKG = 200
const x = (kg: number) => 160 + (Math.min(kg, MAXKG) / MAXKG) * 420

export default function BgWeightScalars(props: FigureProps) {
  const [tbw, setTbw] = useState(140)
  const [height, setHeight] = useState(175)
  const [male, setMale] = useState(true)
  const s = weightScalars(tbw, height, male)
  const value: Record<Scalar, number> = { TBW: tbw, IBW: s.ibw, LBW: s.lbw, ABW: s.abw }
  const rows: { k: Scalar; label: string; fill: string }[] = [
    { k: 'TBW', label: 'Gesamtgewicht (TBW)', fill: 'var(--fig-line)' },
    { k: 'ABW', label: 'Adjustiert (ABW)', fill: 'var(--fig-cond)' },
    { k: 'LBW', label: 'Fettfrei (LBW)', fill: 'var(--fig-art)' },
    { k: 'IBW', label: 'Idealgewicht (IBW)', fill: 'var(--brand)' },
  ]
  return (
    <Figure title="Adipositas: Gewichtsbezüge für die Dosierung" interactive {...props}>
      <div className="chips row">
        <button type="button" className={`chip ${male ? 'on' : ''}`} onClick={() => setMale(true)}>
          Mann
        </button>
        <button type="button" className={`chip ${!male ? 'on' : ''}`} onClick={() => setMale(false)}>
          Frau
        </button>
      </div>
      <svg viewBox={`0 0 ${W} 300`} className="chart" role="img" aria-label={`BMI ${de(s.bmi, 1)}`}>
        {rows.map((r, i) => {
          const y0 = 14 + i * 30
          return (
            <g key={r.k}>
              <text x={10} y={y0 + 15} className="fig-note">
                {r.label}
              </text>
              <rect x={160} y={y0 + 2} width={x(value[r.k]) - 160} height={18} rx={4} fill={r.fill} opacity={0.7} />
              <text x={x(value[r.k]) + 8} y={y0 + 16} className="fig-label" style={{ fontSize: 12 }}>
                {de(value[r.k], 0)} kg
              </text>
            </g>
          )
        })}
        <text x={W - 10} y={30} textAnchor="end" className="fig-value" style={{ fontSize: 17 }}>
          BMI {de(s.bmi, 1)}
        </text>
        <line x1={10} x2={W - 10} y1={142} y2={142} stroke="var(--fig-grid)" />
        {DOSING.map((d, i) => {
          const y0 = 160 + i * 22
          return (
            <g key={d.drug}>
              <text x={10} y={y0 + 4} className="fig-label" style={{ fontSize: 12 }}>
                {d.drug}
              </text>
              <text x={290} y={y0 + 4} className="fig-label" style={{ fontSize: 12 }}>
                {d.scalar} ({de(value[d.scalar], 0)} kg)
              </text>
              <text x={430} y={y0 + 4} className="fig-note" style={{ fontSize: 11 }}>
                {d.note}
              </text>
            </g>
          )
        })}
      </svg>
      <div className="controls">
        <Slider label="Gesamtgewicht" min={50} max={200} step={1} value={tbw} onChange={setTbw} format={(v) => `${v} kg`} />
        <Slider label="Körpergröße" min={150} max={200} step={1} value={height} onChange={setHeight} format={(v) => `${v} cm`} />
        <p className="muted small">
          IBW nach Devine, LBW nach Janmahasatian, ABW = IBW + 0,4 × (TBW − IBW). Lipophile Hypnotika und Opioide verteilen sich zwar ins
          Fett, die Initialdosis richtet sich aber nach dem zentralen Kompartiment und damit eher nach der fettfreien Masse.
        </p>
      </div>
    </Figure>
  )
}
