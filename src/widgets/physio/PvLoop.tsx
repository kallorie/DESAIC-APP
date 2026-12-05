import Figure, { type FigureProps } from '../../components/Figure'
import { useState } from 'react'
import Slider from '../Slider'
import { edPressure, esPressure, pvLoop, V0, type VentricleInput } from './models/cardio'

const W = 560
const H = 360
const PAD = { l: 52, r: 14, t: 14, b: 44 }
const MAX_V = 200
const MAX_P = 160

const de = (v: number, d = 0) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

const NORMAL: VentricleInput = { edv: 120, ees: 2.5, ea: 1.6, hr: 70 }

/** Interaktive Druck-Volumen-Schleife: Vorlast, Nachlast, Kontraktilität und Frequenz. */
export default function PvLoop(props: FigureProps) {
  const [edv, setEdv] = useState(NORMAL.edv)
  const [ees, setEes] = useState(NORMAL.ees)
  const [ea, setEa] = useState(NORMAL.ea)
  const [hr, setHr] = useState(NORMAL.hr)
  const [showNormal, setShowNormal] = useState(true)

  const x = (v: number) => PAD.l + (v / MAX_V) * (W - PAD.l - PAD.r)
  const y = (p: number) => H - PAD.b - (p / MAX_P) * (H - PAD.t - PAD.b)

  const loop = pvLoop({ edv, ees, ea, hr })
  const ref = pvLoop(NORMAL)

  /** Schleife: Füllung entlang der EDPVR, isovolumetrische Anspannung, Austreibung, Entspannung. */
  function loopPath(r: ReturnType<typeof pvLoop>, e: number) {
    const open = Math.max(r.ped, r.pes * 0.75) // Aortenklappe öffnet etwa beim diastolischen Aortendruck
    let d = `M${x(r.esv)},${y(0.5)}`
    for (let v = r.esv; v <= r.edv; v += 2) d += `L${x(v)},${y(edPressure(v))}`
    d += `L${x(r.edv)},${y(r.ped)}`
    d += `L${x(r.edv)},${y(open)}` // isovolumetrische Kontraktion
    d += `L${x(r.edv - r.sv * 0.45)},${y(r.pes * 1.04)}` // Austreibung, Druckgipfel
    d += `L${x(r.esv)},${y(r.pes)}`
    d += `L${x(r.esv)},${y(0.5)}Z` // isovolumetrische Relaxation
    void e
    return d
  }

  // Die ESPVR endet dort, wo sie den Rand des Diagramms verlässt: sonst stimmte ihre Steigung nicht.
  const espvrEndV = Math.min(MAX_V, V0 + MAX_P / ees)
  const espvrPath = `M${x(V0)},${y(0)}L${x(espvrEndV)},${y(esPressure(espvrEndV, ees))}`
  let edpvrPath = ''
  for (let v = 0; v <= MAX_V; v += 4) edpvrPath += `${v === 0 ? 'M' : 'L'}${x(v)},${y(Math.min(MAX_P, edPressure(v)))}`

  const reset = () => {
    setEdv(NORMAL.edv)
    setEes(NORMAL.ees)
    setEa(NORMAL.ea)
    setHr(NORMAL.hr)
  }

  return (
    <Figure title="Druck-Volumen-Schleife" interactive {...props}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="chart"
        role="img"
        aria-label={`Druck-Volumen-Schleife, Schlagvolumen ${de(loop.sv)} Milliliter, Auswurffraktion ${de(loop.ef * 100)} Prozent`}
      >
        {[0, 40, 80, 120, 160].map((p) => (
          <g key={p}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(p)} y2={y(p)} className="grid" />
            <text x={PAD.l - 8} y={y(p) + 4} textAnchor="end" className="tick">{p}</text>
          </g>
        ))}
        {[0, 50, 100, 150, 200].map((v) => (
          <g key={v}>
            <line x1={x(v)} x2={x(v)} y1={PAD.t} y2={H - PAD.b} className="grid" />
            <text x={x(v)} y={H - PAD.b + 18} textAnchor="middle" className="tick">{v}</text>
          </g>
        ))}
        <text x={(W + PAD.l) / 2} y={H - 6} textAnchor="middle" className="axis-label">Volumen (ml)</text>
        <text x={14} y={(H - PAD.b) / 2} textAnchor="middle" className="axis-label" transform={`rotate(-90 14 ${(H - PAD.b) / 2})`}>
          Druck (mmHg)
        </text>

        <path d={espvrPath} className="espvr" />
        <path d={edpvrPath} className="edpvr" />
        {showNormal && <path d={loopPath(ref, NORMAL.ees)} className="loop-ref" />}
        <path d={loopPath(loop, ees)} className="loop" />

        <text x={x(espvrEndV) + (espvrEndV > MAX_V - 30 ? -4 : 4)} y={y(esPressure(espvrEndV, ees)) + 14} textAnchor={espvrEndV > MAX_V - 30 ? 'end' : 'start'} className="tick">
          ESPVR
        </text>
        <text x={x(MAX_V) - 4} y={y(Math.min(MAX_P - 4, edPressure(MAX_V))) - 6} textAnchor="end" className="tick">
          EDPVR
        </text>
      </svg>

      <div className="readout">
        <div>
          <span className="muted small">Schlagvolumen</span>
          <strong>{de(loop.sv)} ml</strong>
          <span className="muted small">normal 70 ml</span>
        </div>
        <div>
          <span className="muted small">Auswurffraktion</span>
          <strong className={loop.ef < 0.4 ? 'right' : ''}>{de(loop.ef * 100)} %</strong>
          <span className="muted small">normal über 55 %</span>
        </div>
        <div>
          <span className="muted small">Herzzeitvolumen</span>
          <strong>{de(loop.co, 1)} l/min</strong>
          <span className="muted small">bei {de(hr)}/min</span>
        </div>
        <div>
          <span className="muted small">Druck-Frequenz-Produkt</span>
          <strong>{de(loop.ratePressureProduct)}</strong>
          <span className="muted small">O₂-Verbrauch des Myokards</span>
        </div>
      </div>

      <div className="controls">
        <Slider label="Vorlast: enddiastolisches Volumen" value={edv} min={60} max={200} step={1} unit="ml" onChange={setEdv} />
        <Slider
          label="Kontraktilität: Ees"
          value={ees}
          min={0.5}
          max={5}
          step={0.1}
          unit="mmHg/ml"
          format={(v) => de(v, 1)}
          onChange={setEes}
        />
        <Slider
          label="Nachlast: arterielle Elastance Ea"
          value={ea}
          min={0.5}
          max={5}
          step={0.1}
          unit="mmHg/ml"
          format={(v) => de(v, 1)}
          onChange={setEa}
        />
        <Slider label="Herzfrequenz" value={hr} min={40} max={160} step={1} unit="/min" onChange={setHr} />
        <div className="row">
          <label className="check">
            <input type="checkbox" checked={showNormal} onChange={(e) => setShowNormal(e.target.checked)} /> Normalschleife einblenden
          </label>
          <button className="btn small secondary" onClick={reset}>Normalwerte</button>
        </div>
      </div>
      <p className="muted small">
        Vereinfachtes Modell: Der Arbeitspunkt am Ende der Systole liegt dort, wo die endsystolische Druck-Volumen-Beziehung (ESPVR, Maß der
        Kontraktilität) auf die Nachlast trifft. Die Fläche der Schleife entspricht der Schlagarbeit, hier {de(loop.strokeWork / 1000, 1)} ·10³
        mmHg·ml.
      </p>
    </Figure>
  )
}
