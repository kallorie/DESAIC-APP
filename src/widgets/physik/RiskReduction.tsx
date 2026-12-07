import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { de } from '../physio/lib/scale'
import { riskMeasures } from './models/statistik'

/**
 * Derselbe Therapieeffekt lässt sich relativ oder absolut ausdrücken. Die
 * relative Risikoreduktion bleibt bei unterschiedlichem Ausgangsrisiko gleich,
 * die absolute Risikoreduktion und die Number Needed to Treat hängen dagegen
 * stark vom Ausgangsrisiko ab.
 */

const W = 720
const H = 240
const GRID = 10
const CELL = 14

function Icons({ x, y, risk, color }: { x: number; y: number; risk: number; color: string }) {
  const k = Math.round(risk * 100)
  return (
    <g>
      {Array.from({ length: 100 }, (_, i) => {
        const cx = x + (i % GRID) * CELL
        const cy = y + Math.floor(i / GRID) * CELL
        return <circle key={i} cx={cx} cy={cy} r={5} fill={i < k ? color : 'var(--fig-fill)'} />
      })}
    </g>
  )
}

export default function RiskReduction(props: FigureProps) {
  const [control, setControl] = useState(20)
  const [rrr, setRrr] = useState(25)
  const therapy = (control * (100 - rrr)) / 100
  const m = riskMeasures(therapy / 100, control / 100)

  return (
    <Figure title="Relative und absolute Risikoreduktion" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`ARR ${de(m.arr * 100, 1)} Prozent, NNT ${de(m.nnt, 0)}`}>
        <text x={30} y={24} className="fig-value" style={{ fill: 'var(--text)', fontSize: 11 }}>
          Kontrolle: {de(control, 0)} von 100
        </text>
        <Icons x={36} y={44} risk={control / 100} color="var(--fig-art)" />
        <text x={210} y={24} className="fig-value" style={{ fill: 'var(--text)', fontSize: 11 }}>
          Therapie: {de(therapy, Number.isInteger(therapy) ? 0 : 1)} von 100
        </text>
        <Icons x={216} y={44} risk={therapy / 100} color="var(--brand)" />

        <g transform="translate(400 40)">
          {[
            { k: 'Relatives Risiko (RR)', v: de(m.rr, 2) },
            { k: 'Relative Risikoreduktion (RRR)', v: `${de(m.rrr * 100, 0)} %` },
            { k: 'Absolute Risikoreduktion (ARR)', v: `${de(m.arr * 100, 1)} %` },
            { k: 'Number Needed to Treat (NNT)', v: Number.isFinite(m.nnt) ? de(Math.ceil(m.nnt - 1e-9), 0) : '—' },
            { k: 'Odds Ratio (OR)', v: de(m.or, 2) },
          ].map((row, i) => (
            <g key={row.k} transform={`translate(0 ${i * 36})`}>
              <text x={0} y={0} className="fig-note" style={{ fontSize: 10.5 }}>
                {row.k}
              </text>
              <text x={0} y={18} className="fig-value" style={{ fill: i === 3 ? 'var(--fig-art)' : 'var(--text)', fontSize: 14 }}>
                {row.v}
              </text>
            </g>
          ))}
        </g>
      </svg>
      <div className="controls">
        <Slider
          label="Ereignisrate ohne Therapie"
          value={control}
          min={1}
          max={60}
          step={1}
          unit="%"
          format={(v) => de(v, 0)}
          onChange={setControl}
        />
        <Slider
          label="Relative Risikoreduktion"
          value={rrr}
          min={5}
          max={80}
          step={5}
          unit="%"
          format={(v) => de(v, 0)}
          onChange={setRrr}
        />
        <p className="muted small">
          NNT = 1 / ARR, auf die nächste ganze Zahl aufgerundet. Dieselbe RRR von 25 % bedeutet bei 20 % Ausgangsrisiko eine NNT von 20, bei
          2 % dagegen von 200.
        </p>
      </div>
    </Figure>
  )
}
