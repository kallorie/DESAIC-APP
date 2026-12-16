import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { smr } from './models/icuweitere'

/**
 * Standardisierte Mortalitätsrate: Vergleich der beobachteten mit der aus einem
 * Prognosescore erwarteten Sterblichkeit einer Intensivstation, mit
 * 95-%-Konfidenzintervall. Das Intervall wird mit der Fallzahl schmaler.
 */

const X0 = 60
const W = 560
const MAX = 2.5
const sx = (v: number) => X0 + (Math.min(Math.max(v, 0), MAX) / MAX) * W

export default function IeSmr(props: FigureProps) {
  const [n, setN] = useState(400)
  const [pred, setPred] = useState(20)
  const [obs, setObs] = useState(18)
  const expected = (n * pred) / 100
  const observed = Math.round((n * obs) / 100)
  const r = smr(observed, expected)
  const verdict = r.upper < 1 ? 'besser als erwartet' : r.lower > 1 ? 'schlechter als erwartet' : 'nicht signifikant verschieden'
  const tone = r.upper < 1 ? 'var(--brand)' : r.lower > 1 ? 'var(--bad)' : 'var(--fig-ven)'
  return (
    <Figure title="Standardisierte Mortalitätsrate einer Intensivstation" interactive {...props}>
      <svg viewBox="0 0 720 180" className="chart" role="img" aria-label={`SMR ${r.smr.toFixed(2)}, ${verdict}`}>
        <line x1={X0} x2={X0 + W} y1={90} y2={90} stroke="var(--fig-line)" />
        {[0, 0.5, 1, 1.5, 2, 2.5].map((v) => (
          <g key={v}>
            <line x1={sx(v)} x2={sx(v)} y1={86} y2={94} stroke="var(--fig-line)" />
            <text x={sx(v)} y={112} textAnchor="middle" className="fig-note">
              {v.toLocaleString('de-DE')}
            </text>
          </g>
        ))}
        <line x1={sx(1)} x2={sx(1)} y1={30} y2={130} stroke="var(--fig-line)" strokeDasharray="4 3" />
        <text x={sx(1)} y={24} textAnchor="middle" className="fig-note">
          beobachtet = erwartet
        </text>
        <line x1={sx(r.lower)} x2={sx(r.upper)} y1={70} y2={70} stroke={tone} strokeWidth={3} />
        <line x1={sx(r.lower)} x2={sx(r.lower)} y1={62} y2={78} stroke={tone} strokeWidth={2} />
        <line x1={sx(r.upper)} x2={sx(r.upper)} y1={62} y2={78} stroke={tone} strokeWidth={2} />
        <circle cx={sx(r.smr)} cy={70} r={7} fill={tone} />
        <text x={X0 + W / 2} y={140} textAnchor="middle" className="fig-label">
          SMR = beobachtete / erwartete Todesfälle
        </text>
        <text x={X0} y={166} className="fig-value" style={{ fontSize: 15, fill: tone }}>
          {observed} / {expected.toLocaleString('de-DE', { maximumFractionDigits: 1 })} = {r.smr.toLocaleString('de-DE', { maximumFractionDigits: 2 })} (95 % KI{' '}
          {r.lower.toLocaleString('de-DE', { maximumFractionDigits: 2 })}–{r.upper.toLocaleString('de-DE', { maximumFractionDigits: 2 })}): {verdict}
        </text>
      </svg>
      <div className="controls">
        <Slider label="Patienten pro Jahr" min={50} max={2000} step={50} value={n} onChange={setN} />
        <Slider label="Mittlere vorhergesagte Letalität (Score)" min={5} max={50} step={1} value={pred} onChange={setPred} format={(v) => `${v} %`} />
        <Slider label="Beobachtete Letalität" min={0} max={60} step={1} value={obs} onChange={setObs} format={(v) => `${v} %`} />
        <p className="muted small">
          Scores wie SAPS II oder APACHE II schätzen aus den Werten der ersten 24 h die Sterbewahrscheinlichkeit einer Patientengruppe. Sie
          eignen sich zum Vergleich von Stationen und Zeiträumen, nicht zur Entscheidung über den einzelnen Patienten. Bei kleinen Fallzahlen
          ist das Konfidenzintervall so breit, dass auch deutliche Unterschiede zufällig sein können.
        </p>
      </div>
    </Figure>
  )
}
