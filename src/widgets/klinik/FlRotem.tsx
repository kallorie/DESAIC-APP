import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { interpretRotem, NORMAL_COAG, rotem, ROTEM_LIMITS, type Assay, type CoagState } from './fl'

/**
 * Interaktives Thrombelastogramm nach dem Muster der ROTEM-Darstellung:
 * EXTEM mit FIBTEM (links) und INTEM mit HEPTEM (rechts). Die Kurven folgen
 * einem vereinfachten Modell aus Fibrinogen, Thrombozyten, Faktorenaktivität,
 * Fibrinolyse und Heparinwirkung.
 */

const W = 680
const H = 300
const PANEL_W = 300
const PANEL_H = 200
const TOP = 40
const T_MAX = 60
const A_MAX = 80

const de = (v: number, d = 0) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

const PRESETS: { label: string; s: CoagState }[] = [
  { label: 'normal', s: NORMAL_COAG },
  { label: 'Verdünnung', s: { fibrinogen: 1.1, platelets: 90, factors: 0.55, lysis: 0, heparin: 0 } },
  { label: 'Trauma mit Hyperfibrinolyse', s: { fibrinogen: 1.2, platelets: 160, factors: 0.75, lysis: 0.85, heparin: 0 } },
  { label: 'Heparinrest', s: { ...NORMAL_COAG, heparin: 0.6 } },
]

function Panel({ x0, a, b, s, labelA, labelB }: { x0: number; a: Assay; b: Assay; s: CoagState; labelA: string; labelB: string }) {
  const tx = (t: number) => x0 + (t / T_MAX) * PANEL_W
  const mid = TOP + PANEL_H / 2
  const ay = (amp: number) => (amp / A_MAX) * (PANEL_H / 2) * 2
  const shape = (assay: Assay) => {
    const r = rotem(assay, s)
    let top = ''
    let bot = ''
    for (let t = 0; t <= T_MAX; t += 0.5) {
      const h = ay(r.amplitude(t)) / 2
      top += `${t === 0 ? 'M' : 'L'}${tx(t).toFixed(1)},${(mid - h).toFixed(1)}`
      bot = `L${tx(t).toFixed(1)},${(mid + h).toFixed(1)}` + bot
    }
    return top + bot + 'Z'
  }
  return (
    <g>
      <rect x={x0} y={TOP} width={PANEL_W} height={PANEL_H} fill="var(--surface)" stroke="var(--fig-line)" strokeWidth="1" />
      {[10, 20, 30, 40, 50].map((t) => (
        <line key={t} x1={tx(t)} x2={tx(t)} y1={TOP} y2={TOP + PANEL_H} className="grid" />
      ))}
      {[20, 40, 60].map((a2) => (
        <g key={a2}>
          <line x1={x0} x2={x0 + PANEL_W} y1={mid - ay(a2) / 2} y2={mid - ay(a2) / 2} className="grid" />
          <line x1={x0} x2={x0 + PANEL_W} y1={mid + ay(a2) / 2} y2={mid + ay(a2) / 2} className="grid" />
          <text x={x0 - 4} y={mid - ay(a2) / 2 + 4} textAnchor="end" className="tick">
            {a2}
          </text>
        </g>
      ))}
      <line x1={x0} x2={x0 + PANEL_W} y1={mid} y2={mid} className="fig-line" />
      <path d={shape(a)} fill="var(--fig-art)" fillOpacity={0.25} stroke="var(--fig-art)" strokeWidth="1.8" />
      <path d={shape(b)} fill="var(--fig-ven)" fillOpacity={0.3} stroke="var(--fig-ven)" strokeWidth="1.8" />
      {[0, 20, 40, 60].map((t) => (
        <text key={t} x={tx(t)} y={TOP + PANEL_H + 16} textAnchor="middle" className="tick">
          {t}
        </text>
      ))}
      <text x={x0} y={TOP - 10} className="fig-label" style={{ fill: 'var(--fig-art)' }}>
        {labelA}
      </text>
      <text x={x0 + 70} y={TOP - 10} className="fig-label" style={{ fill: 'var(--fig-ven)' }}>
        {labelB}
      </text>
    </g>
  )
}

