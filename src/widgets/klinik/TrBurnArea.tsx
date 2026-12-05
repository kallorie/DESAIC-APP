import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { burnedArea, parkland, regionPercent, type BodyRegion } from './tr'

/**
 * Verbrannte Körperoberfläche nach der Neunerregel und Flüssigkeitsbedarf
 * nach der Parkland-Formel. Regionen lassen sich durch Antippen markieren.
 */

const W = 620
const H = 360

interface Part {
  id: BodyRegion
  kind: 'circle' | 'rect'
  x: number
  y: number
  w?: number
  h?: number
  r?: number
}

function body(cx: number, front: boolean): Part[] {
  const s = front ? 'V' : 'R'
  const parts: Part[] = [
    { id: `kopf${s}` as BodyRegion, kind: 'circle', x: cx, y: 52, r: 24 },
    { id: `rumpf${s}` as BodyRegion, kind: 'rect', x: cx - 38, y: 82, w: 76, h: 116 },
    // Aus Sicht des Betrachters: in der Vorderansicht liegt die linke Körperseite rechts
    { id: `arm${front ? 'R' : 'L'}${s}` as BodyRegion, kind: 'rect', x: cx - 64, y: 84, w: 22, h: 118 },
    { id: `arm${front ? 'L' : 'R'}${s}` as BodyRegion, kind: 'rect', x: cx + 42, y: 84, w: 22, h: 118 },
    { id: `bein${front ? 'R' : 'L'}${s}` as BodyRegion, kind: 'rect', x: cx - 36, y: 210, w: 32, h: 132 },
    { id: `bein${front ? 'L' : 'R'}${s}` as BodyRegion, kind: 'rect', x: cx + 4, y: 210, w: 32, h: 132 },
  ]
  if (front) parts.push({ id: 'genital', kind: 'rect', x: cx - 10, y: 198, w: 20, h: 12 })
  return parts
}

const de = (v: number, d = 0) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

export default function TrBurnArea(props: FigureProps) {
  const [burned, setBurned] = useState<Set<BodyRegion>>(new Set(['rumpfV', 'armLV', 'armLR']))
  const [child, setChild] = useState(false)
  const [weight, setWeight] = useState(80)
  const [factor, setFactor] = useState(4)
  const toggle = (id: BodyRegion) => {
    const n = new Set(burned)
    if (n.has(id)) n.delete(id)
    else n.add(id)
    setBurned(n)
  }
  const tbsa = burnedArea(burned, child)
  const p = parkland(weight, tbsa, factor)
  const parts = [...body(150, true), ...body(470, false)]

  return (
    <Figure title="Neunerregel und Parkland-Formel" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Verbrannte Körperoberfläche ${tbsa} Prozent`}>
        <text x={150} y={18} textAnchor="middle" className="fig-label">
          ventral
        </text>
        <text x={470} y={18} textAnchor="middle" className="fig-label">
          dorsal
        </text>
        {parts.map((pt) => {
          const on = burned.has(pt.id)
          const common = {
            fill: on ? 'var(--fig-art)' : 'var(--fig-tissue)',
            fillOpacity: on ? 0.75 : 0.6,
            stroke: 'var(--fig-line)',
            strokeWidth: 1.2,
            style: { cursor: 'pointer' },
            onClick: () => toggle(pt.id),
            role: 'button',
            'aria-pressed': on,
            'aria-label': `${pt.id} ${regionPercent(pt.id, child)} Prozent`,
          }
          const pct = regionPercent(pt.id, child)
          const cx = pt.kind === 'circle' ? pt.x : pt.x + (pt.w ?? 0) / 2
          const cy = pt.kind === 'circle' ? pt.y : pt.y + (pt.h ?? 0) / 2
          return (
            <g key={pt.id}>
              {pt.kind === 'circle' ? <circle cx={pt.x} cy={pt.y} r={pt.r} {...common} /> : <rect x={pt.x} y={pt.y} width={pt.w} height={pt.h} rx={6} {...common} />}
              {pt.id !== 'genital' && (
                <text x={cx} y={cy + 4} textAnchor="middle" className="fig-note" style={{ pointerEvents: 'none', fill: on ? 'var(--surface)' : 'var(--text)' }}>
                  {de(pct, pct % 1 ? 1 : 0)}
                </text>
              )}
            </g>
          )
        })}
        <text x={310} y={150} textAnchor="middle" className="fig-value" style={{ fontSize: 22 }}>
          {de(tbsa, tbsa % 1 ? 1 : 0)} %
        </text>
        <text x={310} y={170} textAnchor="middle" className="fig-note">
          VKOF (ab 2. Grad)
        </text>
        <text x={310} y={210} textAnchor="middle" className="fig-note">
          Genitale 1 %
        </text>
        <text x={310} y={226} textAnchor="middle" className="fig-note">
          Handfläche ≈ 1 %
        </text>
      </svg>
      <div className="readout">
        <div>
          <span className="muted small">24 h gesamt</span>
          <strong>{de(p.total)} ml</strong>
        </div>
        <div>
          <span className="muted small">erste 8 h</span>
          <strong>{de(p.first8h)} ml</strong>
        </div>
        <div>
          <span className="muted small">Rate in den ersten 8 h</span>
          <strong>{de(p.ratePerHourFirst8h)} ml/h</strong>
        </div>
      </div>
      <div className="controls">
        <div className="row">
          <button className={`btn small ${child ? 'secondary' : ''}`} onClick={() => setChild(false)}>
            Erwachsener
          </button>
          <button className={`btn small ${child ? '' : 'secondary'}`} onClick={() => setChild(true)}>
            Säugling
          </button>
          <button className="btn small secondary" onClick={() => setBurned(new Set())}>
            zurücksetzen
          </button>
        </div>
        <Slider label="Körpergewicht" value={weight} min={5} max={140} step={1} unit="kg" onChange={setWeight} />
        <Slider label="Faktor" value={factor} min={2} max={4} step={0.5} unit="ml/kg/%" format={(v) => de(v, 1)} onChange={setFactor} />
        <p className="muted small">
          Zeitbasis ist der Unfallzeitpunkt, nicht die Aufnahme. Die Formel liefert den Startwert; gesteuert wird nach der Urinausscheidung
          (Erwachsene 0,5 ml/kg/h, Kinder 1 ml/kg/h). Formelbasierte Therapie ab etwa 15–20 % VKOF beim Erwachsenen, 10 % beim Kind.
        </p>
      </div>
    </Figure>
  )
}
