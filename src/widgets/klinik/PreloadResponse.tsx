import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { pulsePressureVariation, strokeVolume } from './models/hemodynamics'

/**
 * Volumenreagibilität auf der Frank-Starling-Kurve: Dieselbe atemabhängige
 * Vorlastschwankung erzeugt im steilen Teil eine große, im flachen Teil eine
 * kleine Schwankung des Schlagvolumens.
 */

const W = 560
const H = 300
const PAD = { l: 56, r: 18, t: 18, b: 46 }
const X_MAX = 24
const Y_MAX = 130

const de = (v: number, d = 0) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

export default function PreloadResponse(props: FigureProps) {
  const [preload, setPreload] = useState(5)
  const [contractility, setContractility] = useState(1)

  const x = (p: number) => PAD.l + (p / X_MAX) * (W - PAD.l - PAD.r)
  const y = (sv: number) => PAD.t + (1 - sv / Y_MAX) * (H - PAD.t - PAD.b)
  const curve = (c: number) =>
    Array.from({ length: 97 }, (_, i) => (i / 96) * X_MAX)
      .map((p, i) => `${i ? 'L' : 'M'}${x(p).toFixed(1)},${y(strokeVolume(p, c)).toFixed(1)}`)
      .join('')

  const swing = 0.6
  const svLo = strokeVolume(preload - swing, contractility)
  const svHi = strokeVolume(preload + swing, contractility)
  const ppv = pulsePressureVariation(preload, contractility, swing)
  const responder = ppv >= 13

  return (
    <Figure title="Volumenreagibilität auf der Frank-Starling-Kurve" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Pulsdruckvariation ${de(ppv)} Prozent`}>
        {[0, 25, 50, 75, 100, 125].map((v) => (
          <g key={v}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} className="grid" />
            <text x={PAD.l - 8} y={y(v) + 4} textAnchor="end" className="tick">
              {v}
            </text>
          </g>
        ))}
        {[0, 4, 8, 12, 16, 20, 24].map((v) => (
          <text key={v} x={x(v)} y={H - PAD.b + 18} textAnchor="middle" className="tick">
            {v}
          </text>
        ))}
        <text x={(PAD.l + W - PAD.r) / 2} y={H - 8} textAnchor="middle" className="axis-label">
          Vorlast, enddiastolischer Druck [mmHg]
        </text>
        <text className="axis-label" transform={`translate(14 ${(PAD.t + H - PAD.b) / 2}) rotate(-90)`} textAnchor="middle">
          Schlagvolumen [ml]
        </text>

        {contractility !== 1 && <path d={curve(1)} className="fig-dash" />}
        <path d={curve(contractility)} className="fig-art" />

        {/* Vorlastschwankung und Antwort */}
        <rect x={x(preload - swing)} y={y(svHi)} width={x(preload + swing) - x(preload - swing)} height={y(0) - y(svHi)} fill="var(--fig-ven)" opacity={0.1} />
        <rect x={PAD.l} y={y(svHi)} width={x(preload + swing) - PAD.l} height={y(svLo) - y(svHi)} fill="var(--fig-art)" opacity={0.14} />
        <line x1={x(preload - swing)} x2={x(preload - swing)} y1={y(0)} y2={y(svLo)} className="fig-dash" />
        <line x1={x(preload + swing)} x2={x(preload + swing)} y1={y(0)} y2={y(svHi)} className="fig-dash" />
        <circle cx={x(preload)} cy={y(strokeVolume(preload, contractility))} r={5} fill="var(--fig-art)" />
        <text x={x(preload + swing) + 8} y={y(svLo) + (y(svHi) - y(svLo)) / 2 + 4} className="fig-value">
          ΔSV {de(svHi - svLo)} ml
        </text>
        <text x={x(preload)} y={y(0) - 8} textAnchor="middle" className="fig-note">
          Schwankung durch Beatmung
        </text>
      </svg>

      <div className="readout">
        <div>
          <span className="muted small">Schlagvolumen</span>
          <strong>{de(strokeVolume(preload, contractility))} ml</strong>
        </div>
        <div>
          <span className="muted small">Pulsdruckvariation</span>
          <strong>{de(ppv)} %</strong>
        </div>
        <div>
          <span className="muted small">Einschätzung</span>
          <strong>{responder ? 'volumenreagibel' : 'kaum volumenreagibel'}</strong>
        </div>
      </div>
      <div className="controls">
        <Slider label="Vorlast" value={preload} min={3} max={20} step={0.5} unit="mmHg" onChange={setPreload} format={(v) => de(v, 1)} />
        <Slider label="Kontraktilität" value={contractility * 100} min={40} max={120} step={5} unit="%" onChange={(v) => setContractility(v / 100)} />
        <p className="muted small">
          Modell einer einzelnen Frank-Starling-Kurve mit einer atemabhängigen Vorlastschwankung von ±0,6 mmHg. Die Pulsdruckvariation ist nur
          unter kontrollierter Beatmung mit Tidalvolumen um 8 ml/kg, geschlossenem Thorax und Sinusrhythmus verwertbar; der Grenzwert liegt
          bei etwa 12 bis 13 Prozent mit einer Grauzone von 9 bis 13 Prozent.
        </p>
      </div>
    </Figure>
  )
}