export default function FlRotem(props: FigureProps) {
  const [s, setS] = useState<CoagState>(NORMAL_COAG)
  const set = (k: keyof CoagState) => (v: number) => setS({ ...s, [k]: v })
  const res = (['EXTEM', 'FIBTEM', 'INTEM', 'HEPTEM'] as Assay[]).map((a) => ({ a, r: rotem(a, s) }))
  const hints = interpretRotem(s)
  const flag = (a: Assay, k: 'ct' | 'a10' | 'ml', v: number) => {
    if (k === 'ml') return v > ROTEM_LIMITS.mlMax
    if (k === 'ct') return a === 'EXTEM' || a === 'FIBTEM' ? a === 'EXTEM' && v > ROTEM_LIMITS.extemCtMax : v > ROTEM_LIMITS.intemCtMax
    if (a === 'FIBTEM') return v < ROTEM_LIMITS.fibtemA10Min
    return v < ROTEM_LIMITS.extemA10Min
  }

  return (
    <Figure title="Viskoelastische Gerinnungsdiagnostik (ROTEM-Modell)" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Thrombelastogramm: ${hints.join(' ')}`}>
        <Panel x0={50} a="EXTEM" b="FIBTEM" s={s} labelA="EXTEM" labelB="FIBTEM" />
        <Panel x0={370} a="INTEM" b="HEPTEM" s={s} labelA="INTEM" labelB="HEPTEM" />
        <text x={W / 2} y={H - 18} textAnchor="middle" className="axis-label">
          Zeit nach Teststart [min] · Amplitude [mm]
        </text>
      </svg>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Test</th>
              <th>CT [s]</th>
              <th>A10 [mm]</th>
              <th>MCF [mm]</th>
              <th>ML [%]</th>
            </tr>
          </thead>
          <tbody>
            {res.map(({ a, r }) => (
              <tr key={a}>
                <td>{a}</td>
                <td style={flag(a, 'ct', r.ct) ? { color: 'var(--fig-art)', fontWeight: 700 } : undefined}>{de(r.ct)}</td>
                <td style={flag(a, 'a10', r.a10) ? { color: 'var(--fig-art)', fontWeight: 700 } : undefined}>{de(r.a10)}</td>
                <td>{de(r.mcf)}</td>
                <td style={flag(a, 'ml', r.ml) ? { color: 'var(--fig-art)', fontWeight: 700 } : undefined}>{de(r.ml)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="controls">
        <div className="row">
          {PRESETS.map((p) => (
            <button key={p.label} className="btn small secondary" onClick={() => setS(p.s)}>
              {p.label}
            </button>
          ))}
        </div>
        <Slider label="Fibrinogen" value={s.fibrinogen} min={0.4} max={5} step={0.1} unit="g/l" format={(v) => de(v, 1)} onChange={set('fibrinogen')} />
        <Slider label="Thrombozyten" value={s.platelets} min={10} max={400} step={5} unit="/nl" onChange={set('platelets')} />
        <Slider label="Faktorenaktivität" value={s.factors * 100} min={15} max={120} step={5} unit="%" onChange={(v) => set('factors')(v / 100)} />
        <Slider label="Hyperfibrinolyse" value={s.lysis * 100} min={0} max={100} step={5} unit="%" onChange={(v) => set('lysis')(v / 100)} />
        <Slider label="Heparinwirkung" value={s.heparin * 100} min={0} max={100} step={5} unit="%" onChange={(v) => set('heparin')(v / 100)} />
        <ul className="small">
          {hints.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
        <p className="muted small">
          Modell zur Veranschaulichung. Referenzbereiche und Grenzwerte sind geräte- und reagenzspezifisch; die Messung erfolgt bei 37 °C
          und rekalzifiziert, Hypothermie und Hypokalzämie werden daher nicht abgebildet.
        </p>
      </div>
    </Figure>
  )
}
