import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { excretedGlucose, filteredGlucose, glucoseThreshold, medullaryOsmolality, reabsorbedGlucose } from './models/renal'

/**
 * Zwei Stoffe, an denen sich der tubuläre Transport zeigen lässt:
 * Harnstoff, der über das Sammelrohr rezirkuliert und die Markhypertonie
 * zur Hälfte trägt, und Glukose, deren Rückresorption sättigbar ist.
 */

const W = 780
const H = 364
const de = (v: number, d = 1) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

function UreaView({ adh }: { adh: number }) {
  const m = medullaryOsmolality(adh)
  const PAD = { l: 92, r: 300, t: 54, b: 44 }
  const x = (v: number) => PAD.l + (v / 1400) * (W - PAD.l - PAD.r)
  const rows = [
    { label: 'Rinde', depth: 0 },
    { label: 'äußeres Mark', depth: 0.5 },
    { label: 'Papillenspitze', depth: 1 },
  ]
  return (
    <>
      <text x={PAD.l} y={PAD.t - 16} className="fig-note">
        Osmolalität des Interstitiums (mosmol/kg)
      </text>
      {rows.map((r, i) => {
        const y = PAD.t + i * 86
        const nacl = 300 + (m.nacl - 300) * r.depth
        const urea = m.urea * r.depth
        return (
          <g key={r.label}>
            <text x={PAD.l - 12} y={y + 18} textAnchor="end" className="fig-label">
              {r.label}
            </text>
            <rect x={PAD.l} y={y} width={x(nacl) - PAD.l} height={26} fill="var(--fig-ven)" fillOpacity="0.4" stroke="var(--fig-line)" strokeWidth="1" />
            <rect
              x={x(nacl)}
              y={y}
              width={x(urea) - PAD.l}
              height={26}
              fill="var(--fig-cond)"
              fillOpacity="0.45"
              stroke="var(--fig-line)"
              strokeWidth="1"
            />
            <text x={x(nacl + urea) + 10} y={y + 18} className="fig-value">
              {de(nacl + urea, 0)}
            </text>
            <text x={PAD.l + 8} y={y + 44} className="fig-note">
              NaCl {de(nacl, 0)} · Harnstoff {de(urea, 0)}
            </text>
          </g>
        )
      })}
      <text x={W - PAD.r + 36} y={PAD.t + 4} className="fig-label">
        Weg des Harnstoffs
      </text>
      <text x={W - PAD.r + 36} y={PAD.t + 26} className="fig-note">
        frei filtriert, im proximalen Tubulus
      </text>
      <text x={W - PAD.r + 36} y={PAD.t + 44} className="fig-note">
        zu 40 bis 50 % mit dem Wasser zurück
      </text>
      <text x={W - PAD.r + 36} y={PAD.t + 72} className="fig-note">
        im Sammelrohr unter ADH durchlässig:
      </text>
      <text x={W - PAD.r + 36} y={PAD.t + 90} className="fig-note">
        Harnstoff tritt ins innere Mark über
      </text>
      <text x={W - PAD.r + 36} y={PAD.t + 118} className="fig-note">
        und gelangt über die Vasa recta und
      </text>
      <text x={W - PAD.r + 36} y={PAD.t + 136} className="fig-note">
        die dünne Henle-Schleife zurück
      </text>
      <text x={W - PAD.r + 36} y={PAD.t + 164} className="fig-value">
        Rezirkulation
      </text>
      <text x={PAD.l} y={H - 14} className="fig-note">
        Näherung: Ohne ADH bleibt die Markosmolalität bei etwa 300 mosmol/kg, unter maximaler Wirkung erreicht sie 1200 mosmol/kg.
      </text>
    </>
  )
}

