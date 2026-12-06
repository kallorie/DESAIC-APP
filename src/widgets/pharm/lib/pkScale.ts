/** Skalen und Pfade für die Kurvenabbildungen der Pharmakokinetik. */

export interface Frame {
  w: number
  h: number
  pad: { l: number; r: number; t: number; b: number }
  x: [number, number]
  y: [number, number]
  /** Logarithmische Abszisse. */
  logX?: boolean
}

export const de = (v: number, d = 0) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

export function scales(f: Frame) {
  const { w, h, pad } = f
  const [x0, x1] = f.logX ? [Math.log10(f.x[0]), Math.log10(f.x[1])] : f.x
  const sx = (v: number) => {
    const vv = f.logX ? Math.log10(Math.max(v, f.x[0])) : v
    return pad.l + ((vv - x0) / (x1 - x0)) * (w - pad.l - pad.r)
  }
  const sy = (v: number) => h - pad.b - ((v - f.y[0]) / (f.y[1] - f.y[0])) * (h - pad.t - pad.b)
  return { sx, sy }
}

/** Polylinie aus Wertepaaren; Werte außerhalb des Wertebereichs werden abgeschnitten. */
export function path(f: Frame, pts: [number, number][]) {
  const { sx, sy } = scales(f)
  const clampY = (v: number) => Math.min(f.y[1], Math.max(f.y[0], v))
  return pts.map(([a, b], i) => `${i ? 'L' : 'M'}${sx(a).toFixed(1)},${sy(clampY(b)).toFixed(1)}`).join('')
}

