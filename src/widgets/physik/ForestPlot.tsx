import Figure, { type FigureProps } from '../../components/Figure'
import { de } from '../physio/lib/scale'
import { FOREST_STUDIES, poolFixed } from './models/statistik'

/**
 * Der Forest-Plot zeigt jede Studie als Punktschätzer mit 95-%-Konfidenzintervall
 * auf logarithmischer Skala; die Kästchengröße entspricht dem Gewicht. Die Raute
 * fasst den gepoolten Effekt zusammen. Einzelne Studien kreuzen die Linie der
 * Nullwirkung (RR 1), der gepoolte Schätzer nicht.
 */

const W = 720
const X0 = 250
const X1 = 560
const LMIN = Math.log(0.3)
const LMAX = Math.log(2)
const sx = (rr: number) => X0 + ((Math.log(rr) - LMIN) / (LMAX - LMIN)) * (X1 - X0)
const ROW_H = 30
const TOP = 46
const Z = 1.96

const studies = FOREST_STUDIES.map((s) => ({ ...s, logEst: Math.log(s.rr), se: (Math.log(s.hi) - Math.log(s.lo)) / (2 * Z) }))
const pool = poolFixed(studies)
const pooled = { rr: Math.exp(pool.est), lo: Math.exp(pool.est - Z * pool.se), hi: Math.exp(pool.est + Z * pool.se) }

export default function ForestPlot(props: FigureProps) {
  const yPool = TOP + studies.length * ROW_H + 14
  const yAxis = yPool + 26
  return (
    <Figure title="Forest-Plot einer Metaanalyse" {...props}>
      <svg
        viewBox={`0 0 ${W} ${yAxis + 54}`}
        className="chart"
        role="img"
        aria-label={`Gepoolte Risk Ratio ${de(pooled.rr, 2)}, 95-%-KI ${de(pooled.lo, 2)} bis ${de(pooled.hi, 2)}`}
      >
        <text x={16} y={26} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          Studie (fiktiv)
        </text>
        <text x={120} y={26} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          Gewicht
        </text>
        <text x={580} y={26} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          RR (95-%-KI)
        </text>
        <line x1={sx(1)} y1={TOP - 14} x2={sx(1)} y2={yAxis} stroke="var(--fig-line)" strokeWidth={1} />
        {studies.map((s, i) => {
          const y = TOP + i * ROW_H
          const box = 4 + 14 * Math.sqrt(pool.weights[i])
          return (
            <g key={s.name}>
              <text x={16} y={y + 4} className="fig-note" style={{ fontSize: 11 }}>
                {s.name}
              </text>
              <text x={120} y={y + 4} className="fig-note" style={{ fontSize: 11 }}>
                {de(pool.weights[i] * 100, 0)} %
              </text>
              <line x1={sx(s.lo)} y1={y} x2={sx(s.hi)} y2={y} stroke="var(--text)" strokeWidth={1.2} />
              <rect x={sx(s.rr) - box / 2} y={y - box / 2} width={box} height={box} fill="var(--brand)" />
              <text x={580} y={y + 4} className="fig-value" style={{ fill: 'var(--text)', fontSize: 11 }}>
                {de(s.rr, 2)} ({de(s.lo, 2)}–{de(s.hi, 2)})
              </text>
            </g>
          )
        })}
        <line x1={16} y1={yPool - 14} x2={W - 16} y2={yPool - 14} stroke="var(--fig-line)" strokeWidth={0.4} />
        <text x={16} y={yPool + 4} className="fig-value" style={{ fill: 'var(--fig-art)', fontSize: 11 }}>
          gepoolt (fixed effect)
        </text>
        <polygon
          points={`${sx(pooled.lo)},${yPool} ${sx(pooled.rr)},${yPool - 7} ${sx(pooled.hi)},${yPool} ${sx(pooled.rr)},${yPool + 7}`}
          fill="var(--fig-art)"
        />
        <text x={580} y={yPool + 4} className="fig-value" style={{ fill: 'var(--fig-art)', fontSize: 11 }}>
          {de(pooled.rr, 2)} ({de(pooled.lo, 2)}–{de(pooled.hi, 2)})
        </text>
        <line x1={X0} y1={yAxis} x2={X1} y2={yAxis} stroke="var(--fig-line)" strokeWidth={0.8} />
        {[0.3, 0.5, 1, 2].map((v) => (
          <g key={v}>
            <line x1={sx(v)} y1={yAxis} x2={sx(v)} y2={yAxis + 4} stroke="var(--fig-line)" />
            <text x={sx(v)} y={yAxis + 16} textAnchor="middle" className="fig-note" style={{ fontSize: 10.5 }}>
              {de(v, 1)}
            </text>
          </g>
        ))}
        <text x={sx(1) - 8} y={yAxis + 36} textAnchor="end" className="fig-note" style={{ fontSize: 10.5, fill: 'var(--brand)' }}>
          ← Vorteil Therapie
        </text>
        <text x={sx(1) + 8} y={yAxis + 36} className="fig-note" style={{ fontSize: 10.5, fill: 'var(--bad)' }}>
          Vorteil Kontrolle →
        </text>
        <text x={16} y={yAxis + 36} className="fig-note" style={{ fontSize: 10.5 }}>
          I² = {de(pool.i2 * 100, 0)} %
        </text>
      </svg>
    </Figure>
  )
}
