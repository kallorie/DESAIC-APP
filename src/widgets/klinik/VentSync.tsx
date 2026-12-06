import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { simulateDyssynchrony, type Dyssynchrony } from './models/ventilation'
import './intensiv/intensiv.css'

/**
 * Patienten-Ventilator-Asynchronien an Druck-, Fluss- und Volumenkurve.
 */

const W = 620
const PAD = { l: 56, r: 16 }
const P_TOP = 16
const P_H = 116
const F_TOP = P_TOP + P_H + 30
const F_H = 92
const V_TOP = F_TOP + F_H + 30
const V_H = 78
const H = V_TOP + V_H + 34

const de = (v: number, d = 0) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

interface Scenario {
  key: Dyssynchrony
  tab: string
  name: string
  erkennen: string
  ursache: string
  abhilfe: string
}

const SCENARIOS: Scenario[] = [
  {
    key: 'synchron',
    tab: 'synchron',
    name: 'Synchrone Beatmung',
    erkennen: 'Glatte Druckrampe, Fluss erreicht in der Exspiration die Nulllinie, ein Hub je Anstrengung.',
    ursache: 'Trigger, Fluss und Umschaltung passen zum Bedarf des Patienten.',
    abhilfe: 'Bezugskurve für den Vergleich.',
  },
  {
    key: 'flowStarvation',
    tab: 'Flow-Hunger',
    name: 'Flow-Hunger (flow starvation)',
    erkennen: 'Die Druckkurve ist während der Inspiration eingedellt, sie wirkt ausgehöhlt; Fluss und Volumen bleiben unverändert.',
    ursache: 'Der eingestellte Inspirationsfluss ist kleiner als die Atemanstrengung des Patienten; typisch im volumenkontrollierten Modus.',
    abhilfe: 'Inspirationsfluss erhöhen, Flussrampe steiler stellen oder auf einen druckkontrollierten Modus wechseln.',
  },
  {
    key: 'doubleTrigger',
    tab: 'Doppeltrigger',
    name: 'Doppeltriggerung mit Breath Stacking',
    erkennen: 'Zwei Hübe unmittelbar hintereinander ohne vollständige Exspiration dazwischen; das zweite Volumen setzt auf dem ersten auf.',
    ursache: 'Der Hub endet, bevor die Anstrengung vorbei ist. Bei niedriger Compliance wird die Abschaltschwelle zu früh erreicht.',
    abhilfe: 'Inspirationszeit verlängern, Abschaltkriterium senken, Tidalvolumen oder Sedierung anpassen. Gefährlich, weil das gestapelte Volumen die lungenprotektive Vorgabe aushebelt.',
  },
  {
    key: 'ineffectiveEffort',
    tab: 'frustrane Trigger',
    name: 'Frustrane Triggerung (ineffective effort)',
    erkennen: 'In der Exspiration eine kleine Delle im Druck und ein Knick in der Flusskurve, ohne dass ein Hub folgt.',
    ursache: 'Die Anstrengung erreicht die Triggerschwelle nicht, meist weil der intrinsische PEEP zuerst überwunden werden muss.',
    abhilfe: 'Trigger empfindlicher stellen, externen PEEP auf etwa 80 % des intrinsischen anheben, Exspiration verlängern, Obstruktion behandeln.',
  },
  {
    key: 'autoTrigger',
    tab: 'Autotrigger',
    name: 'Autotriggerung',
    erkennen: 'Zusätzliche Hübe ohne vorangehende Anstrengung; die Frequenz ähnelt oft der Herzfrequenz.',
    ursache: 'Zu empfindlicher Trigger, dazu Leckage, Kondenswasser im Schlauch, Sekret oder kardiale Oszillationen.',
    abhilfe: 'Trigger unempfindlicher stellen, Leck und Kondensat beseitigen. Bei der Hirntoddiagnostik ist Autotriggerung eine klassische Fehlerquelle.',
  },
]

