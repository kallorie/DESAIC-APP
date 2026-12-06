import type { ReactNode } from 'react'

/**
 * Gemeinsames Achsengerüst für die Kurvenabbildungen der Pharmakokinetik.
 * Liegt in lib/, damit es nicht als eigene MDX-Komponente registriert wird.
 */

import { de, scales, type Frame } from './pkScale'

export function Axes({
  f,
  xTicks,
  yTicks,
  xLabel,
  yLabel,
  xFormat = (v) => de(v),
  yFormat = (v) => de(v),
  children,
}: {
  f: Frame
  xTicks: number[]
  yTicks: number[]
  xLabel: string
  yLabel: string
  xFormat?: (v: number) => string
  yFormat?: (v: number) => string
  children?: ReactNode
}) {
  const { sx, sy } = scales(f)
  const { w, h, pad } = f
  return (
    <g>
      {yTicks.map((v) => (
        <g key={`y${v}`}>
          <line x1={pad.l} x2={w - pad.r} y1={sy(v)} y2={sy(v)} className="grid" />
          <text x={pad.l - 8} y={sy(v) + 4} textAnchor="end" className="tick">
            {yFormat(v)}
          </text>
        </g>
      ))}
      {xTicks.map((v) => (
        <text key={`x${v}`} x={sx(v)} y={h - pad.b + 18} textAnchor="middle" className="tick">
          {xFormat(v)}
        </text>
      ))}
      <text x={(pad.l + w - pad.r) / 2} y={h - 10} textAnchor="middle" className="axis-label">
        {xLabel}
      </text>
      <text className="axis-label" transform={`translate(14 ${(pad.t + h - pad.b) / 2}) rotate(-90)`} textAnchor="middle">
        {yLabel}
      </text>
      {children}
      <line x1={pad.l} x2={w - pad.r} y1={h - pad.b} y2={h - pad.b} stroke="var(--fig-line)" strokeWidth="1.2" />
      <line x1={pad.l} x2={pad.l} y1={pad.t} y2={h - pad.b} stroke="var(--fig-line)" strokeWidth="1.2" />
    </g>
  )
}
