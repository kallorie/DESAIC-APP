import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { heartAxis } from './models/befund'

/** Cabrera-Kreis: Lagetyp aus der Nettoamplitude von QRS in Ableitung I und aVF. */

const CX = 190
const CY = 170
const RAD = 130
const LEADS: { name: string; deg: number }[] = [
  { name: 'I', deg: 0 },
  { name: 'II', deg: 60 },
  { name: 'III', deg: 120 },
  { name: 'aVF', deg: 90 },
  { name: 'aVL', deg: -30 },
  { name: 'aVR', deg: -150 },
]
const SECTORS: { from: number; to: number; label: string }[] = [
  { from: -150, to: -30, label: 'überdrehter Linkstyp' },
  { from: -30, to: 30, label: 'Linkstyp' },
  { from: 30, to: 60, label: 'Normaltyp' },
  { from: 60, to: 90, label: 'Steiltyp' },
  { from: 90, to: 120, label: 'Rechtstyp' },
  { from: 120, to: 210, label: 'überdrehter Rechtstyp' },
]
const pt = (deg: number, r: number) => [CX + r * Math.cos((deg * Math.PI) / 180), CY + r * Math.sin((deg * Math.PI) / 180)] as const

function arc(from: number, to: number, r: number) {
  const [x1, y1] = pt(from, r)
  const [x2, y2] = pt(to, r)
  const large = to - from > 180 ? 1 : 0
  return `M${CX},${CY} L${x1},${y1} A${r},${r} 0 ${large} 1 ${x2},${y2} Z`
}

export default function BfHeartAxis(props: FigureProps) {
  const [netI, setNetI] = useState(6)
  const [netF, setNetF] = useState(-6)
  const ax = heartAxis(netI, netF)
  const [ex, ey] = pt(ax.deg, RAD - 10)
  return (
    <Figure title="Elektrische Herzachse im Cabrera-Kreis" interactive {...props}>
      <svg viewBox="0 0 640 340" className="chart" role="img" aria-label={`Herzachse ${ax.deg} Grad, ${ax.type}`}>
        {SECTORS.map((s, i) => (
          <path
            key={s.label}
            d={arc(s.from, s.to, RAD)}
            fill={s.label === ax.type ? 'color-mix(in srgb, var(--fig-art) 22%, var(--surface))' : i % 2 ? 'var(--fig-fill)' : 'var(--surface)'}
            stroke="var(--fig-line)"
            strokeWidth={0.6}
          />
        ))}
        {LEADS.map((l) => {
          const [x, y] = pt(l.deg, RAD + 14)
          const [x0, y0] = pt(l.deg + 180, RAD)
          const [x1, y1] = pt(l.deg, RAD)
          return (
            <g key={l.name}>
              <line x1={x0} y1={y0} x2={x1} y2={y1} className="fig-dash" />
              <text x={x} y={y + 4} textAnchor="middle" className="fig-label">
                {l.name}
              </text>
            </g>
          )
        })}
        <line x1={CX} y1={CY} x2={ex} y2={ey} stroke="var(--fig-art)" strokeWidth={3.5} />
        <circle cx={ex} cy={ey} r={5} fill="var(--fig-art)" />
        <text x={CX + RAD + 50} y={28} className="fig-note">
          Winkel nach Konvention: Ableitung I = 0°,
        </text>
        <text x={CX + RAD + 50} y={42} className="fig-note">
          aVF = +90°, im Uhrzeigersinn positiv
        </text>
        <text x={CX + RAD + 50} y={86} className="fig-note">
          Achse
        </text>
        <text x={CX + RAD + 50} y={112} className="fig-value" style={{ fontSize: 20 }}>
          {ax.deg > 0 ? '+' : ''}
          {ax.deg}°
        </text>
        <text x={CX + RAD + 50} y={140} className="fig-label">
          {ax.type}
        </text>
        {SECTORS.map((s, i) => (
          <text key={s.label} x={CX + RAD + 50} y={186 + i * 16} className="fig-note">
            {s.label}: {s.from}° bis {s.to > 180 ? s.to - 360 : s.to}°
          </text>
        ))}
      </svg>
      <div className="controls">
        <Slider label="QRS netto in Ableitung I" min={-10} max={10} step={1} value={netI} onChange={setNetI} format={(v) => `${v} mm`} />
        <Slider label="QRS netto in aVF" min={-10} max={10} step={1} value={netF} onChange={setNetF} format={(v) => `${v} mm`} />
        <p className="muted small">
          Nettoamplitude: Höhe von R minus Tiefe von Q und S. Ein überdrehter Linkstyp mit QRS unter 120 ms spricht für einen linksanterioren
          Hemiblock; ein Rechtstyp beim Erwachsenen für Rechtsherzbelastung oder einen linksposterioren Hemiblock.
        </p>
      </div>
    </Figure>
  )
}
