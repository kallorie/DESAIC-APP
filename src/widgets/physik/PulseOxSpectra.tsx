import Figure, { type FigureProps } from '../../components/Figure'
import { Axes } from '../physio/lib/chart'
import { de, scales, type Frame } from '../physio/lib/scale'

/**
 * Absorptionsspektren von oxygeniertem und desoxygeniertem Hämoglobin im
 * roten und infraroten Bereich (logarithmische Skala, gerundete
 * Literaturwerte). Bei 660 nm absorbiert desoxygeniertes, bei 940 nm
 * oxygeniertes Hämoglobin stärker; am isosbestischen Punkt (≈ 805 nm) sind
 * beide gleich.
 */

const HBO2: [number, number][] = [
  [600, 3200],
  [630, 610],
  [660, 320],
  [700, 290],
  [750, 520],
  [805, 850],
  [850, 1060],
  [900, 1200],
  [940, 1210],
  [1000, 1100],
]
const HB: [number, number][] = [
  [600, 14700],
  [630, 5150],
  [660, 3230],
  [700, 1800],
  [750, 1400],
  [805, 850],
  [850, 690],
  [900, 760],
  [940, 690],
  [1000, 400],
]

const f: Frame = { w: 520, h: 290, pad: { l: 56, r: 16, t: 20, b: 46 }, x: [600, 1000], y: [2, 4.3] }
const { sx, sy } = scales(f)
const line = (pts: [number, number][]) =>
  pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(Math.log10(y)).toFixed(1)}`).join('')

export default function PulseOxSpectra(props: FigureProps) {
  return (
    <Figure title="Absorptionsspektren des Hämoglobins" {...props}>
      <svg
        viewBox="0 0 720 290"
        className="chart"
        role="img"
        aria-label="Extinktion von Oxy- und Desoxyhämoglobin zwischen 600 und 1000 nm"
      >
        <Axes
          f={f}
          xTicks={[600, 700, 800, 900, 1000]}
          yTicks={[2, 3, 4]}
          xLabel="Wellenlänge [nm]"
          yLabel="Extinktion (log)"
          xFormat={(x) => de(x, 0)}
          yFormat={(y) => (y === 2 ? '10²' : y === 3 ? '10³' : '10⁴')}
        >
          {[660, 940].map((w) => (
            <g key={w}>
              <rect
                x={sx(w) - 6}
                y={sy(4.3)}
                width={12}
                height={sy(2) - sy(4.3)}
                fill={w === 660 ? 'var(--bad-soft)' : 'var(--violet-soft)'}
                opacity={0.8}
              />
              <text x={sx(w)} y={sy(4.3) - 4} textAnchor="middle" className="fig-value" style={{ fill: 'var(--text)', fontSize: 10.5 }}>
                {w} nm
              </text>
            </g>
          ))}
          <path d={line(HB)} fill="none" stroke="var(--fig-ven)" strokeWidth={2.2} />
          <path d={line(HBO2)} fill="none" stroke="var(--fig-art)" strokeWidth={2.2} />
          <circle cx={sx(805)} cy={sy(Math.log10(850))} r={4} fill="var(--text)" />
          <text x={sx(805)} y={sy(Math.log10(850)) + 18} textAnchor="middle" className="fig-note" style={{ fontSize: 10 }}>
            isosbestisch
          </text>
        </Axes>
        <g transform="translate(560 70)">
          <rect x={0} y={-10} width={12} height={12} rx={2} fill="var(--fig-art)" />
          <text x={20} y={0} className="fig-value" style={{ fill: 'var(--text)', fontSize: 11 }}>
            Oxy-Hb
          </text>
          <rect x={0} y={20} width={12} height={12} rx={2} fill="var(--fig-ven)" />
          <text x={20} y={30} className="fig-value" style={{ fill: 'var(--text)', fontSize: 11 }}>
            Desoxy-Hb
          </text>
          <text x={0} y={70} className="fig-note" style={{ fontSize: 10.5 }}>
            660 nm (rot):
          </text>
          <text x={0} y={86} className="fig-note" style={{ fontSize: 10.5 }}>
            Desoxy-Hb absorbiert mehr
          </text>
          <text x={0} y={112} className="fig-note" style={{ fontSize: 10.5 }}>
            940 nm (infrarot):
          </text>
          <text x={0} y={128} className="fig-note" style={{ fontSize: 10.5 }}>
            Oxy-Hb absorbiert mehr
          </text>
        </g>
      </svg>
    </Figure>
  )
}