function GlucoseView({ plasma, gfr }: { plasma: number; gfr: number }) {
  const PAD = { l: 76, r: 232, t: 42, b: 56 }
  const xMax = 30
  const yMax = 3.5
  const x = (v: number) => PAD.l + (v / xMax) * (W - PAD.l - PAD.r)
  const y = (v: number) => H - PAD.b - (v / yMax) * (H - PAD.t - PAD.b)

  const path = (f: (p: number) => number) => {
    const pts: string[] = []
    for (let p = 0; p <= xMax + 0.001; p += 0.5) pts.push(`${x(p)},${y(f(p))}`)
    return `M ${pts.join(' L ')}`
  }

  const exc = excretedGlucose(filteredGlucose(gfr, plasma))
  const threshold = glucoseThreshold(gfr)

  return (
    <>
      <line x1={PAD.l} x2={W - PAD.r} y1={H - PAD.b} y2={H - PAD.b} stroke="var(--fig-line)" strokeWidth="1.4" />
      <line x1={PAD.l} x2={PAD.l} y1={PAD.t} y2={H - PAD.b} stroke="var(--fig-line)" strokeWidth="1.4" />
      {[0, 10, 20, 30].map((v) => (
        <g key={v}>
          <line x1={x(v)} x2={x(v)} y1={H - PAD.b} y2={H - PAD.b + 5} stroke="var(--fig-line)" strokeWidth="1" />
          <text x={x(v)} y={H - PAD.b + 20} textAnchor="middle" className="fig-note">
            {v}
          </text>
        </g>
      ))}
      {[0, 1, 2, 3].map((v) => (
        <g key={v}>
          <line x1={PAD.l - 5} x2={PAD.l} y1={y(v)} y2={y(v)} stroke="var(--fig-line)" strokeWidth="1" />
          <text x={PAD.l - 10} y={y(v) + 4} textAnchor="end" className="fig-note">
            {v}
          </text>
        </g>
      ))}
      <text x={PAD.l} y={PAD.t - 16} className="fig-note">
        mmol/min
      </text>
      <text x={PAD.l + 76} y={PAD.t - 16} className="fig-note">
        Näherung: maximale Rückresorption 2,08 mmol/min (etwa 375 mg/min)
      </text>
      <text x={(PAD.l + W - PAD.r) / 2} y={H - PAD.b + 42} textAnchor="middle" className="fig-note">
        Plasmaglukose (mmol/l)
      </text>

      <path d={path((p) => filteredGlucose(gfr, p))} className="fig-line" strokeWidth="1.6" strokeDasharray="5 4" />
      <path d={path((p) => reabsorbedGlucose(filteredGlucose(gfr, p)))} className="fig-ven" strokeWidth="2.2" />
      <path d={path((p) => excretedGlucose(filteredGlucose(gfr, p)))} className="fig-art" strokeWidth="2.2" />

      <line x1={x(threshold)} x2={x(threshold)} y1={PAD.t} y2={H - PAD.b} stroke="var(--fig-line)" strokeWidth="1" strokeDasharray="3 3" />
      <text x={x(threshold) + 6} y={PAD.t + 14} className="fig-value">
        Schwelle {de(threshold)} mmol/l
      </text>
      <circle cx={x(plasma)} cy={y(exc)} r="5" fill="var(--fig-art)" />

      <line x1={W - PAD.r + 28} x2={W - PAD.r + 58} y1={PAD.t + 6} y2={PAD.t + 6} className="fig-line" strokeWidth="1.6" strokeDasharray="5 4" />
      <text x={W - PAD.r + 66} y={PAD.t + 10} className="fig-note">
        filtriert
      </text>
      <line x1={W - PAD.r + 28} x2={W - PAD.r + 58} y1={PAD.t + 28} y2={PAD.t + 28} className="fig-ven" strokeWidth="2.2" />
      <text x={W - PAD.r + 66} y={PAD.t + 32} className="fig-label">
        rückresorbiert
      </text>
      <line x1={W - PAD.r + 28} x2={W - PAD.r + 58} y1={PAD.t + 50} y2={PAD.t + 50} className="fig-art" strokeWidth="2.2" />
      <text x={W - PAD.r + 66} y={PAD.t + 54} className="fig-label">
        ausgeschieden
      </text>
      <text x={W - PAD.r + 28} y={PAD.t + 88} className="fig-note">
        SGLT2 holt etwa 90 % zurück,
      </text>
      <text x={W - PAD.r + 28} y={PAD.t + 106} className="fig-note">
        SGLT1 die restlichen 10 %.
      </text>
      <text x={W - PAD.r + 28} y={PAD.t + 134} className="fig-note">
        Der Übergang ist weich (Splay),
      </text>
      <text x={W - PAD.r + 28} y={PAD.t + 152} className="fig-note">
        weil die Nephrone unterschiedlich
      </text>
      <text x={W - PAD.r + 28} y={PAD.t + 170} className="fig-note">
        viel Kapazität haben.
      </text>

    </>
  )
}

