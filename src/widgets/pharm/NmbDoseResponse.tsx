import Figure, { type FigureProps } from '../../components/Figure'
import { Axes } from './lib/pkChart'
import { de, path, scales, type Frame } from './lib/pkScale'
import { occupancyFromTwitch, tofRatio, twitch } from './models/relaxanzien'

/**
 * Zwei Kurven, eine Aussage: Die TOF-Ratio fällt früher und kehrt später
 * zurück als die Einzelzuckung. Das ist der Grund, warum nur die gemessene
 * Ratio eine Restblockade ausschließt.
 */

const f: Frame = { w: 680, h: 350, pad: { l: 58, r: 148, t: 22, b: 58 }, x: [0.1, 3], y: [0, 1], logX: true }

const CURVE_T1: [number, number][] = []
const CURVE_TOF: [number, number][] = []
const CURVE_OCC: [number, number][] = []
for (let u = 0.1; u <= 3.0001; u += 0.005) {
  CURVE_T1.push([u, twitch(u)])
  CURVE_TOF.push([u, tofRatio(u)])
  CURVE_OCC.push([u, occupancyFromTwitch(twitch(u))])
}

const ED50 = 0.52
const ED95 = 1

export default function NmbDoseResponse(props: FigureProps) {
  const { sx, sy } = scales(f)
  return (
    <Figure title="Wirkstärke, Einzelzuckung und TOF-Ratio" interactive={false} {...props}>
      <svg
        viewBox={`0 0 ${f.w} ${f.h}`}
        className="chart"
        role="img"
        aria-label="Dosis-Wirkungs-Kurven von Einzelzuckung, TOF-Ratio und Rezeptorbesetzung"
      >
        <Axes
          f={f}
          xTicks={[0.1, 0.25, 0.5, 1, 2, 3]}
          yTicks={[0, 0.25, 0.5, 0.75, 1]}
          xLabel="Wirkstärke am Wirkort [Vielfaches der ED95]"
          yLabel="Anteil des Ausgangswerts"
          xFormat={(v) => de(v, 2)}
          yFormat={(v) => de(v, 2)}
        />
        <path d={path(f, CURVE_OCC)} fill="none" stroke="var(--fig-tissue)" strokeWidth={1.8} strokeDasharray="2 4" />
        <path d={path(f, CURVE_T1)} fill="none" stroke="var(--fig-ven)" strokeWidth={2.4} />
        <path d={path(f, CURVE_TOF)} fill="none" stroke="var(--fig-art)" strokeWidth={2.4} />

        <g>
          <line x1={sx(0.26)} x2={sx(0.26)} y1={sy(twitch(0.26))} y2={sy(tofRatio(0.26))} stroke="var(--fig-line)" strokeWidth={1.2} />
          <text
            x={sx(0.27)}
            y={sy(0.82)}
            className="fig-note"
            paintOrder="stroke"
            stroke="var(--surface)"
            strokeWidth={4}
          >
            Zuckung voll, Ratio erst 0,65
          </text>
        </g>

        {[
          { u: ED50, label: 'ED50' },
          { u: ED95, label: 'ED95' },
        ].map((m) => (
          <g key={m.label}>
            <line x1={sx(m.u)} x2={sx(m.u)} y1={sy(0)} y2={sy(twitch(m.u))} stroke="var(--fig-line)" strokeWidth={1} strokeDasharray="4 4" />
            <text x={sx(m.u)} y={f.h - f.pad.b + 34} textAnchor="middle" className="fig-note">
              {m.label}
            </text>
          </g>
        ))}

        <g transform={`translate(${f.w - f.pad.r + 12} ${f.pad.t + 16})`}>
          <line x1={0} x2={22} y1={-4} y2={-4} stroke="var(--fig-ven)" strokeWidth={2.4} />
          <text x={28} className="fig-note">
            Einzelzuckung T1
          </text>
          <line x1={0} x2={22} y1={22} y2={22} stroke="var(--fig-art)" strokeWidth={2.4} />
          <text x={28} y={26} className="fig-note">
            TOF-Ratio T4/T1
          </text>
          <line x1={0} x2={22} y1={48} y2={48} stroke="var(--fig-tissue)" strokeWidth={1.8} strokeDasharray="2 4" />
          <text x={28} y={52} className="fig-note">
            Rezeptorbesetzung
          </text>
          <text y={92} className="fig-note">
            Sicherheitsreserve
          </text>
          <text y={112} className="fig-value">
            75 %
          </text>
          <text y={132} className="fig-note">
            bis die Zuckung fällt
          </text>
        </g>
      </svg>
    </Figure>
  )
}
