import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { de } from '../physio/lib/scale'
import { classifySpirometry } from './models/befund'

/** Einordnung eines Spirometriebefunds aus FEV₁ und FVC mit Sollwerten. */

export default function BfSpirometry(props: FigureProps) {
  const [fev1, setFev1] = useState(1.8)
  const [fvc, setFvc] = useState(3.6)
  const fev1Pred = 3.4
  const fvcPred = 4.3
  const r = classifySpirometry({ fev1: Math.min(fev1, fvc), fvc, fev1Pred, fvcPred })
  const bars = [
    { label: 'FEV₁', v: Math.min(fev1, fvc), pred: fev1Pred },
    { label: 'FVC', v: fvc, pred: fvcPred },
  ]
  const W = 640
  const sx = (v: number) => 110 + (v / 6) * 480
  return (
    <Figure title="Spirometrie: Muster und Schweregrad" interactive {...props}>
      <svg viewBox={`0 0 ${W} 150`} className="chart" role="img" aria-label={`Tiffeneau ${de(r.ratio * 100)} %, ${r.pattern}`}>
        {bars.map((b, i) => (
          <g key={b.label}>
            <text x={100} y={36 + i * 50} textAnchor="end" className="fig-label">
              {b.label}
            </text>
            <rect x={sx(0)} y={20 + i * 50} width={sx(b.v) - sx(0)} height={24} rx={3} fill={i ? 'var(--fig-ven)' : 'var(--fig-art)'} opacity={0.75} />
            <line x1={sx(b.pred)} x2={sx(b.pred)} y1={14 + i * 50} y2={50 + i * 50} className="fig-dash" />
            <text x={sx(b.pred) + 4} y={14 + i * 50 + 6} className="fig-note">
              Soll
            </text>
            <text x={sx(b.v) + 6} y={37 + i * 50} className="fig-note">
              {de(b.v, 2)} l ({de((b.v / b.pred) * 100)} %)
            </text>
          </g>
        ))}
        {[0, 1, 2, 3, 4, 5, 6].map((v) => (
          <text key={v} x={sx(v)} y={128} textAnchor="middle" className="tick">
            {v}
          </text>
        ))}
        <text x={sx(3)} y={146} textAnchor="middle" className="axis-label">
          Volumen [l]
        </text>
      </svg>
      <div className="readout">
        <div>
          <span>FEV₁/FVC</span>
          <strong>{de(r.ratio * 100)} %</strong>
        </div>
        <div>
          <span>Muster</span>
          <strong>{r.pattern === 'restriktiv' ? 'Restriktion möglich' : r.pattern}</strong>
        </div>
        <div>
          <span>GOLD-Grad</span>
          <strong>{r.gold ? `GOLD ${r.gold}` : '–'}</strong>
        </div>
      </div>
      <div className="controls">
        <Slider label="FEV₁" min={0.5} max={4.5} step={0.05} value={fev1} onChange={setFev1} format={(v) => `${de(v, 2)} l`} />
        <Slider label="FVC" min={1} max={5.5} step={0.05} value={fvc} onChange={setFvc} format={(v) => `${de(v, 2)} l`} />
        <p className="muted small">
          Sollwerte für einen 60-jährigen Mann von 175 cm. Fester Grenzwert für die Obstruktion: FEV₁/FVC unter 70 %; die Leitlinien der
          Lungenfunktion bevorzugen die untere Normgrenze (LLN, z-Score unter −1,645). Eine erniedrigte FVC bei normalem Quotienten begründet nur
          den Verdacht auf Restriktion; gesichert wird sie über die totale Lungenkapazität.
        </p>
      </div>
    </Figure>
  )
}
