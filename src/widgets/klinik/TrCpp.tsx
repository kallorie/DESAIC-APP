import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { cpp } from './tr'

/**
 * Zerebraler Perfusionsdruck und Autoregulation: Bei intakter Autoregulation
 * bleibt die Hirndurchblutung zwischen etwa 50 und 150 mmHg konstant; nach
 * schwerem SHT ist sie häufig aufgehoben und die Durchblutung folgt dem Druck.
 */

const W = 600
const H = 320
const PAD = { l: 56, r: 20, t: 30, b: 50 }
const XMAX = 160
const YMAX = 100

const de = (v: number, d = 0) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

/** Hirndurchblutung [ml/100 g/min] in Abhängigkeit vom CPP. */
function cbf(p: number, intact: boolean) {
  if (!intact) return Math.max(0, Math.min(95, (p / 70) * 50))
  if (p < 50) return Math.max(0, (p / 50) * 50)
  if (p <= 150) return 50
  return 50 + (p - 150) * 1.6
}

export default function TrCpp(props: FigureProps) {
  const [map, setMap] = useState(85)
  const [icp, setIcp] = useState(25)
  const [cvp, setCvp] = useState(8)
  const [intact, setIntact] = useState(false)
  const plotW = W - PAD.l - PAD.r
  const plotH = H - PAD.t - PAD.b
  const x = (v: number) => PAD.l + (v / XMAX) * plotW
  const y = (v: number) => PAD.t + plotH - (v / YMAX) * plotH
  const path = (ok: boolean) => {
    let d = ''
    for (let p = 0; p <= XMAX; p += 1) d += `${p === 0 ? 'M' : 'L'}${x(p).toFixed(1)},${y(cbf(p, ok)).toFixed(1)}`
    return d
  }
  const c = cpp(map, icp, cvp)
  const flow = cbf(Math.max(0, c), intact)
  const verdict =
    icp > 22
      ? 'ICP über 22 mmHg: Hirndrucktherapie (Oberkörper 30°, Normokapnie, Osmotherapie, Entlastung)'
      : c < 60
        ? 'CPP unter 60 mmHg: Ischämiegefahr, MAP anheben'
        : c > 70
          ? 'CPP über 70 mmHg: kein Zusatznutzen, Risiko ARDS durch Vasopressoren und Volumen'
          : 'CPP im Zielbereich 60–70 mmHg'

  return (
    <Figure title="Zerebraler Perfusionsdruck und Autoregulation" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`CPP ${de(c)} mmHg`}>
        <rect x={x(60)} y={PAD.t} width={x(70) - x(60)} height={plotH} fill="var(--fig-ven)" opacity={0.15} />
        <text x={x(65)} y={PAD.t - 8} textAnchor="middle" className="fig-note">
          Ziel 60–70
        </text>
        {[0, 25, 50, 75, 100].map((v) => (
          <g key={v}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} className="grid" />
            <text x={PAD.l - 8} y={y(v) + 4} textAnchor="end" className="tick">
              {v}
            </text>
          </g>
        ))}
        {[0, 40, 80, 120, 160].map((v) => (
          <text key={v} x={x(v)} y={H - PAD.b + 18} textAnchor="middle" className="tick">
            {v}
          </text>
        ))}
        <text x={PAD.l + plotW / 2} y={H - 10} textAnchor="middle" className="axis-label">
          zerebraler Perfusionsdruck [mmHg]
        </text>
        <text className="axis-label" transform={`translate(16 ${PAD.t + plotH / 2}) rotate(-90)`} textAnchor="middle">
          Hirndurchblutung [ml/100 g/min]
        </text>
        <path d={path(!intact)} className="fig-dash" />
        <path d={path(intact)} className="fig-art" />
        <text x={x(110)} y={y(cbf(110, intact)) - 8} textAnchor="middle" className="fig-label">
          {intact ? 'Autoregulation intakt' : 'druckpassiv nach SHT'}
        </text>
        {c > 0 && c <= XMAX && (
          <g>
            <line x1={x(c)} x2={x(c)} y1={PAD.t} y2={PAD.t + plotH} stroke="var(--fig-line)" strokeWidth="1.5" />
            <circle cx={x(c)} cy={y(flow)} r={5} fill="var(--fig-art)" />
          </g>
        )}
      </svg>
      <div className="readout">
        <div>
          <span className="muted small">CPP = MAP − max(ICP, ZVD)</span>
          <strong>{de(c)} mmHg</strong>
        </div>
      </div>
      <div className="controls">
        <Slider label="Mittlerer arterieller Druck" value={map} min={40} max={130} step={1} unit="mmHg" onChange={setMap} />
        <Slider label="Intrakranieller Druck" value={icp} min={0} max={50} step={1} unit="mmHg" onChange={setIcp} />
        <Slider label="Zentralvenöser Druck" value={cvp} min={0} max={25} step={1} unit="mmHg" onChange={setCvp} />
        <div className="row">
          <button className={`btn small ${intact ? '' : 'secondary'}`} onClick={() => setIntact(!intact)} aria-pressed={intact}>
            Autoregulation intakt
          </button>
        </div>
        <p className="muted small">{verdict}</p>
      </div>
    </Figure>
  )
}
