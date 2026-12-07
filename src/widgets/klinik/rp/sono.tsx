import type { ReactNode } from 'react'

/**
 * Zeichenhilfen für schematische Ultraschallbilder. Die Schallbilder sind in
 * beiden Farbschemata dunkel wie am Gerät; Beschriftungen hell.
 */

export const SONO = {
  bg: '#0d0f10',
  soft: '#3a3d40',
  mid: '#6b6f73',
  bright: '#d9d9d6',
  fluid: '#050606',
  label: '#f3e7b3',
  needle: '#ffffff',
  la: '#1b2a3a',
}

export function SonoFrame({ x, y, w, h, children, id }: { x: number; y: number; w: number; h: number; id: string; children: ReactNode }) {
  return (
    <g>
      <defs>
        <clipPath id={`clip-${id}`}>
          <rect x={x} y={y} width={w} height={h} rx={6} />
        </clipPath>
        <pattern id={`speckle-${id}`} width="7" height="5" patternUnits="userSpaceOnUse">
          <rect width="7" height="5" fill={SONO.soft} />
          <circle cx="1.5" cy="1.5" r="0.7" fill={SONO.mid} />
          <circle cx="5" cy="3.6" r="0.5" fill={SONO.mid} />
        </pattern>
      </defs>
      <rect x={x} y={y} width={w} height={h} rx={6} fill={SONO.bg} />
      <g clipPath={`url(#clip-${id})`}>{children}</g>
    </g>
  )
}

export function SonoLabel({
  x,
  y,
  children,
  anchor = 'start',
}: {
  x: number
  y: number
  children: ReactNode
  anchor?: 'start' | 'middle' | 'end'
}) {
  return (
    <text x={x} y={y} textAnchor={anchor} style={{ fill: SONO.label, fontSize: 10.5, fontWeight: 600 }}>
      {children}
    </text>
  )
}

/** Nerv im Querschnitt: honigwabenartig (hypoechogene Faszikel in heller Hülle). */
export function NerveCross({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  const dots = [
    [0, 0],
    [-0.45, -0.3],
    [0.45, -0.3],
    [-0.45, 0.35],
    [0.45, 0.35],
    [0, -0.55],
    [0, 0.6],
  ]
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={SONO.bright} opacity={0.75} />
      {dots.map(([dx, dy], i) => (
        <circle key={i} cx={cx + dx * r} cy={cy + dy * r} r={r * 0.24} fill={SONO.fluid} />
      ))}
    </g>
  )
}

/** Wurzel des Plexus im Querschnitt: rund, hypoechogen mit heller Hülle. */
export function Root({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return <circle cx={cx} cy={cy} r={r} fill={SONO.fluid} stroke={SONO.bright} strokeWidth={1.6} />
}
