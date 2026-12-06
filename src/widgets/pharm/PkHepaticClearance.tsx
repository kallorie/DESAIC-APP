import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { extractionRatio, hepaticClearance } from './models/pkpd'
import { Axes } from './lib/pkChart'
import { de, path, scales, type Frame } from './lib/pkScale'

/**
 * Hepatische Clearance in Abhängigkeit vom Leberblutfluss für Substanzen mit hoher
 * und niedriger Extraktionsrate (Well-stirred-Modell).
 */

const F: Frame = { w: 600, h: 330, pad: { l: 56, r: 150, t: 20, b: 50 }, x: [0, 3], y: [0, 3] }

const HIGH = { name: 'hohe Extraktion', hint: 'z. B. Propofol, Fentanyl', fu: 1, clint: 15 }
const LOW = { name: 'niedrige Extraktion', hint: 'z. B. Diazepam, Phenytoin', fu: 0.1, clint: 1.2 }

export default function PkHepaticClearance(props: FigureProps) {
  const [q, setQ] = useState(1.5)
  const [enzyme, setEnzyme] = useState(100)
  const { sx, sy } = scales(F)
  const qs = Array.from({ length: 121 }, (_, i) => 0.02 + i * 0.025)
  const f = enzyme / 100
  const curves = [
    { ...HIGH, color: 'fig-art', pts: qs.map((x) => [x, hepaticClearance(x, HIGH.fu, HIGH.clint * f)] as [number, number]) },
    { ...LOW, color: 'fig-ven', pts: qs.map((x) => [x, hepaticClearance(x, LOW.fu, LOW.clint * f)] as [number, number]) },
  ]
  const eHigh = extractionRatio(q, HIGH.fu, HIGH.clint * f)
  const eLow = extractionRatio(q, LOW.fu, LOW.clint * f)

  return (
    <Figure title="Hepatische Clearance und Leberblutfluss" interactive {...props}>
      <svg viewBox={`0 0 ${F.w} ${F.h}`} className="chart" role="img" aria-label={`Leberblutfluss ${de(q, 1)} l/min, Extraktionsraten ${de(eHigh, 2)} und ${de(eLow, 2)}`}>
        <Axes f={F} xTicks={[0, 0.5, 1, 1.5, 2, 2.5, 3]} yTicks={[0, 0.5, 1, 1.5, 2, 2.5, 3]} xLabel="Leberblutfluss [l/min]" yLabel="hepatische Clearance [l/min]" xFormat={(v) => de(v, 1)} yFormat={(v) => de(v, 1)}>
          <path d={path(F, [[0, 0], [3, 3]])} className="fig-dash" />
          <text x={sx(2.6)} y={sy(3) + 26} textAnchor="end" className="fig-note">
            Cl = Q (E = 1)
          </text>
          {curves.map((c) => (
            <path key={c.name} d={path(F, c.pts)} className={c.color} />
          ))}
          <line x1={sx(q)} x2={sx(q)} y1={F.pad.t} y2={sy(0)} stroke="var(--fig-cond)" strokeWidth="1.5" />
          <circle cx={sx(q)} cy={sy(hepaticClearance(q, HIGH.fu, HIGH.clint * f))} r="4" fill="var(--fig-art)" />
          <circle cx={sx(q)} cy={sy(hepaticClearance(q, LOW.fu, LOW.clint * f))} r="4" fill="var(--fig-ven)" />
        </Axes>
        {curves.map((c, i) => (
          <g key={c.name} transform={`translate(${F.w - F.pad.r + 14} ${F.pad.t + 30 + i * 80})`}>
            <line x1="0" x2="22" y1="0" y2="0" stroke={`var(--${c.color})`} strokeWidth="2.6" />
            <text x="0" y="18" className="fig-label">
              {c.name}
            </text>
            <text x="0" y="32" className="fig-note">
              {c.hint}
            </text>
            <text x="0" y="46" className="fig-value" style={{ fill: `var(--${c.color})` }}>
              E = {de(i === 0 ? eHigh : eLow, 2)}
            </text>
          </g>
        ))}
      </svg>
      <div className="controls">
        <Slider label="Leberblutfluss Q" value={q} min={0.3} max={3} step={0.1} unit="l/min" format={(v) => de(v, 1)} onChange={setQ} />
        <Slider label="Enzymaktivität (Induktion/Hemmung)" value={enzyme} min={25} max={300} step={5} unit="%" onChange={setEnzyme} />
        <p className="muted small">
          Bei hoher Extraktion begrenzt der Fluss die Clearance, Enzyminduktion oder -hemmung ändert wenig. Bei niedriger Extraktion ist es
          umgekehrt. Modellhafte Parameter.
        </p>
      </div>
    </Figure>
  )
}
