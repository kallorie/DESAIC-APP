import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { de } from '../physio/lib/scale'
import { capacitiveReactance, leakageCurrentUa } from './models/elektro'

/**
 * Ein Gerätekabel bildet gegen Erde einen Kondensator. Dessen Blindwiderstand
 * fällt mit steigender Frequenz, sodass auch ohne jeden Isolationsfehler ein
 * Ableitstrom fließt — der Grund für die Grenzwerte der Anwendungsteile und
 * für die kapazitive Kopplung in der Hochfrequenzchirurgie.
 */

const X0 = 56
const W = 420
const H = 250
const Y0 = 40
const YH = 150
const LOG_F_MIN = 1 // 10 Hz
const LOG_F_MAX = 6 // 1 MHz
const LOG_I_MIN = 0 // 1 µA
const LOG_I_MAX = 6 // 1 A

const fx = (f: number) => X0 + ((Math.log10(f) - LOG_F_MIN) / (LOG_F_MAX - LOG_F_MIN)) * W
const iy = (ua: number) => Y0 + YH - ((Math.log10(Math.max(ua, 1)) - LOG_I_MIN) / (LOG_I_MAX - LOG_I_MIN)) * YH

const TICKS: [number, string][] = [
  [10, '10 Hz'],
  [1000, '1 kHz'],
  [100000, '100 kHz'],
  [1000000, '1 MHz'],
]

export default function AcImpedance(props: FigureProps) {
  const [capacitance, setCapacitance] = useState(1)
  const [freq, setFreq] = useState(50)
  const voltage = 230
  const xc = capacitiveReactance(freq, capacitance * 1e-9)
  const leak = leakageCurrentUa(voltage, freq, capacitance)
  const path = Array.from({ length: 101 }, (_, i) => {
    const f = 10 ** (LOG_F_MIN + (i / 100) * (LOG_F_MAX - LOG_F_MIN))
    return `${i ? 'L' : 'M'}${fx(f).toFixed(1)},${iy(leakageCurrentUa(voltage, f, capacitance)).toFixed(1)}`
  }).join('')
  const fmtOhm = (v: number) => (v > 1e6 ? `${de(v / 1e6, 1)} MΩ` : v > 1000 ? `${de(v / 1000, 1)} kΩ` : `${de(v, 0)} Ω`)
  const fmtA = (ua: number) => (ua >= 1e6 ? `${de(ua / 1e6, 2)} A` : ua >= 1000 ? `${de(ua / 1000, 1)} mA` : `${de(ua, 0)} µA`)
  return (
    <Figure title="Kapazitiver Blindwiderstand und Ableitstrom" interactive {...props}>
      <svg viewBox={`0 0 720 ${H}`} className="chart" role="img" aria-label={`Bei ${freq} Hz fließen ${fmtA(leak)}`}>
        <rect x={X0} y={Y0} width={W} height={Math.max(0, iy(500) - Y0)} fill="var(--bad)" opacity={0.1} />
        <line x1={X0} y1={iy(500)} x2={X0 + W} y2={iy(500)} stroke="var(--bad)" strokeWidth={1.2} strokeDasharray="4 3" />
        <text x={X0 + 6} y={iy(500) - 8} className="fig-note" style={{ fill: 'var(--bad)' }}>
          500 µA · Typ CF erlaubt 10 µA
        </text>
        <line x1={X0} y1={Y0 + YH} x2={X0 + W} y2={Y0 + YH} stroke="var(--fig-line)" strokeWidth={1.2} />
        <line x1={X0} y1={Y0} x2={X0} y2={Y0 + YH} stroke="var(--fig-line)" strokeWidth={1.2} />
        {TICKS.map(([f, label]) => (
          <g key={f}>
            <line x1={fx(f)} y1={Y0 + YH} x2={fx(f)} y2={Y0 + YH + 5} stroke="var(--fig-line)" strokeWidth={1.2} />
            <text x={fx(f)} y={Y0 + YH + 20} textAnchor="middle" className="fig-note">
              {label}
            </text>
          </g>
        ))}
        {([
          [1, '1 µA'],
          [1000, '1 mA'],
          [1e6, '1 A'],
        ] as [number, string][]).map(([ua, label]) => (
          <g key={ua}>
            <text x={X0 - 8} y={iy(ua) + 4} textAnchor="end" className="fig-note">
              {label}
            </text>
          </g>
        ))}
        <path d={path} fill="none" stroke="var(--fig-art)" strokeWidth={2.2} />
        <circle cx={fx(freq)} cy={iy(leak)} r={5} fill="var(--fig-ven)" />
        <text x={X0} y={H - 12} className="fig-note">
          230 V · Kabelkapazität {de(capacitance, 1)} nF gegen Erde · doppelt logarithmisch
        </text>
        <g transform="translate(506 52)">
          <text x={0} y={0} className="fig-note">
            Blindwiderstand bei {freq >= 1000 ? `${de(freq / 1000, 0)} kHz` : `${freq} Hz`}
          </text>
          <text x={0} y={24} className="fig-value" style={{ fontSize: 18 }}>
            {fmtOhm(xc)}
          </text>
          <text x={0} y={58} className="fig-note">
            Ableitstrom
          </text>
          <text x={0} y={82} className="fig-value" style={{ fontSize: 18, fill: leak > 500 ? 'var(--bad)' : 'var(--fig-ven)' }}>
            {fmtA(leak)}
          </text>
          <text x={0} y={116} className="fig-note">
            Scheitelwert der Netzspannung
          </text>
          <text x={0} y={138} className="fig-note">
            230 V · √2 = 325 V
          </text>
        </g>
      </svg>
      <div className="controls">
        <Slider
          label="Frequenz"
          min={1}
          max={6}
          step={0.1}
          value={Math.log10(freq)}
          onChange={(v) => setFreq(Math.round(10 ** v))}
          format={() => (freq >= 1000 ? `${de(freq / 1000, 1)} kHz` : `${freq} Hz`)}
        />
        <Slider
          label="Kapazität gegen Erde"
          min={0.1}
          max={10}
          step={0.1}
          value={capacitance}
          onChange={setCapacitance}
          format={(v) => `${de(v, 1)} nF`}
        />
        <p className="muted small">
          Bei Netzfrequenz ist der Blindwiderstand so groß, dass nur Mikroampere fließen. Bei den 0,3 bis 3 MHz der
          Hochfrequenzchirurgie sinkt er um mehrere Größenordnungen: Dann genügt die Kapazität zwischen einem Instrumentenschaft und
          dem umgebenden Gewebe, um Strom zu übertragen, ohne dass ein Kontakt besteht.
        </p>
      </div>
    </Figure>
  )
}
