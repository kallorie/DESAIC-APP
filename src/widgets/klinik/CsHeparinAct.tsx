import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { act, protamine } from './cs'

/**
 * Antikoagulation für die EKZ: ACT-Verlauf über die Phasen der Operation,
 * abhängig von Heparindosis und Heparinempfindlichkeit, dazu die
 * rechnerische Protamindosis.
 */

const W = 620
const H = 300
const PAD = { l: 52, r: 16, t: 24, b: 50 }
const de = (v: number, d = 0) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

export default function CsHeparinAct(props: FigureProps) {
  const [dose, setDose] = useState(350)
  const [weight, setWeight] = useState(80)
  const [resistant, setResistant] = useState(false)
  const sens = resistant ? 0.7 : 1.1
  const peak = act(dose, 120, sens)
  const onBypass = Math.max(120, peak - 60)
  const ok = peak >= 480
  const protMg = protamine(dose * weight)

  const maxY = 800
  const plotW = W - PAD.l - PAD.r
  const plotH = H - PAD.t - PAD.b
  const y = (v: number) => PAD.t + plotH * (1 - v / maxY)
  const x = (t: number) => PAD.l + (t / 10) * plotW
  // Phasen auf einer Zeitachse 0–10 (ohne Maßstab)
  const pts: [number, number][] = [
    [0, 120], [1.5, 120], [2, peak], [3, peak], [7, onBypass], [7.6, onBypass], [8.4, 135], [10, 130],
  ]
  const d = pts.map(([t, v], i) => `${i ? 'L' : 'M'}${x(t)},${y(v)}`).join(' ')

  return (
    <Figure title="ACT im Verlauf der extrakorporalen Zirkulation" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`ACT nach Heparin ${dose} IE pro kg: ${de(peak)} Sekunden`}>
        {[0, 200, 400, 600, 800].map((v) => (
          <g key={v}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} className="grid" />
            <text x={PAD.l - 8} y={y(v) + 4} textAnchor="end" className="tick">{v}</text>
          </g>
        ))}
        <text className="axis-label" transform={`translate(14 ${PAD.t + plotH / 2}) rotate(-90)`} textAnchor="middle">ACT [s]</text>
        <rect x={PAD.l} y={y(800)} width={plotW} height={y(480) - y(800)} fill="var(--fig-art)" opacity="0.07" />
        <line x1={PAD.l} x2={W - PAD.r} y1={y(480)} y2={y(480)} className="fig-dash" />
        <text x={W - PAD.r - 4} y={y(480) - 6} textAnchor="end" className="fig-note">Ziel vor EKZ-Beginn &gt; 480 s</text>
        {[
          [1.75, 'Heparin'], [5, 'EKZ'], [8, 'Protamin'],
        ].map(([t, l]) => (
          <g key={l as string}>
            <line x1={x(t as number)} x2={x(t as number)} y1={PAD.t} y2={PAD.t + plotH} className="fig-dash" />
            <text x={x(t as number)} y={H - 28} textAnchor="middle" className="fig-label">{l}</text>
          </g>
        ))}
        <rect x={x(3)} y={PAD.t + plotH - 6} width={x(7.6) - x(3)} height="6" fill="var(--fig-ven)" opacity="0.5" />
        <path d={d} className="fig-art" />
        <text x={x(2.5)} y={y(peak) - 8} textAnchor="middle" className="fig-value">{de(peak)} s</text>
        <text x={PAD.l} y={H - 8} className="fig-note">Zeitachse schematisch; Nachdosierung während der EKZ nach ACT-Kontrollen alle 20–30 min</text>
      </svg>
      <div className="controls">
        <Slider label="Heparin" value={dose} min={100} max={500} step={10} unit="IE/kg" onChange={setDose} />
        <Slider label="Körpergewicht" value={weight} min={40} max={140} step={1} unit="kg" onChange={setWeight} />
        <div className="row">
          <button className={`btn ${resistant ? 'secondary' : ''}`} onClick={() => setResistant(false)}>normale Heparinantwort</button>
          <button className={`btn ${resistant ? '' : 'secondary'}`} onClick={() => setResistant(true)}>Heparinresistenz (z. B. AT-Mangel)</button>
        </div>
      </div>
      <div className="readout">
        <div>
          <span className="muted small">ACT nach Bolus</span>
          <strong>{de(peak)} s</strong>
          <span className="muted small">{ok ? 'EKZ-Beginn möglich' : resistant ? 'unzureichend: Nachinjektion, ggf. Antithrombin' : 'unzureichend: Heparin nachinjizieren'}</span>
        </div>
        <div>
          <span className="muted small">Heparin gesamt</span>
          <strong>{de(dose * weight)} IE</strong>
          <span className="muted small">Bolus über ZVK oder intrakardial</span>
        </div>
        <div>
          <span className="muted small">Protamin rechnerisch</span>
          <strong>{de(protMg)} mg</strong>
          <span className="muted small">1 mg je 100 IE, langsam über 10 min; klinisch oft weniger</span>
        </div>
      </div>
    </Figure>
  )
}
