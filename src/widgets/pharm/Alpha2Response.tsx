import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { ALPHA2_DRUGS, alpha2Response } from './models/ivanaesthetika'

/** Biphasische Kreislaufwirkung und Sedierungstiefe der α₂-Agonisten. */

const W = 720
const H = 320
const PAD = { l: 66, r: 20, t: 26, b: 92 }

export default function Alpha2Response(props: FigureProps) {
  const [rate, setRate] = useState(0.7)
  const [bolus, setBolus] = useState(false)

  const r = alpha2Response(rate, bolus)
  const plotW = W - PAD.l - PAD.r
  const plotH = H - PAD.t - PAD.b
  const clamp = (v: number) => Math.min(130, Math.max(40, v))
  const yMap = (v: number) => PAD.t + plotH - ((clamp(v) - 40) / 90) * plotH
  const ticks = [40, 60, 80, 100, 120]

  const barW = 70
  const mapX = PAD.l + plotW * 0.12
  const hrX = PAD.l + plotW * 0.34

  return (
    <Figure title="α₂-Agonisten: Kreislauf und Sedierung" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`MAP ${Math.round(r.map)} mmHg, Herzfrequenz ${Math.round(r.hr)}`}>
        {ticks.map((t) => (
          <g key={t}>
            <line className="grid" x1={PAD.l} x2={W - PAD.r} y1={yMap(t)} y2={yMap(t)} />
            <text className="tick" x={PAD.l - 8} y={yMap(t) + 4} textAnchor="end">
              {t}
            </text>
          </g>
        ))}
        <text className="axis-label" x={20} y={PAD.t + plotH / 2} transform={`rotate(-90 20 ${PAD.t + plotH / 2})`} textAnchor="middle">
          mmHg bzw. 1/min
        </text>

        <line className="fig-dash" x1={PAD.l} x2={W - PAD.r} y1={yMap(90)} y2={yMap(90)} />
        <text className="fig-note" x={PAD.l + 6} y={yMap(90) - 6}>
          Ausgangswerte: MAP 90 mmHg, Frequenz 75/min
        </text>

        <rect x={mapX} width={barW} y={yMap(r.map)} height={Math.max(2, yMap(40) - yMap(r.map))} fill="var(--fig-art)" opacity={0.8} />
        <text className="fig-label" x={mapX + barW / 2} y={yMap(r.map) - 8} textAnchor="middle">
          MAP {Math.round(r.map)}
        </text>
        <rect x={hrX} width={barW} y={yMap(r.hr)} height={Math.max(2, yMap(40) - yMap(r.hr))} fill="var(--fig-ven)" opacity={0.8} />
        <text className="fig-label" x={hrX + barW / 2} y={yMap(r.hr) - 8} textAnchor="middle">
          Frequenz {Math.round(r.hr)}
        </text>

        <g transform={`translate(${PAD.l + plotW * 0.58} ${PAD.t + 4})`}>
          <text x={0} y={0} className="fig-note">
            Sedierungstiefe
          </text>
          <text x={0} y={26} className="fig-value" style={{ fontSize: 22, fill: 'var(--brand)' }}>
            {Math.round(r.sedation * 100)} %
          </text>
          <text x={0} y={52} className="fig-note" style={{ fontSize: 10.5 }}>
            erweckbar, ohne Atemdepression
          </text>
          <text x={0} y={74} className="fig-value" style={{ fontSize: 13, fill: r.vasoconstriction ? 'var(--fig-art)' : 'var(--fig-ven)' }}>
            {r.vasoconstriction ? 'frühe Phase: Vasokonstriktion überwiegt' : 'späte Phase: Sympathikolyse überwiegt'}
          </text>
        </g>
      </svg>
      <div className="controls">
        <Slider label="Dosisrate (Anteil der Höchstdosis)" value={rate} min={0.1} max={1.5} step={0.1} format={(v) => v.toFixed(1).replace('.', ',')} onChange={setRate} />
        <div className="chips row">
          <button type="button" className={`chip ${bolus ? 'on' : ''}`} onClick={() => setBolus(true)}>
            mit Bolus
          </button>
          <button type="button" className={`chip ${bolus ? '' : 'on'}`} onClick={() => setBolus(false)}>
            ohne Bolus
          </button>
        </div>
        <ul className="muted small">
          {ALPHA2_DRUGS.map((d) => (
            <li key={d.id}>
              <strong>{d.label}</strong>: Selektivität α₂:α₁ etwa {d.selectivity}:1, Halbwertszeit {Math.round(d.halfLife / 60)} h, {d.dose}. {d.note}.
            </li>
          ))}
        </ul>
      </div>
      <p className="muted small">
        Modellhafte Darstellung der bekannten Richtung, keine Dosis-Wirkungs-Kurve. Sie erklärt, warum ein Bolus den Druck zunächst
        steigen lässt und warum die Bradykardie die dosislimitierende Wirkung bleibt.
      </p>
    </Figure>
  )
}
