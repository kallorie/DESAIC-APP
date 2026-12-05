import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { o2ContentWithCo, pulseOximeterReading } from './tr'

/**
 * Sauerstoffgehalt bei Kohlenmonoxidvergiftung im Vergleich mit einer gleich
 * großen Anämie: CO senkt die Transportkapazität und verschiebt die
 * Bindungskurve des restlichen Hämoglobins nach links, sodass weniger
 * Sauerstoff im Gewebe abgegeben wird.
 */

const W = 600
const H = 320
const PAD = { l: 56, r: 24, t: 24, b: 50 }
const XMAX = 100
const YMAX = 21
const HB = 15

const de = (v: number, d = 1) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

export default function TrCoHb(props: FigureProps) {
  const [coPct, setCoPct] = useState(40)
  const f = coPct / 100
  const plotW = W - PAD.l - PAD.r
  const plotH = H - PAD.t - PAD.b
  const x = (p: number) => PAD.l + (p / XMAX) * plotW
  const y = (c: number) => PAD.t + plotH - (c / YMAX) * plotH
  const path = (fn: (p: number) => number) => {
    let d = ''
    for (let p = 0; p <= XMAX; p += 1) d += `${p === 0 ? 'M' : 'L'}${x(p).toFixed(1)},${y(fn(p)).toFixed(1)}`
    return d
  }
  const normal = (p: number) => o2ContentWithCo(p, HB, 0)
  const anemia = (p: number) => o2ContentWithCo(p, HB * (1 - f), 0)
  const co = (p: number) => o2ContentWithCo(p, HB, f)
  const releaseCo = co(100) - co(26)
  const releaseAn = anemia(100) - anemia(26)
  const spo2 = pulseOximeterReading(100, f)

  return (
    <Figure title="Sauerstoffgehalt bei CO-Vergiftung und Anämie" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`CO-Hb ${coPct} Prozent`}>
        {[0, 5, 10, 15, 20].map((v) => (
          <g key={v}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} className="grid" />
            <text x={PAD.l - 8} y={y(v) + 4} textAnchor="end" className="tick">
              {v}
            </text>
          </g>
        ))}
        {[0, 20, 40, 60, 80, 100].map((p) => (
          <text key={p} x={x(p)} y={H - PAD.b + 18} textAnchor="middle" className="tick">
            {p}
          </text>
        ))}
        <text x={PAD.l + plotW / 2} y={H - 10} textAnchor="middle" className="axis-label">
          PO₂ [mmHg]
        </text>
        <text className="axis-label" transform={`translate(16 ${PAD.t + plotH / 2}) rotate(-90)`} textAnchor="middle">
          O₂-Gehalt [ml/dl]
        </text>
        <line x1={x(26)} x2={x(26)} y1={PAD.t} y2={PAD.t + plotH} className="fig-dash" />
        <text x={x(26) + 4} y={PAD.t + plotH - 6} className="fig-note">
          P50 normal
        </text>
        <path d={path(normal)} className="fig-dash" />
        <path d={path(anemia)} className="fig-ven" />
        <path d={path(co)} className="fig-art" />
        <text x={x(100) - 4} y={y(normal(100)) - 6} textAnchor="end" className="fig-note">
          normal, Hb 15 g/dl
        </text>
        <text x={x(100) - 4} y={y(anemia(100)) + 16} textAnchor="end" className="fig-label" style={{ fill: 'var(--fig-ven)' }}>
          Anämie Hb {de(HB * (1 - f))} g/dl
        </text>
        <text x={x(60)} y={y(co(60)) - 8} textAnchor="middle" className="fig-label" style={{ fill: 'var(--fig-art)' }}>
          CO-Hb {coPct} %
        </text>
      </svg>
      <div className="readout">
        <div>
          <span className="muted small">abgebbar (100 → 26 mmHg) bei CO</span>
          <strong>{de(releaseCo)} ml/dl</strong>
        </div>
        <div>
          <span className="muted small">bei gleich großer Anämie</span>
          <strong>{de(releaseAn)} ml/dl</strong>
        </div>
        <div>
          <span className="muted small">Pulsoxymeter zeigt</span>
          <strong>{de(spo2 * 100, 0)} %</strong>
        </div>
      </div>
      <div className="controls">
        <Slider label="CO-Hämoglobin" value={coPct} min={0} max={70} step={1} unit="%" onChange={setCoPct} />
        <p className="muted small">
          Modell mit Linksverschiebung proportional zum CO-Hb-Anteil. Die Zwei-Wellenlängen-Pulsoxymetrie wertet CO-Hb als O₂-Hb; die
          Diagnose erfordert CO-Oxymetrie. Die Halbwertszeit von CO-Hb beträgt unter Raumluft etwa 4–5 h, unter FiO₂ 1,0 etwa 60–90 min.
        </p>
      </div>
    </Figure>
  )
}
