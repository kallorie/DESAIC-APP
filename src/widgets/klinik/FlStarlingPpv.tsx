import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { fluidResponsive, pulsePressureVariation, strokeVolume } from './fl'

/**
 * Volumenreagibilität auf der Frank-Starling-Kurve: Die beatmungsbedingte
 * Vorlastschwankung erzeugt auf dem steilen Kurvenabschnitt eine große, auf
 * dem flachen Abschnitt eine kleine Schlagvolumenvariation.
 */

const W = 600
const H = 330
const PAD = { l: 56, r: 20, t: 24, b: 50 }
const XMAX = 120
const YMAX = 110
const DELTA = 8

const de = (v: number, d = 0) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

export default function FlStarlingPpv(props: FigureProps) {
  const [preload, setPreload] = useState(25)
  const [contr, setContr] = useState(1)
  const plotW = W - PAD.l - PAD.r
  const plotH = H - PAD.t - PAD.b
  const x = (v: number) => PAD.l + (v / XMAX) * plotW
  const y = (v: number) => PAD.t + plotH - (v / YMAX) * plotH

  const curve = (c: number) => {
    let d = ''
    for (let p = 0; p <= XMAX; p += 1) d += `${p === 0 ? 'M' : 'L'}${x(p).toFixed(1)},${y(strokeVolume(p, c)).toFixed(1)}`
    return d
  }
  const lo = Math.max(0, preload - DELTA)
  const hi = preload + DELTA
  const svLo = strokeVolume(lo, contr)
  const svHi = strokeVolume(hi, contr)
  const sv = strokeVolume(preload, contr)
  const ppv = pulsePressureVariation(preload, DELTA, contr)
  const afterBolus = strokeVolume(preload + 15, contr)
  const gain = (afterBolus - sv) / sv
  const responsive = fluidResponsive(ppv)

  return (
    <Figure title="Volumenreagibilität und Pulsdruckvariation" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Pulsdruckvariation ${de(ppv * 100)} Prozent`}>
        {[0, 25, 50, 75, 100].map((v) => (
          <g key={v}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} className="grid" />
            <text x={PAD.l - 8} y={y(v) + 4} textAnchor="end" className="tick">
              {v}
            </text>
          </g>
        ))}
        <text className="axis-label" transform={`translate(16 ${PAD.t + plotH / 2}) rotate(-90)`} textAnchor="middle">
          Schlagvolumen [ml]
        </text>
        <text x={PAD.l + plotW / 2} y={H - 10} textAnchor="middle" className="axis-label">
          Vorlast (enddiastolisches Volumen) [relativ]
        </text>

        {contr !== 1 && <path d={curve(1)} className="fig-dash" />}
        <path d={curve(contr)} className="fig-art" />

        {/* Atemzyklische Vorlastschwankung */}
        <rect x={x(lo)} y={PAD.t} width={x(hi) - x(lo)} height={plotH} fill="var(--fig-ven)" opacity={0.12} />
        <line x1={x(lo)} x2={x(lo)} y1={y(svLo)} y2={y(0)} className="fig-dash" />
        <line x1={x(hi)} x2={x(hi)} y1={y(svHi)} y2={y(0)} className="fig-dash" />
        <line x1={PAD.l} x2={x(hi)} y1={y(svHi)} y2={y(svHi)} className="fig-dash" />
        <line x1={PAD.l} x2={x(lo)} y1={y(svLo)} y2={y(svLo)} className="fig-dash" />
        <rect x={PAD.l} y={y(svHi)} width={10} height={Math.max(1, y(svLo) - y(svHi))} fill="var(--fig-art)" opacity={0.6} />
        <circle cx={x(preload)} cy={y(sv)} r={5} fill="var(--fig-art)" />
        <text x={hi > 85 ? x(lo) - 6 : x(hi) + 6} y={y(svHi) + 16} textAnchor={hi > 85 ? 'end' : 'start'} className="fig-label">
          ΔSV {de(svHi - svLo)} ml
        </text>

        <text x={W - PAD.r} y={PAD.t + 14} textAnchor="end" className="fig-label">
          PPV ≈ {de(ppv * 100)} %
        </text>
        <text x={W - PAD.r} y={PAD.t + 30} textAnchor="end" className="fig-note">
          {responsive ? 'volumenreagibel: steiler Kurvenabschnitt' : 'nicht volumenreagibel: Plateau'}
        </text>
      </svg>
      <div className="controls">
        <Slider label="Vorlast" value={preload} min={5} max={100} step={1} onChange={setPreload} />
        <Slider label="Kontraktilität" value={contr * 100} min={50} max={130} step={5} unit="%" onChange={(v) => setContr(v / 100)} />
        <p className="muted small">
          Ein Bolus, der die Vorlast um 15 Einheiten anhebt, steigert das Schlagvolumen um {de(gain * 100)} %. Voraussetzungen der
          Interpretation: kontrollierte Beatmung mit Tidalvolumen um 8 ml/kg, Sinusrhythmus, geschlossener Thorax.
        </p>
      </div>
    </Figure>
  )
}
