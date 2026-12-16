import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { de } from '../physio/lib/scale'
import { classifyQtc, qtc } from './models/befund'

/** Frequenzkorrektur der QT-Zeit nach Bazett und Fridericia im Vergleich. */

const W = 640
const H = 260
const L = 56
const R = 20
const T = 16
const B = 42
const sx = (hr: number) => L + ((hr - 40) / 110) * (W - L - R)
const sy = (ms: number) => T + ((600 - ms) / 260) * (H - T - B)

export default function BfQtc(props: FigureProps) {
  const [qt, setQt] = useState(380)
  const [hr, setHr] = useState(95)
  const [female, setFemale] = useState(false)
  const r = qtc(qt, hr)
  const curve = (f: 'bazett' | 'fridericia') =>
    Array.from({ length: 56 }, (_, i) => 40 + i * 2)
      .map((h, i) => `${i ? 'L' : 'M'}${sx(h).toFixed(1)},${sy(Math.min(600, Math.max(340, qtc(qt, h)[f]))).toFixed(1)}`)
      .join('')
  const limit = female ? 460 : 450
  return (
    <Figure title="QT-Zeit und Frequenzkorrektur" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`QTc nach Bazett ${Math.round(r.bazett)} ms`}>
        <rect x={L} y={sy(600)} width={W - L - R} height={sy(500) - sy(600)} fill="color-mix(in srgb, var(--fig-art) 10%, transparent)" />
        <line x1={L} x2={W - R} y1={sy(limit)} y2={sy(limit)} className="fig-dash" />
        <text x={W - R - 4} y={sy(limit) - 5} textAnchor="end" className="fig-note">
          obere Normgrenze {limit} ms
        </text>
        <text x={W - R - 4} y={sy(500) - 5} textAnchor="end" className="fig-note">
          über 500 ms: hohes Torsade-Risiko
        </text>
        <line x1={L} x2={W - R} y1={H - B} y2={H - B} className="fig-line" />
        <line x1={L} x2={L} y1={T} y2={H - B} className="fig-line" />
        {[60, 80, 100, 120, 140].map((h) => (
          <text key={h} x={sx(h)} y={H - B + 16} textAnchor="middle" className="tick">
            {h}
          </text>
        ))}
        {[350, 400, 450, 500, 550, 600].map((m) => (
          <text key={m} x={L - 6} y={sy(m) + 4} textAnchor="end" className="tick">
            {m}
          </text>
        ))}
        <text x={(L + W - R) / 2} y={H - 6} textAnchor="middle" className="axis-label">
          Herzfrequenz [/min]
        </text>
        <text x={14} y={(T + H - B) / 2} transform={`rotate(-90 14 ${(T + H - B) / 2})`} textAnchor="middle" className="axis-label">
          QTc [ms]
        </text>
        <path d={curve('bazett')} className="fig-art" />
        <path d={curve('fridericia')} className="fig-ven" />
        <circle cx={sx(hr)} cy={sy(Math.min(600, Math.max(340, r.bazett)))} r={5} fill="var(--fig-art)" />
        <circle cx={sx(hr)} cy={sy(Math.min(600, Math.max(340, r.fridericia)))} r={5} fill="var(--fig-ven)" />
        <text x={sx(146)} y={sy(Math.min(590, qtc(qt, 146).bazett)) - 6} textAnchor="end" className="fig-note">
          Bazett
        </text>
        <text x={sx(146)} y={sy(Math.min(590, qtc(qt, 146).fridericia)) + 14} textAnchor="end" className="fig-note">
          Fridericia
        </text>
      </svg>
      <div className="readout">
        <div>
          <span>QTc nach Bazett</span>
          <strong>{de(r.bazett)} ms</strong>
          <span>{classifyQtc(r.bazett, female)}</span>
        </div>
        <div>
          <span>QTc nach Fridericia</span>
          <strong>{de(r.fridericia)} ms</strong>
          <span>{classifyQtc(r.fridericia, female)}</span>
        </div>
        <div>
          <span>RR-Intervall</span>
          <strong>{de(r.rr, 2)} s</strong>
        </div>
      </div>
      <div className="controls">
        <Slider label="Gemessene QT-Zeit" min={300} max={520} step={5} value={qt} onChange={setQt} format={(v) => `${v} ms`} />
        <Slider label="Herzfrequenz" min={40} max={150} step={1} value={hr} onChange={setHr} format={(v) => `${v}/min`} />
        <div className="chips row">
          <button type="button" className={`chip ${!female ? 'on' : ''}`} onClick={() => setFemale(false)}>
            Mann
          </button>
          <button type="button" className={`chip ${female ? 'on' : ''}`} onClick={() => setFemale(true)}>
            Frau
          </button>
        </div>
        <p className="muted small">
          Bazett teilt durch die Quadratwurzel, Fridericia durch die Kubikwurzel des RR-Intervalls in Sekunden. Bei Tachykardie überkorrigiert
          Bazett und täuscht eine Verlängerung vor; Fridericia ist dort genauer.
        </p>
      </div>
    </Figure>
  )
}
