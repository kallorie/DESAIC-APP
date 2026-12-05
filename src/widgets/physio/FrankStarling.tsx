import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Kurvenschar nach Frank und Starling: Schlagvolumen über enddiastolischem
 * Volumen bei normaler, gesteigerter und eingeschränkter Kontraktilität.
 */

const W = 600
const H = 380
const PAD = { l: 58, r: 168, t: 20, b: 52 }
const MAX_V = 220
const MAX_SV = 120

/** Sättigungskurve: SV steigt mit der Vorlast und läuft in ein Plateau. */
const sv = (edv: number, gain: number, plateau: number) => plateau * (1 - Math.exp(-gain * Math.max(0, edv - 20)))

const CURVES = [
  { name: 'Kontraktilität ↑', hints: ['Katecholamine', 'SV steigt bei gleicher Vorlast'], gain: 0.028, plateau: 115, color: 'var(--fig-art)', point: 120 },
  { name: 'normal', hints: ['EF ≈ 60 %', 'SV ≈ 70 ml bei EDV 120 ml'], gain: 0.018, plateau: 85, color: 'var(--fig-line)', point: 120 },
  { name: 'Kontraktilität ↓', hints: ['Herzinsuffizienz', 'Vorlast nur noch wenig wirksam'], gain: 0.009, plateau: 55, color: 'var(--fig-ven)', point: 170 },
]

export default function FrankStarling(props: FigureProps) {
  const x = (v: number) => PAD.l + (v / MAX_V) * (W - PAD.l - PAD.r)
  const y = (s: number) => H - PAD.b - (s / MAX_SV) * (H - PAD.t - PAD.b)

  const path = (gain: number, plateau: number) => {
    let d = ''
    for (let v = 20; v <= MAX_V; v += 2) d += `${v === 20 ? 'M' : 'L'}${x(v).toFixed(1)},${y(sv(v, gain, plateau)).toFixed(1)}`
    return d
  }

  return (
    <Figure title="Frank-Starling-Mechanismus" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Schlagvolumen in Abhängigkeit vom enddiastolischen Volumen bei drei Kontraktilitätszuständen">
        {[0, 30, 60, 90, 120].map((s) => (
          <g key={s}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(s)} y2={y(s)} className="grid" />
            <text x={PAD.l - 8} y={y(s) + 4} textAnchor="end" className="tick">
              {s}
            </text>
          </g>
        ))}
        {[0, 50, 100, 150, 200].map((v) => (
          <text key={v} x={x(v)} y={H - PAD.b + 18} textAnchor="middle" className="tick">
            {v}
          </text>
        ))}
        <text x={(PAD.l + W - PAD.r) / 2} y={H - 12} textAnchor="middle" className="axis-label">
          enddiastolisches Volumen [ml]
        </text>
        <text className="axis-label" transform={`translate(14 ${(PAD.t + H - PAD.b) / 2}) rotate(-90)`} textAnchor="middle">
          Schlagvolumen [ml]
        </text>

        {CURVES.map((c) => (
          <g key={c.name}>
            <path d={path(c.gain, c.plateau)} fill="none" stroke={c.color} strokeWidth="2.4" />
            <circle cx={x(c.point)} cy={y(sv(c.point, c.gain, c.plateau))} r="4" fill={c.color} />
          </g>
        ))}

        {/* Legende rechts, wie im Lehrbuch neben der Kurvenschar */}
        {CURVES.map((c, i) => (
          <g key={c.name} transform={`translate(${W - PAD.r + 12} ${PAD.t + 24 + i * 76})`}>
            <line x1="0" x2="22" y1="0" y2="0" stroke={c.color} strokeWidth="2.6" />
            <text x="0" y="20" className="fig-label">
              {c.name}
            </text>
            {c.hints.map((h, j) => (
              <text key={h} x="0" y={36 + j * 13} className="fig-note">
                {h.length > 20 ? h.slice(0, 20) : h}
              </text>
            ))}
          </g>
        ))}

        <line x1={PAD.l} x2={W - PAD.r} y1={y(0)} y2={y(0)} stroke="var(--fig-line)" strokeWidth="1.2" />
        <line x1={PAD.l} x2={PAD.l} y1={PAD.t} y2={y(0)} stroke="var(--fig-line)" strokeWidth="1.2" />
      </svg>
    </Figure>
  )
}