export default function UreaGlucose(props: FigureProps) {
  const [view, setView] = useState<'harnstoff' | 'glukose'>('harnstoff')
  const [adh, setAdh] = useState(1)
  const [plasma, setPlasma] = useState(5)
  const [gfr, setGfr] = useState(125)

  const load = filteredGlucose(gfr, plasma)
  const exc = excretedGlucose(load)
  const threshold = glucoseThreshold(gfr)

  return (
    <Figure title="Harnstoff und Glukose im Tubulus" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Harnstoffanteil an der Markhypertonie und sättigbare Rückresorption der Glukose">
        {view === 'harnstoff' ? <UreaView adh={adh} /> : <GlucoseView plasma={plasma} gfr={gfr} />}
      </svg>

      <div className="controls">
        <div className="segmented">
          <button className={view === 'harnstoff' ? 'is-active' : ''} onClick={() => setView('harnstoff')}>
            Harnstoff
          </button>
          <button className={view === 'glukose' ? 'is-active' : ''} onClick={() => setView('glukose')}>
            Glukose
          </button>
        </div>
        {view === 'harnstoff' ? (
          <Slider label="ADH-Wirkung" value={adh} min={0} max={1} step={0.05} onChange={setAdh} format={(v) => `${de(v * 100, 0)} %`} />
        ) : (
          <>
            <Slider label="Plasmaglukose" value={plasma} min={2} max={30} step={0.5} unit="mmol/l" onChange={setPlasma} />
            <Slider label="GFR" value={gfr} min={20} max={180} step={5} unit="ml/min" onChange={setGfr} />
          </>
        )}
      </div>

      {view === 'harnstoff' ? (
        <div className="readout">
          <div>
            <span className="muted small">Markosmolalität an der Spitze</span>
            <strong>{de(medullaryOsmolality(adh).total, 0)} mosmol/kg</strong>
            <span className="muted small">ohne ADH 300, maximal 1200</span>
          </div>
          <div>
            <span className="muted small">davon Harnstoff</span>
            <strong>{de(medullaryOsmolality(adh).urea, 0)} mosmol/kg</strong>
            <span className="muted small">unter maximaler Wirkung etwa die Hälfte</span>
          </div>
          <div>
            <span className="muted small">Harnstoffanstieg bei Anurie</span>
            <strong>etwa 10 mmol/l je Tag</strong>
            <span className="muted small">420 mmol Produktion, 42 l Körperwasser</span>
          </div>
        </div>
      ) : (
        <div className="readout">
          <div>
            <span className="muted small">Nierenschwelle</span>
            <strong>{de(threshold)} mmol/l</strong>
            <span className="muted small">fällt mit steigender GFR</span>
          </div>
          <div>
            <span className="muted small">Glukoseausscheidung</span>
            <strong className={exc > 0 ? 'right' : ''}>{de(exc, 2)} mmol/min</strong>
            <span className="muted small">{exc > 0 ? `${de(exc * 60 * 24 * 0.18, 0)} g am Tag` : 'keine Glukosurie'}</span>
          </div>
          <div>
            <span className="muted small">filtrierte Menge</span>
            <strong>{de(load, 2)} mmol/min</strong>
            <span className="muted small">GFR · Plasmaspiegel</span>
          </div>
        </div>
      )}
    </Figure>
  )
}
