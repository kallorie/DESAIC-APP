import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { alphaOffset, imidazolePk, paco2AtTemp, pao2AtTemp, phAtTemp } from './models/acidbase'

/**
 * Temperaturabhängigkeit der Blutgase und der Unterschied zwischen
 * Alpha-stat und pH-stat. Das Analysegerät misst immer bei 37 °C; die
 * Kurven zeigen, welche Werte beim gekühlten Patienten tatsächlich
 * vorliegen und was die beiden Strategien daraus machen.
 */

const W = 760
const H = 340
const PAD = { l: 78, r: 56, t: 34, b: 52 }
const T_MIN = 18
const T_MAX = 38

const de = (v: number, d = 2) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

const x = (t: number) => PAD.l + ((t - T_MIN) / (T_MAX - T_MIN)) * (W - PAD.l - PAD.r)
// pH-Achse von 7,28 bis 7,78
const y = (ph: number) => H - PAD.b - ((ph - 7.28) / 0.5) * (H - PAD.t - PAD.b)
/** Versatz, mit dem der pK′ des Imidazols in dasselbe Fenster gezeichnet wird. */
const PK_SHIFT = 0.6

export default function AlphaStat(props: FigureProps) {
  const [temp, setTemp] = useState(28)
  const [strategy, setStrategy] = useState<'alpha' | 'phstat'>('alpha')

  const ph37 = 7.4
  const phPatient = phAtTemp(ph37, temp)
  const paco2 = paco2AtTemp(5.3, temp)
  const pao2 = pao2AtTemp(13.3, temp)
  const offset = alphaOffset(ph37, temp, strategy)
  const offset37 = alphaOffset(ph37, 37, 'alpha')

  const path = (f: (t: number) => number) => {
    const pts: string[] = []
    for (let t = T_MIN; t <= T_MAX + 0.001; t += 0.5) pts.push(`${x(t)},${y(f(t))}`)
    return `M ${pts.join(' L ')}`
  }

  return (
    <Figure title="Temperatur, Alpha-stat und pH-stat" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="pH des Blutes und pK′ des Imidazols über der Temperatur">
        <line x1={PAD.l} x2={W - PAD.r} y1={H - PAD.b} y2={H - PAD.b} stroke="var(--fig-line)" strokeWidth="1.4" />
        <line x1={PAD.l} x2={PAD.l} y1={PAD.t} y2={H - PAD.b} stroke="var(--fig-line)" strokeWidth="1.4" />

        {[7.3, 7.4, 7.5, 7.6, 7.7].map((v) => (
          <g key={v}>
            <line x1={PAD.l - 5} x2={PAD.l} y1={y(v)} y2={y(v)} stroke="var(--fig-line)" strokeWidth="1" />
            <text x={PAD.l - 10} y={y(v) + 4} textAnchor="end" className="fig-note">
              {de(v, 2)}
            </text>
          </g>
        ))}
        {[20, 25, 30, 35].map((t) => (
          <g key={t}>
            <line x1={x(t)} x2={x(t)} y1={H - PAD.b} y2={H - PAD.b + 5} stroke="var(--fig-line)" strokeWidth="1" />
            <text x={x(t)} y={H - PAD.b + 20} textAnchor="middle" className="fig-note">
              {t} °C
            </text>
          </g>
        ))}
        <text x={PAD.l} y={PAD.t - 14} className="fig-note">
          pH
        </text>

        {/* pH des Blutes bei der jeweiligen Temperatur, bezogen auf pH 7,40 bei 37 °C */}
        <path d={path((t) => phAtTemp(ph37, t))} className="fig-art" strokeWidth="2.2" />
        <text x={x(29.5)} y={y(phAtTemp(ph37, 29.5)) + 44} className="fig-label">
          pH beim Patienten
        </text>

        {/* pH-stat: am Patienten auf 7,40 titriert */}
        <path d={`M ${x(T_MIN)},${y(7.4)} L ${x(T_MAX)},${y(7.4)}`} className="fig-ven fig-dash" strokeWidth="2" />
        <text x={x(19.5)} y={y(7.4) - 10} className="fig-label">
          pH-stat: Ziel pH 7,40 beim Patienten
        </text>

        {/* pK' des Imidazols, nach oben versetzt, damit der parallele Verlauf sichtbar bleibt */}
        <path d={path((t) => imidazolePk(t) + PK_SHIFT)} className="fig-cond" strokeWidth="1.8" />
        <text x={x(19)} y={y(imidazolePk(19) + PK_SHIFT) - 12} className="fig-label">
          pK′ Imidazol (um {de(PK_SHIFT, 2)} verschoben)
        </text>

        <circle cx={x(temp)} cy={y(strategy === 'alpha' ? phPatient : 7.4)} r="6" fill="var(--fig-art)" />
        <line
          x1={x(temp)}
          x2={x(temp)}
          y1={PAD.t}
          y2={H - PAD.b}
          stroke="var(--fig-line)"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        <text x={PAD.l} y={H - 10} className="fig-note">
          Modell nach Severinghaus: ΔpH −0,0147, Δlog PaCO₂ +0,019, Δlog PaO₂ +0,031 je °C
        </text>
      </svg>

      <div className="controls">
        <Slider label="Temperatur des Patienten" value={temp} min={T_MIN} max={37} step={0.5} unit="°C" onChange={setTemp} format={(v) => de(v, 1)} />
        <div className="segmented">
          <button className={strategy === 'alpha' ? 'is-active' : ''} onClick={() => setStrategy('alpha')}>
            Alpha-stat
          </button>
          <button className={strategy === 'phstat' ? 'is-active' : ''} onClick={() => setStrategy('phstat')}>
            pH-stat
          </button>
        </div>
        <p className="muted small">
          {strategy === 'alpha'
            ? 'Alpha-stat: Die Probe wird bei 37 °C beurteilt und auf pH 7,40 und PaCO₂ 5,3 kPa geführt. Der pH des gekühlten Patienten liegt dann höher, der Ladungszustand der Proteine bleibt erhalten.'
            : 'pH-stat: Beurteilt wird bei der Temperatur des Patienten und auf pH 7,40 geführt. Das verlangt zusätzliches CO₂, erhöht die Hirndurchblutung und verschiebt den Abstand zum pK′ des Imidazols.'}
        </p>
      </div>

      <div className="readout">
        <div>
          <span className="muted small">pH (Patient)</span>
          <strong>{strategy === 'alpha' ? de(phPatient) : '7,40'}</strong>
          <span className="muted small">gemessen bei 37 °C: 7,40</span>
        </div>
        <div>
          <span className="muted small">PaCO₂ (Patient)</span>
          <strong>{de(paco2, 1)} kPa</strong>
          <span className="muted small">bei 37 °C gemessen: 5,3 kPa</span>
        </div>
        <div>
          <span className="muted small">PaO₂ (Patient)</span>
          <strong>{de(pao2, 1)} kPa</strong>
          <span className="muted small">bei 37 °C gemessen: 13,3 kPa</span>
        </div>
        <div>
          <span className="muted small">pH − pK′ Imidazol</span>
          <strong className={Math.abs(offset - offset37) > 0.1 ? 'right' : ''}>{de(offset)}</strong>
          <span className="muted small">bei 37 °C: {de(offset37)}</span>
        </div>
      </div>
    </Figure>
  )
}
