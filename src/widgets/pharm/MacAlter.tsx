import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { AGENTS, MAC_FAKTOREN, macAlter, macGesamt } from './models/inhalation'

/**
 * MAC in Abhängigkeit von Alter, Lachgasbeimischung und Temperatur, mit den
 * abgeleiteten Schwellen MAC-awake, MAC-EI und MAC-BAR.
 */

const W = 620
const H = 360
const PAD = { l: 56, r: 150, t: 24, b: 52 }
const ALTER_MAX = 90

const AUSWAHL = ['sevo', 'des', 'iso']
const de = (v: number, d = 1) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

export default function MacAlter(props: FigureProps) {
  const [key, setKey] = useState('sevo')
  const [alter, setAlter] = useState(40)
  const [n2o, setN2o] = useState(0)
  const [tempC, setTemp] = useState(37)

  const agent = AGENTS.find((a) => a.key === key)!
  const skala = agent.mac * 2.3
  const x = (a: number) => PAD.l + (a / ALTER_MAX) * (W - PAD.l - PAD.r)
  const y = (v: number) => H - PAD.b - (Math.min(v, skala) / skala) * (H - PAD.t - PAD.b)

  const kurve = (faktor: number) => {
    let d = ''
    for (let a = 1; a <= ALTER_MAX; a += 1) {
      const v = macGesamt({ mac40: agent.mac, alter: a, n2oProzent: n2o, tempC }) * faktor
      d += `${a === 1 ? 'M' : 'L'}${x(a).toFixed(1)},${y(v).toFixed(1)}`
    }
    return d
  }

  const jetzt = macGesamt({ mac40: agent.mac, alter, n2oProzent: n2o, tempC })
  const ohne = macAlter(agent.mac, alter)

  const linien = [
    { faktor: MAC_FAKTOREN.bar, label: 'MAC-BAR (1,6 × MAC)', farbe: 'var(--fig-cond)' },
    { faktor: MAC_FAKTOREN.mac50, label: 'MAC50', farbe: 'var(--fig-art)' },
    { faktor: MAC_FAKTOREN.awake, label: 'MAC-awake (0,34 × MAC)', farbe: 'var(--fig-ven)' },
  ]

  return (
    <Figure title="MAC, Alter und abgeleitete Schwellen" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`MAC von ${agent.name} über das Lebensalter`}>
        {[0, 0.25, 0.5, 0.75, 1].map((f) => (
          <g key={f}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(f * skala)} y2={y(f * skala)} className="grid" />
            <text x={PAD.l - 8} y={y(f * skala) + 4} textAnchor="end" className="tick">
              {de(f * skala, 1)}
            </text>
          </g>
        ))}
        {[0, 20, 40, 60, 80].map((a) => (
          <g key={a}>
            <line x1={x(a)} x2={x(a)} y1={PAD.t} y2={H - PAD.b} className="grid" />
            <text x={x(a)} y={H - PAD.b + 18} textAnchor="middle" className="tick">
              {a}
            </text>
          </g>
        ))}
        <text x={PAD.l + (W - PAD.l - PAD.r) / 2} y={H - 10} textAnchor="middle" className="axis-label">
          Alter [Jahre]
        </text>
        <text x={16} y={(H - PAD.b + PAD.t) / 2} textAnchor="middle" className="axis-label" transform={`rotate(-90 16 ${(H - PAD.b + PAD.t) / 2})`}>
          endtidal [Vol.-%]
        </text>

        {linien.map((l) => {
          const v = jetzt * l.faktor
          return (
            <g key={l.label}>
              <path d={kurve(l.faktor)} fill="none" stroke={l.farbe} strokeWidth={l.faktor === 1 ? 2.8 : 2} strokeDasharray={l.faktor === 1 ? undefined : '6 4'} />
              <text x={W - PAD.r + 8} y={y(v) + 4} className="fig-note" style={{ fill: l.farbe }}>
                {l.label}
              </text>
              <text x={W - PAD.r + 8} y={y(v) + 18} className="fig-value">
                {de(v, 2)} Vol.-%
              </text>
            </g>
          )
        })}

        <line x1={x(alter)} x2={x(alter)} y1={PAD.t} y2={H - PAD.b} className="reader" />
        <circle cx={x(alter)} cy={y(jetzt)} r={5} fill="var(--fig-art)" />
      </svg>

      <div className="controls">
        <div className="row chips">
          {AUSWAHL.map((k) => (
            <button key={k} className={`chip ${key === k ? 'on' : ''}`} onClick={() => setKey(k)}>
              {AGENTS.find((a) => a.key === k)!.name}
            </button>
          ))}
        </div>
        <Slider label="Alter" value={alter} min={1} max={90} step={1} unit="Jahre" onChange={setAlter} />
        <Slider label="Lachgasbeimischung" value={n2o} min={0} max={70} step={5} unit="Vol.-%" onChange={setN2o} />
        <Slider label="Körperkerntemperatur" value={tempC} min={30} max={40} step={0.5} unit="°C" format={(v) => de(v, 1)} onChange={setTemp} />
        <p className="muted small">
          Ohne Lachgas und bei 37 °C beträgt die MAC in diesem Alter {de(ohne, 2)} Vol.-%; das sind {de((ohne / agent.mac) * 100, 0)} % des Werts bei 40 Jahren.
          Modell: 6 % MAC-Abfall je Lebensdekade, additive Lachgaswirkung, 5 % je Grad Hypothermie.
        </p>
      </div>
    </Figure>
  )
}
