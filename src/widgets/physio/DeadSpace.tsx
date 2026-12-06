import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { alveolarVentilation, deadSpaceFraction, paco2From } from './models/physiology'

/**
 * Totraum und alveoläre Ventilation. Der Balken zerlegt das Atemzugvolumen
 * in Geräte-, anatomischen und alveolären Totraum und den Anteil, der
 * tatsächlich am Gasaustausch teilnimmt.
 */

const W = 760
const H = 272
const PAD = { l: 60, r: 60, t: 56 }
const BAR_Y = 92
const BAR_H = 64

const de = (v: number, d = 0) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

export default function DeadSpace(props: FigureProps) {
  const [vt, setVt] = useState(500)
  const [rate, setRate] = useState(12)
  const [anat, setAnat] = useState(150)
  const [alv, setAlv] = useState(10)
  const [apparatus, setApparatus] = useState(0)

  const dead = Math.min(vt, anat + alv + apparatus)
  const fraction = deadSpaceFraction(dead, vt)
  const va = alveolarVentilation(vt, dead, rate)
  const paco2 = paco2From(va)
  const mv = (vt * rate) / 1000

  const scale = (W - PAD.l - PAD.r) / 800
  const seg = (v: number) => v * scale
  let cursor = PAD.l

  const parts: { label: string; value: number; fill: string }[] = [
    { label: 'Gerät', value: apparatus, fill: 'var(--fig-tissue)' },
    { label: 'anatomisch', value: anat, fill: 'var(--fig-cond)' },
    { label: 'alveolär', value: alv, fill: 'var(--bad)' },
    { label: 'Gasaustausch', value: Math.max(0, vt - dead), fill: 'var(--fig-ven)' },
  ]

  return (
    <Figure title="Totraum und alveoläre Ventilation" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Atemzugvolumen aufgeteilt in Totraumanteile und den am Gasaustausch beteiligten Anteil">
        <text x={PAD.l} y={PAD.t - 22} className="fig-note">
          Atemzugvolumen {de(vt)} ml
        </text>

        {parts.map((p) => {
          const x = cursor
          const w = seg(p.value)
          cursor += w
          if (p.value <= 0) return null
          return (
            <g key={p.label}>
              <rect x={x} y={BAR_Y} width={w} height={BAR_H} fill={p.fill} fillOpacity="0.35" stroke="var(--fig-line)" strokeWidth="1" />
              {w > 54 && (
                <text x={x + w / 2} y={BAR_Y + BAR_H / 2 + 5} textAnchor="middle" className="fig-note">
                  {de(p.value)} ml
                </text>
              )}
              <text x={x + w / 2} y={BAR_Y - 10} textAnchor="middle" className="fig-label">
                {w > 54 ? p.label : ''}
              </text>
            </g>
          )
        })}

        {/* Klammer über den Totraum */}
        <line x1={PAD.l} x2={PAD.l + seg(dead)} y1={BAR_Y + BAR_H + 16} y2={BAR_Y + BAR_H + 16} stroke="var(--fig-line)" strokeWidth="1.4" />
        <line x1={PAD.l} x2={PAD.l} y1={BAR_Y + BAR_H + 10} y2={BAR_Y + BAR_H + 16} stroke="var(--fig-line)" strokeWidth="1.4" />
        <line
          x1={PAD.l + seg(dead)}
          x2={PAD.l + seg(dead)}
          y1={BAR_Y + BAR_H + 10}
          y2={BAR_Y + BAR_H + 16}
          stroke="var(--fig-line)"
          strokeWidth="1.4"
        />
        <text x={PAD.l + seg(dead) / 2} y={BAR_Y + BAR_H + 34} textAnchor="middle" className="fig-value">
          Totraum {de(dead)} ml · V<tspan dy="4" fontSize="11">D</tspan>
          <tspan dy="-4">/V</tspan>
          <tspan dy="4" fontSize="11">T</tspan>
          <tspan dy="-4"> {de(fraction, 2)}</tspan>
        </text>

        {/* Skala */}
        <line x1={PAD.l} x2={PAD.l + seg(800)} y1={BAR_Y - 34} y2={BAR_Y - 34} stroke="var(--fig-line)" strokeWidth="1" />
        {[0, 200, 400, 600, 800].map((v) => (
          <g key={v}>
            <line x1={PAD.l + seg(v)} x2={PAD.l + seg(v)} y1={BAR_Y - 38} y2={BAR_Y - 34} stroke="var(--fig-line)" strokeWidth="1" />
            <text x={PAD.l + seg(v)} y={BAR_Y - 44} textAnchor="middle" className="fig-note">
              {de(v)}
            </text>
          </g>
        ))}

        <text x={PAD.l} y={H - 56} className="fig-note">
          Bohr: V
          <tspan dy="4" fontSize="11">D</tspan>
          <tspan dy="-4">/V</tspan>
          <tspan dy="4" fontSize="11">T</tspan>
          <tspan dy="-4"> = (P</tspan>
          <tspan dy="4" fontSize="11">A</tspan>
          <tspan dy="-4">CO₂ − P</tspan>
          <tspan dy="4" fontSize="11">Ē</tspan>
          <tspan dy="-4">CO₂) / P</tspan>
          <tspan dy="4" fontSize="11">A</tspan>
          <tspan dy="-4">CO₂ · Enghoff setzt den arteriellen Wert ein, weil er messbar ist</tspan>
        </text>
        <text x={PAD.l} y={H - 34} className="fig-note">
          Alveoläre Ventilation = Frequenz · (V
          <tspan dy="4" fontSize="11">T</tspan>
          <tspan dy="-4"> − V</tspan>
          <tspan dy="4" fontSize="11">D</tspan>
          <tspan dy="-4">); der PaCO₂ ist ihr umgekehrt proportional</tspan>
        </text>
        <text x={PAD.l} y={H - 12} className="fig-note">
          Näherung: Bezug ist ein PaCO₂ von 5,3 kPa bei 4,2 l/min alveolärer Ventilation und normaler CO₂-Produktion
        </text>
      </svg>

      <div className="controls">
        <Slider label="Atemzugvolumen" value={vt} min={150} max={800} step={10} unit="ml" onChange={setVt} />
        <Slider label="Atemfrequenz" value={rate} min={6} max={35} step={1} unit="/min" onChange={setRate} />
        <Slider label="anatomischer Totraum" value={anat} min={60} max={250} step={5} unit="ml" onChange={setAnat} />
        <Slider label="alveolärer Totraum" value={alv} min={0} max={300} step={5} unit="ml" onChange={setAlv} />
        <Slider label="Gerätetotraum" value={apparatus} min={0} max={150} step={5} unit="ml" onChange={setApparatus} />
      </div>

      <div className="readout">
        <div>
          <span className="muted small">Totraumanteil V<sub>D</sub>/V<sub>T</sub></span>
          <strong className={fraction > 0.4 ? 'right' : ''}>{de(fraction, 2)}</strong>
          <span className="muted small">normal 0,20 bis 0,35</span>
        </div>
        <div>
          <span className="muted small">Atemminutenvolumen</span>
          <strong>{de(mv, 1)} l/min</strong>
          <span className="muted small">davon alveolär {de(va / 1000, 1)} l/min</span>
        </div>
        <div>
          <span className="muted small">PaCO₂ im Gleichgewicht</span>
          <strong className={paco2 > 6 ? 'right' : ''}>{Number.isFinite(paco2) ? `${de(paco2, 1)} kPa` : '—'}</strong>
          <span className="muted small">{Number.isFinite(paco2) ? `${de(paco2 * 7.5)} mmHg` : 'keine alveoläre Ventilation'}</span>
        </div>
      </div>
    </Figure>
  )
}
