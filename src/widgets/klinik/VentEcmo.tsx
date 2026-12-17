import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { co2Removal, vvEcmo } from './models/ventilation'

/**
 * Veno-venöse ECMO als Mischungsproblem: Die erreichbare arterielle Sättigung
 * hängt vom Verhältnis des wirksamen Maschinenflusses zum Herzzeitvolumen ab,
 * nicht von der Gaszusammensetzung im Oxygenator.
 */

const W = 700
const H = 348
const PAD = { l: 56, r: 20, t: 24, b: 98 }
const CO_MAX = 10

const de = (v: number, d = 0) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

export default function VentEcmo(props: FigureProps) {
  const [flow, setFlow] = useState(4)
  const [cardiacOutput, setCardiacOutput] = useState(5)
  const [recirculation, setRecirculation] = useState(10)

  const res = vvEcmo({ flow, cardiacOutput, recirculation: recirculation / 100, nativeShunt: 0.9, vo2: 250, hb: 10 })
  const low = res.sao2 < 0.85

  const x = (co: number) => PAD.l + (co / CO_MAX) * (W - PAD.l - PAD.r)
  const y = (sat: number) => PAD.t + (1 - (sat - 0.4) / 0.6) * (H - PAD.t - PAD.b)
  const curve = (f: number) =>
    Array.from({ length: 95 }, (_, i) => 1 + (i / 94) * (CO_MAX - 1))
      .map((co, i) => {
        const r = vvEcmo({ flow: f, cardiacOutput: co, recirculation: recirculation / 100, nativeShunt: 0.9, vo2: 250, hb: 10 })
        return `${i ? 'L' : 'M'}${x(co).toFixed(1)},${y(r.sao2).toFixed(1)}`
      })
      .join('')

  return (
    <Figure title="Veno-venöse ECMO: Fluss, Herzzeitvolumen und Sättigung" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Arterielle Sättigung ${de(res.sao2 * 100)} Prozent`}>
        {[0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1].map((s) => (
          <g key={s}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(s)} y2={y(s)} className="grid" />
            <text x={PAD.l - 8} y={y(s) + 4} textAnchor="end" className="tick">
              {de(s * 100)}
            </text>
          </g>
        ))}
        {[2, 4, 6, 8, 10].map((co) => (
          <text key={co} x={x(co)} y={H - PAD.b + 18} textAnchor="middle" className="tick">
            {co}
          </text>
        ))}
        <text x={(PAD.l + W - PAD.r) / 2} y={H - PAD.b + 38} textAnchor="middle" className="axis-label">
          Herzzeitvolumen [l/min]
        </text>
        <text className="axis-label" transform={`translate(14 ${(PAD.t + H - PAD.b) / 2}) rotate(-90)`} textAnchor="middle">
          arterielle Sättigung [%]
        </text>

        <line x1={PAD.l} x2={W - PAD.r} y1={y(0.85)} y2={y(0.85)} stroke="var(--bad)" strokeDasharray="5 4" />
        <text x={W - PAD.r} y={y(0.85) - 6} textAnchor="end" className="fig-note" style={{ fill: 'var(--bad)' }}>
          85 % – unterhalb davon wird gehandelt
        </text>

        <path d={curve(flow)} className="fig-art" />
        <path d={curve(Math.max(1, flow - 2))} className="fig-dash" />
        <circle cx={x(cardiacOutput)} cy={y(res.sao2)} r={5} fill={low ? 'var(--bad)' : 'var(--brand)'} />

        <text x={PAD.l} y={H - 44} className="fig-note" style={{ fill: low ? 'var(--bad)' : 'var(--text)' }}>
          {de(flow, 1)} l/min Blutfluss, {de(recirculation)} % Rezirkulation · wirksam {de(res.effectiveFlow, 1)} l/min ={' '}
          {de(res.effectiveFraction * 100)} % des Herzzeitvolumens · SaO₂ {de(res.sao2 * 100)} %, SvO₂ {de(res.svo2 * 100)} %
        </text>
        <text x={PAD.l} y={H - 26} className="fig-note">
          Gestrichelt: derselbe Patient mit {de(Math.max(1, flow - 2), 1)} l/min Blutfluss
        </text>
        <text x={PAD.l} y={H - 8} className="fig-note">
          Kohlendioxid wird schon bei {de(co2Removal(1, 8))} ml/min durch 1 l/min Blutfluss entfernt, etwa die Hälfte der Produktion
        </text>
      </svg>
      <div className="controls">
        <Slider label="Blutfluss der Maschine" min={1} max={7} step={0.5} value={flow} onChange={setFlow} format={(v) => `${de(v, 1)} l/min`} />
        <Slider label="Herzzeitvolumen" min={2} max={10} step={0.5} value={cardiacOutput} onChange={setCardiacOutput} format={(v) => `${de(v, 1)} l/min`} />
        <Slider label="Rezirkulation" min={0} max={50} step={5} value={recirculation} onChange={setRecirculation} format={(v) => `${v} %`} />
        <p className="muted small">
          Angenommen sind eine Lunge ohne nennenswerten eigenen Gasaustausch, ein Sauerstoffverbrauch von 250 ml/min und ein Hämoglobin von
          10 g/dl. Eine Sättigung um 85 % wird unter ECMO toleriert, solange das Sauerstoffangebot ausreicht. Steigt das Herzzeitvolumen –
          durch Fieber, Unruhe oder Sepsis –, fällt die Sättigung, ohne dass sich an der Maschine etwas geändert hat.
        </p>
      </div>
    </Figure>
  )
}