export default function VentSync(props: FigureProps) {
  const [kind, setKind] = useState<Dyssynchrony>('flowStarvation')
  const [compliance, setCompliance] = useState(35)
  const [effort, setEffort] = useState(8)

  const scenario = SCENARIOS.find((s) => s.key === kind) ?? SCENARIOS[0]
  const input = { mode: 'vc' as const, vt: 420, peep: 8, compliance, resistance: 20, rate: 18, pause: 0.2 }
  const r = simulateDyssynchrony(kind, input, 2, effort)
  const tMax = 2 * (60 / input.rate)

  const x = (t: number) => PAD.l + (t / tMax) * (W - PAD.l - PAD.r)
  const pMax = 45
  const yP = (p: number) => P_TOP + P_H - (Math.min(Math.max(p, 0), pMax) / pMax) * P_H
  const fMax = 1.2
  const yF = (f: number) => F_TOP + F_H / 2 - (Math.max(-fMax, Math.min(fMax, f)) / fMax) * (F_H / 2)
  const vMax = 1000
  const yV = (v: number) => V_TOP + V_H - (Math.min(Math.max(v, 0), vMax) / vMax) * V_H

  const line = (sel: (p: (typeof r.points)[number]) => number, y: (v: number) => number) =>
    r.points.map((p, i) => `${i ? 'L' : 'M'}${x(p.t).toFixed(1)},${y(sel(p)).toFixed(1)}`).join('')

  return (
    <Figure title="Asynchronien zwischen Patient und Beatmungsgerät" interactive {...props}>
      <div className="segmented">
        {SCENARIOS.map((s) => (
          <button key={s.key} type="button" className={kind === s.key ? 'is-active' : ''} onClick={() => setKind(s.key)}>
            {s.tab}
          </button>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`${scenario.name}: ${scenario.erkennen}`}>
        {[0, 15, 30, 45].map((v) => (
          <g key={v}>
            <line x1={PAD.l} x2={W - PAD.r} y1={yP(v)} y2={yP(v)} className="grid" />
            <text x={PAD.l - 8} y={yP(v) + 4} textAnchor="end" className="tick">
              {v}
            </text>
          </g>
        ))}
        <text className="axis-label" transform={`translate(14 ${P_TOP + P_H / 2}) rotate(-90)`} textAnchor="middle">
          Paw [cmH₂O]
        </text>
        <path d={line((p) => p.p, yP)} className="fig-art" />
        {kind !== 'synchron' && kind !== 'autoTrigger' ? (
          <path d={line((p) => Math.max(0, p.pmus), yP)} className="fig-dash" />
        ) : null}

        {[-1, 0, 1].map((v) => (
          <g key={v}>
            <line x1={PAD.l} x2={W - PAD.r} y1={yF(v)} y2={yF(v)} className={v === 0 ? 'fig-line' : 'grid'} />
            <text x={PAD.l - 8} y={yF(v) + 4} textAnchor="end" className="tick">
              {de(v * 60)}
            </text>
          </g>
        ))}
        <text className="axis-label" transform={`translate(14 ${F_TOP + F_H / 2}) rotate(-90)`} textAnchor="middle">
          Flow [l/min]
        </text>
        <path d={line((p) => p.flow, yF)} className="fig-ven" />

        {[0, 500, 1000].map((v) => (
          <g key={v}>
            <line x1={PAD.l} x2={W - PAD.r} y1={yV(v)} y2={yV(v)} className="grid" />
            <text x={PAD.l - 8} y={yV(v) + 4} textAnchor="end" className="tick">
              {v}
            </text>
          </g>
        ))}
        <text className="axis-label" transform={`translate(14 ${V_TOP + V_H / 2}) rotate(-90)`} textAnchor="middle">
          V [ml]
        </text>
        <path d={line((p) => p.vol, yV)} stroke="var(--fig-cond)" fill="none" strokeWidth="2" />

        {[0, 1, 2, 3, 4, 5, 6, 7, 8].filter((s) => s < tMax - 0.3).map((s) => (
          <text key={s} x={x(s)} y={H - 12} textAnchor="middle" className="tick">
            {s}
          </text>
        ))}
        <text x={W - PAD.r} y={H - 12} textAnchor="end" className="axis-label">
          t [s]
        </text>
        {kind !== 'synchron' && kind !== 'autoTrigger' ? (
          <text x={W - PAD.r} y={P_TOP + 12} textAnchor="end" className="fig-note">
            gestrichelt: Muskeldruck des Patienten
          </text>
        ) : null}
      </svg>

      <div className="readout">
        <div>
          <span className="muted small">Hübe je Anstrengungen</span>
          <strong>
            {de(r.deliveredBreaths)} je {de(r.efforts)}
          </strong>
        </div>
        <div>
          <span className="muted small">größtes Volumen eines Hubs</span>
          <strong>{de(r.maxVolume)} ml</strong>
        </div>
        <div>
          <span className="muted small">Asynchronieindex</span>
          <strong>{de(r.asynchronyIndex * 100)} %</strong>
        </div>
      </div>

      <div className="controls">
        <p className="small">
          <strong>{scenario.name}.</strong> Erkennen: {scenario.erkennen} Ursache: {scenario.ursache} Abhilfe: {scenario.abhilfe}
        </p>
        <Slider label="Compliance" value={compliance} min={15} max={70} step={1} unit="ml/cmH₂O" onChange={setCompliance} />
        <Slider label="Atemanstrengung des Patienten" value={effort} min={2} max={16} step={1} unit="cmH₂O" onChange={setEffort} />
        <p className="muted small">
          Einkompartimentmodell, volumenkontrolliert, Tidalvolumen 420 ml, PEEP 8 cmH₂O, Frequenz 18/min, Resistance 20 cmH₂O/l/s. Ein Asynchronieindex
          über 10 % gilt als häufig und ist mit längerer Beatmungsdauer verbunden.
        </p>
      </div>
    </Figure>
  )
}
