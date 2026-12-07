import Figure, { type FigureProps } from '../../components/Figure'
import { Axes } from '../physio/lib/chart'
import { de, scales, type Frame } from '../physio/lib/scale'
import { thermistorResistance, thermocoupleVoltage } from './models/monitoring'

/**
 * Elektrische Temperaturfühler: Der Widerstand eines NTC-Thermistors fällt
 * nichtlinear mit steigender Temperatur, ist aber im physiologischen Bereich
 * sehr empfindlich. Das Thermoelement liefert nach dem Seebeck-Effekt eine
 * der Temperaturdifferenz annähernd proportionale Spannung.
 */

const fL: Frame = { w: 340, h: 260, pad: { l: 54, r: 14, t: 24, b: 46 }, x: [0, 50], y: [0, 35] }
const fR: Frame = { w: 340, h: 260, pad: { l: 54, r: 14, t: 24, b: 46 }, x: [0, 50], y: [0, 2] }
const L = scales(fL)
const R = scales(fR)

const ntc = Array.from(
  { length: 51 },
  (_, i) => `${i ? 'L' : 'M'}${L.sx(i).toFixed(1)},${L.sy(thermistorResistance(i) / 1000).toFixed(1)}`,
).join('')
const tc = `M${R.sx(0)},${R.sy(0)}L${R.sx(50)},${R.sy(thermocoupleVoltage(50) / 1000)}`

export default function TemperatureSensors(props: FigureProps) {
  return (
    <Figure title="Thermistor und Thermoelement" {...props}>
      <svg viewBox="0 0 720 260" className="chart" role="img" aria-label="Kennlinien von NTC-Thermistor und Thermoelement">
        <text x={60} y={14} className="fig-value" style={{ fill: 'var(--text)', fontSize: 11.5 }}>
          NTC-Thermistor
        </text>
        <Axes
          f={fL}
          xTicks={[0, 25, 50]}
          yTicks={[0, 10, 20, 30]}
          xLabel="Temperatur [°C]"
          yLabel="Widerstand [kΩ]"
          xFormat={(x) => de(x, 0)}
          yFormat={(y) => de(y, 0)}
        >
          <rect x={L.sx(34)} y={L.sy(35)} width={L.sx(42) - L.sx(34)} height={L.sy(0) - L.sy(35)} fill="var(--brand-soft)" opacity={0.6} />
          <path d={ntc} fill="none" stroke="var(--fig-art)" strokeWidth={2.2} />
        </Axes>
        <g transform="translate(370 0)">
          <text x={60} y={14} className="fig-value" style={{ fill: 'var(--text)', fontSize: 11.5 }}>
            Thermoelement (Cu/Konstantan)
          </text>
          <Axes
            f={fR}
            xTicks={[0, 25, 50]}
            yTicks={[0, 1, 2]}
            xLabel="Temperaturdifferenz [K]"
            yLabel="Spannung [mV]"
            xFormat={(x) => de(x, 0)}
            yFormat={(y) => de(y, 0)}
          >
            <path d={tc} fill="none" stroke="var(--fig-ven)" strokeWidth={2.2} />
          </Axes>
        </g>
      </svg>
    </Figure>
  )
}
