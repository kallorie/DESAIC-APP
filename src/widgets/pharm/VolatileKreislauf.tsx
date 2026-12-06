import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { AGENTS, kreislauf } from './models/inhalation'

/**
 * Kreislaufwirkung über der Dosis: Herzfrequenz, Gefäßwiderstand,
 * Kontraktilität, Herzzeitvolumen und mittlerer arterieller Druck, jeweils
 * bezogen auf den Wachwert.
 */

const W = 620
const H = 330
const PAD = { l: 56, r: 140, t: 24, b: 50 }
const MAC_MAX = 2

const AUSWAHL = ['sevo', 'des', 'iso', 'hal']
const GROESSEN = [
  { key: 'hf' as const, label: 'Herzfrequenz', farbe: 'var(--fig-cond)' },
  { key: 'svr' as const, label: 'Gefäßwiderstand', farbe: 'var(--fig-ven)' },
  { key: 'kontraktilitaet' as const, label: 'Kontraktilität', farbe: 'var(--violet)' },
  { key: 'map' as const, label: 'arterieller Mitteldruck', farbe: 'var(--fig-art)' },
]

const de = (v: number, d = 0) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

export default function VolatileKreislauf(props: FigureProps) {
  const [key, setKey] = useState('sevo')
  const [mac, setMac] = useState(1)

  const x = (m: number) => PAD.l + (m / MAC_MAX) * (W - PAD.l - PAD.r)
  const y = (rel: number) => H - PAD.b - ((rel - 0.4) / (1.4 - 0.4)) * (H - PAD.t - PAD.b)

  const pfad = (feld: (typeof GROESSEN)[number]['key']) => {
    let d = ''
    for (let m = 0; m <= MAC_MAX; m += 0.05) d += `${m === 0 ? 'M' : 'L'}${x(m).toFixed(1)},${y(kreislauf(key, m)[feld]).toFixed(1)}`
    return d
  }

  const jetzt = kreislauf(key, mac)

  return (
    <Figure title="Kreislaufwirkung über der Dosis" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Kreislaufwirkung von ${AGENTS.find((a) => a.key === key)!.name} über der Dosis`}>
        {[0.6, 0.8, 1, 1.2].map((r) => (
          <g key={r}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(r)} y2={y(r)} className={r === 1 ? 'fig-dash' : 'grid'} />
            <text x={PAD.l - 8} y={y(r) + 4} textAnchor="end" className="tick">
              {de(r * 100)} %
            </text>
          </g>
        ))}
        {[0, 0.5, 1, 1.5, 2].map((m) => (
          <g key={m}>
            <line x1={x(m)} x2={x(m)} y1={PAD.t} y2={H - PAD.b} className="grid" />
            <text x={x(m)} y={H - PAD.b + 18} textAnchor="middle" className="tick">
              {m.toLocaleString('de-DE')}
            </text>
          </g>
        ))}
        <text x={PAD.l + (W - PAD.l - PAD.r) / 2} y={H - 8} textAnchor="middle" className="axis-label">
          Dosis [MAC]
        </text>
        <text x={16} y={(H - PAD.b + PAD.t) / 2} textAnchor="middle" className="axis-label" transform={`rotate(-90 16 ${(H - PAD.b + PAD.t) / 2})`}>
          Anteil am Wachwert
        </text>

        {GROESSEN.map((g) => (
          <g key={g.key}>
            <path d={pfad(g.key)} fill="none" stroke={g.farbe} strokeWidth={g.key === 'map' ? 2.8 : 2} />
            <text x={W - PAD.r + 8} y={y(kreislauf(key, MAC_MAX)[g.key]) + 4} className="fig-note" style={{ fill: g.farbe }}>
              {g.label}
            </text>
          </g>
        ))}

        <line x1={x(mac)} x2={x(mac)} y1={PAD.t} y2={H - PAD.b} className="reader" />
      </svg>

      <div className="controls">
        <div className="row chips">
          {AUSWAHL.map((k) => (
            <button key={k} className={`chip ${key === k ? 'on' : ''}`} onClick={() => setKey(k)}>
              {AGENTS.find((a) => a.key === k)!.name}
            </button>
          ))}
        </div>
        <Slider label="Dosis" value={mac} min={0} max={2} step={0.1} unit="MAC" format={(v) => v.toLocaleString('de-DE', { minimumFractionDigits: 1 })} onChange={setMac} />
        <div className="readout">
          <div>
            Herzfrequenz<strong>{de(jetzt.hf * 100)} %</strong>
          </div>
          <div>
            Gefäßwiderstand<strong>{de(jetzt.svr * 100)} %</strong>
          </div>
          <div>
            Herzzeitvolumen<strong>{de(jetzt.hzv * 100)} %</strong>
          </div>
          <div>
            Mitteldruck<strong className="right">{de(jetzt.map * 100)} %</strong>
          </div>
        </div>
        <p className="muted small">
          Vereinfachtes Modell mit linearen Dosissteigungen aus den Lehrbuchtabellen: Halothan senkt vorwiegend die Kontraktilität, Isofluran und Desfluran
          vorwiegend den Gefäßwiderstand. Der Mitteldruck ergibt sich als Produkt aus Herzzeitvolumen und Widerstand.
        </p>
      </div>
    </Figure>
  )
}
