import Figure, { type FigureProps } from '../../components/Figure'
import { AGENTS } from './models/inhalation'

/**
 * Meyer-Overton-Beziehung: Öl-Gas-Verteilungskoeffizient gegen MAC, beide
 * logarithmisch. Die Punkte liegen nahe einer Gerade mit der Steigung −1, das
 * Produkt aus Potenz und Lipophilie ist also annähernd konstant.
 */

const W = 620
const H = 340
const PAD = { l: 64, r: 28, t: 24, b: 56 }

// Dekaden der Achsen
const X0 = 0 // log10(1)
const X1 = 3 // log10(1000)
const Y0 = -1 // log10(0,1 Vol.-%)
const Y1 = 3 // log10(1000 Vol.-%)

const de = (v: number, d = 1) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

export default function MeyerOverton(props: FigureProps) {
  const x = (oel: number) => PAD.l + ((Math.log10(oel) - X0) / (X1 - X0)) * (W - PAD.l - PAD.r)
  const y = (mac: number) => H - PAD.b - ((Math.log10(mac) - Y0) / (Y1 - Y0)) * (H - PAD.t - PAD.b)

  // Ausgleichsgerade: Produkt MAC · Öl-Gas im Mittel der halogenierten Substanzen
  const halogeniert = AGENTS.filter((a) => a.dichte)
  const produkt = halogeniert.reduce((s, a) => s + a.mac * a.oelGas, 0) / halogeniert.length

  return (
    <Figure title="Meyer-Overton-Beziehung" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Doppelt logarithmische Darstellung von MAC gegen Öl-Gas-Verteilungskoeffizient">
        {[0, 1, 2, 3].map((d) => (
          <g key={`x${d}`}>
            <line x1={x(10 ** d)} x2={x(10 ** d)} y1={PAD.t} y2={H - PAD.b} className="grid" />
            <text x={x(10 ** d)} y={H - PAD.b + 18} textAnchor="middle" className="tick">
              {(10 ** d).toLocaleString('de-DE')}
            </text>
          </g>
        ))}
        {[-1, 0, 1, 2, 3].map((d) => (
          <g key={`y${d}`}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(10 ** d)} y2={y(10 ** d)} className="grid" />
            <text x={PAD.l - 8} y={y(10 ** d) + 4} textAnchor="end" className="tick">
              {10 ** d >= 1 ? (10 ** d).toLocaleString('de-DE') : de(10 ** d, 1)}
            </text>
          </g>
        ))}
        <text x={PAD.l + (W - PAD.l - PAD.r) / 2} y={H - 14} textAnchor="middle" className="axis-label">
          Öl-Gas-Verteilungskoeffizient
        </text>
        <text x={18} y={(H - PAD.b + PAD.t) / 2} textAnchor="middle" className="axis-label" transform={`rotate(-90 18 ${(H - PAD.b + PAD.t) / 2})`}>
          MAC50 [Vol.-%]
        </text>

        {/* Gerade MAC · Öl-Gas = konstant */}
        <path d={`M${x(1.2)},${y(produkt / 1.2)} L${x(900)},${y(produkt / 900)}`} className="fig-dash" />
        <text x={x(1.6)} y={y(produkt / 1.6) - 10} className="fig-note">
          MAC · λ(Öl/Gas) ≈ {de(produkt, 0)}
        </text>

        {AGENTS.map((a) => (
          <g key={a.key}>
            <circle cx={x(a.oelGas)} cy={y(a.mac)} r={5.5} fill={a.dichte ? 'var(--fig-art)' : 'var(--fig-ven)'} />
            <text x={x(a.oelGas) + 9} y={y(a.mac) + 4} className="fig-label">
              {a.name}
            </text>
          </g>
        ))}

        <text x={PAD.l + 6} y={PAD.t + 14} className="fig-note">
          Rot: halogenierte Substanzen · Blau: Lachgas und Xenon
        </text>
      </svg>
    </Figure>
  )
}
