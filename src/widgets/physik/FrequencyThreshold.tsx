import Figure, { type FigureProps } from '../../components/Figure'
import { Axes } from '../physio/lib/chart'
import { scales, type Frame } from '../physio/lib/scale'
import { relativeThreshold } from './models/elektro'

/**
 * Die Flimmerschwelle hängt von der Frequenz ab. Am niedrigsten ist sie im
 * Bereich der Netzfrequenz (50–60 Hz); oberhalb von etwa 1 kHz steigt sie
 * steil an. Deshalb kann die Elektrochirurgie mit Strömen im Bereich von
 * Ampere bei Frequenzen von 0,3 bis 3 MHz arbeiten, ohne das Herz zu erregen.
 */

const f: Frame = { w: 640, h: 280, pad: { l: 56, r: 16, t: 20, b: 46 }, x: [0, 7], y: [0, 5] }
const { sx, sy } = scales(f)
const d = Array.from({ length: 141 }, (_, i) => {
  const lf = i * 0.05
  const v = Math.log10(relativeThreshold(10 ** lf))
  return `${i ? 'L' : 'M'}${sx(lf).toFixed(1)},${sy(Math.min(5, v)).toFixed(1)}`
}).join('')

const FREQ_LABEL: Record<number, string> = {
  0: '1 Hz',
  1: '10 Hz',
  2: '100 Hz',
  3: '1 kHz',
  4: '10 kHz',
  5: '100 kHz',
  6: '1 MHz',
  7: '10 MHz',
}

export default function FrequencyThreshold(props: FigureProps) {
  return (
    <Figure title="Flimmerschwelle und Frequenz" {...props}>
      <svg
        viewBox="0 0 720 280"
        className="chart"
        role="img"
        aria-label="Relative Flimmerschwelle mit Minimum bei Netzfrequenz und starkem Anstieg im Hochfrequenzbereich"
      >
        <Axes
          f={f}
          xTicks={[0, 1, 2, 3, 4, 5, 6, 7]}
          yTicks={[0, 1, 2, 3, 4, 5]}
          xLabel="Frequenz"
          yLabel="Schwelle (relativ)"
          xFormat={(x) => FREQ_LABEL[x] ?? ''}
          yFormat={(y) => (y === 0 ? '1' : `10${['', '¹', '²', '³', '⁴', '⁵'][y]}`)}
        >
          <rect x={sx(5.48)} y={sy(5)} width={sx(6.48) - sx(5.48)} height={sy(0) - sy(5)} fill="var(--violet-soft)" opacity={0.8} />
          <text x={sx(5.98)} y={sy(4.7)} textAnchor="middle" className="fig-value" style={{ fill: 'var(--violet)', fontSize: 10.5 }}>
            Elektrochirurgie
          </text>
          <line
            x1={sx(Math.log10(50))}
            y1={sy(0)}
            x2={sx(Math.log10(50))}
            y2={sy(2.2)}
            stroke="var(--bad)"
            strokeWidth={1}
            strokeDasharray="3 3"
          />
          <text
            x={sx(Math.log10(50))}
            y={sy(2.35)}
            textAnchor="middle"
            className="fig-value"
            style={{ fill: 'var(--bad)', fontSize: 10.5 }}
          >
            Netz 50 Hz
          </text>
          <path d={d} fill="none" stroke="var(--brand)" strokeWidth={2.4} />
        </Axes>
        <text x={710} y={274} textAnchor="end" className="fig-note" style={{ fontSize: 9.5, fontStyle: 'italic' }}>
          schematisch
        </text>
      </svg>
    </Figure>
  )
}
