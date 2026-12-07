import Figure, { type FigureProps } from '../../components/Figure'
import { Axes } from './lib/chart'
import { de, scales, type Frame } from './lib/scale'

/**
 * Das Altern senkt die funktionelle Reserve der Organsysteme. Der Ruhewert
 * bleibt oft lange normal, doch die Fähigkeit, auf eine Belastung zu reagieren,
 * nimmt stetig ab. Perioperativer Stress trifft so auf eine schmale Reserve.
 */

const f: Frame = { w: 560, h: 280, pad: { l: 56, r: 24, t: 24, b: 46 }, x: [20, 90], y: [0, 100] }
const { sx, sy } = scales(f)

// Maximale Leistungsfähigkeit fällt mit dem Alter, Ruhebedarf bleibt konstant
const maxLine: [number, number][] = Array.from({ length: 15 }, (_, i) => {
  const age = 20 + i * 5
  return [age, Math.max(30, 100 - (age - 20) * 0.9)]
})
const restLine: [number, number][] = [
  [20, 35],
  [90, 35],
]

function line(pts: [number, number][]) {
  return pts.map(([a, b], i) => `${i ? 'L' : 'M'}${sx(a).toFixed(1)},${sy(b).toFixed(1)}`).join('')
}

export default function AgingReserve(props: FigureProps) {
  return (
    <Figure title="Funktionelle Reserve im Alter" {...props}>
      <svg viewBox="0 0 700 280" className="chart" role="img" aria-label="Abnahme der funktionellen Reserve mit dem Alter">
        <Axes
          f={f}
          xTicks={[20, 40, 60, 80, 90]}
          yTicks={[0, 25, 50, 75, 100]}
          xLabel="Alter [Jahre]"
          yLabel="Organleistung [%]"
          xFormat={(v) => de(v, 0)}
          yFormat={(v) => de(v, 0)}
        >
          {/* Reserve als Fläche zwischen Ruhebedarf und Maximum */}
          <path d={`${line(maxLine)} L ${sx(90).toFixed(1)},${sy(35).toFixed(1)} L ${sx(20).toFixed(1)},${sy(35).toFixed(1)} Z`} fill="var(--brand)" opacity={0.1} />
          <path d={line(maxLine)} fill="none" stroke="var(--fig-art)" strokeWidth={2.4} />
          <path d={line(restLine)} fill="none" stroke="var(--fig-ven)" strokeWidth={1.8} strokeDasharray="5 4" />
          <text x={sx(44)} y={sy(72)} className="fig-value" style={{ fill: 'var(--fig-art)' }}>
            maximale Leistung
          </text>
          <text x={sx(60)} y={sy(28)} className="fig-value" style={{ fill: 'var(--fig-ven)' }}>
            Ruhebedarf
          </text>
          <text x={sx(30)} y={sy(50)} className="fig-note">
            Reserve
          </text>
        </Axes>
      </svg>
    </Figure>
  )
}
