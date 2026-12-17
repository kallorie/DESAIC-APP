import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { angleError, dopplerShift } from './models/monitoring'

/** Doppler-Gleichung: Frequenzverschiebung und Winkelfehler. */

const fmt = (v: number, d = 0) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

export default function DopplerAngle(props: FigureProps) {
  const [angle, setAngle] = useState(30)
  const [velocity, setVelocity] = useState(1)
  const [mhz, setMhz] = useState(5)
  const shift = dopplerShift(mhz * 1e6, velocity, angle)
  const err = angleError(angle)
  const bad = Math.abs(err) > 0.3
  const rad = (angle * Math.PI) / 180
  const x2 = 180 + 180 * Math.cos(rad)
  const y2 = 120 - 180 * Math.sin(rad)
  return (
    <Figure title="Doppler: Winkel, Geschwindigkeit und Frequenzverschiebung" interactive {...props}>
      <svg viewBox="0 0 720 210" className="chart" role="img" aria-label={`Frequenzverschiebung ${fmt(shift)} Hz bei ${angle} Grad`}>
        <line x1={180} y1={120} x2={520} y2={120} stroke="var(--fig-art)" strokeWidth={10} opacity={0.35} />
        <text x={525} y={124} className="fig-note">
          Gefäß
        </text>
        <line x1={180} y1={120} x2={x2} y2={y2} stroke="var(--brand)" strokeWidth={2.5} />
        <path d={`M 230 120 A 50 50 0 0 0 ${180 + 50 * Math.cos(rad)} ${120 - 50 * Math.sin(rad)}`} fill="none" stroke="var(--fig-line)" />
        <text x={242} y={110} className="fig-note">
          θ = {angle}°
        </text>
        <text x={x2 + 6} y={y2} className="fig-note">
          Schallkopf
        </text>
        <text x={20} y={30} className="fig-label">
          Δf = 2 · f₀ · v · cos θ / c
        </text>
        <text x={20} y={58} className="fig-value" style={{ fontSize: 17 }}>
          Δf ≈ {fmt(shift)} Hz
        </text>
        <text x={20} y={86} className="fig-note">
          f₀ = {fmt(mhz, 1)} MHz · v = {fmt(velocity, 2)} m/s · c = 1.540 m/s
        </text>
        <text x={20} y={170} className="fig-label" style={{ fill: bad ? 'var(--bad)' : undefined }}>
          Ohne Winkelkorrektur angezeigte Geschwindigkeit:
        </text>
        <text x={20} y={194} className="fig-value" style={{ fontSize: 16, fill: bad ? 'var(--bad)' : 'var(--brand)' }}>
          {fmt((1 / (1 + err)) * 100, 0)} % der wahren Geschwindigkeit
        </text>
      </svg>
      <div className="controls">
        <Slider label="Beschallungswinkel" min={0} max={85} step={5} value={angle} onChange={setAngle} format={(v) => `${v}°`} />
        <Slider label="Blutflussgeschwindigkeit" min={0.1} max={5} step={0.1} value={velocity} onChange={setVelocity} format={(v) => `${fmt(v, 1)} m/s`} />
        <Slider label="Sendefrequenz" min={2} max={15} step={0.5} value={mhz} onChange={setMhz} format={(v) => `${fmt(v, 1)} MHz`} />
        <p className="muted small">
          Die Verschiebung ist am größten, wenn parallel zum Fluss beschallt wird, und null bei 90 Grad. Bis etwa 20 Grad bleibt der Fehler
          unter 10 Prozent, jenseits von 60 Grad wird er sehr groß. Deshalb wird in der Echokardiographie möglichst achsparallel beschallt,
          während im B-Bild senkrecht zur Struktur die beste Abbildung entsteht.
        </p>
      </div>
    </Figure>
  )
}
