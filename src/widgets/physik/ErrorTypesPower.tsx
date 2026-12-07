import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { Axes } from '../physio/lib/chart'
import { de, scales, type Frame } from '../physio/lib/scale'
import { normalPdf, normalQuantile, power } from './models/statistik'

/**
 * Fehler 1. und 2. Art: Die Verteilung der Teststatistik unter der
 * Nullhypothese (kein Effekt) und unter der Alternativhypothese (wahrer
 * Effekt) überlappen. Die kritische Grenze legt α fest; der Anteil der
 * Alternativverteilung unterhalb der Grenze ist β, der Rest die Teststärke.
 * Größerer Effekt und größere Fallzahl trennen die Verteilungen.
 */

const f: Frame = { w: 470, h: 270, pad: { l: 30, r: 16, t: 20, b: 46 }, x: [-4, 8], y: [0, 0.45] }
const { sx, sy } = scales(f)
const ALPHA = 0.05

export default function ErrorTypesPower(props: FigureProps) {
  const [effect, setEffect] = useState(0.5)
  const [n, setN] = useState(30)
  const shift = effect / Math.sqrt(2 / n)
  const zc = normalQuantile(1 - ALPHA / 2)
  const pw = power(effect, n, ALPHA)

  const curve = (mu: number) =>
    Array.from({ length: 241 }, (_, i) => {
      const x = -4 + i * 0.05
      return `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(normalPdf(x, mu)).toFixed(1)}`
    }).join('')
  const area = (mu: number, a: number, b: number) => {
    const lo = Math.max(-4, a)
    const hi = Math.min(8, b)
    if (hi <= lo) return ''
    const pts = Array.from({ length: 81 }, (_, i) => {
      const x = lo + ((hi - lo) * i) / 80
      return `L${sx(x).toFixed(1)},${sy(normalPdf(x, mu)).toFixed(1)}`
    })
    return `M${sx(lo)},${sy(0)}${pts.join('')}L${sx(hi)},${sy(0)}Z`
  }

  return (
    <Figure title="Fehler 1. und 2. Art und Teststärke" interactive {...props}>
      <svg
        viewBox="0 0 720 270"
        className="chart"
        role="img"
        aria-label={`Teststärke ${de(pw * 100, 0)} Prozent bei Effekt ${de(effect, 2)} SD und ${n} je Gruppe`}
      >
        <Axes f={f} xTicks={[-2, 0, 2, 4, 6]} yTicks={[0]} xLabel="Teststatistik z" yLabel="" xFormat={(x) => de(x, 0)} yFormat={() => ''}>
          <path d={area(shift, zc, 8)} fill="var(--brand)" opacity={0.35} />
          <path d={area(shift, -4, zc)} fill="var(--warn)" opacity={0.45} />
          <path d={area(0, zc, 8)} fill="var(--bad)" opacity={0.7} />
          <path d={curve(0)} fill="none" stroke="var(--fig-line)" strokeWidth={1.8} />
          <path d={curve(shift)} fill="none" stroke="var(--brand)" strokeWidth={1.8} />
          <line x1={sx(zc)} y1={sy(0)} x2={sx(zc)} y2={sy(0.44)} stroke="var(--text)" strokeWidth={1} strokeDasharray="4 3" />
          <text x={sx(0)} y={sy(0.42)} textAnchor="middle" className="fig-note" style={{ fontSize: 10 }}>
            H₀
          </text>
          {shift < 7.5 && (
            <text x={sx(shift)} y={sy(0.42)} textAnchor="middle" className="fig-value" style={{ fill: 'var(--brand)', fontSize: 10 }}>
              H₁
            </text>
          )}
        </Axes>
        <g transform="translate(508 46)">
          <text x={0} y={0} className="fig-value" style={{ fill: 'var(--bad)', fontSize: 11 }}>
            α (Fehler 1. Art) = 5 %
          </text>
          <text x={0} y={28} className="fig-value" style={{ fill: 'var(--warn)', fontSize: 11 }}>
            β (Fehler 2. Art) = {de((1 - pw) * 100, 0)} %
          </text>
          <text x={0} y={70} className="fig-note">
            Teststärke 1 − β
          </text>
          <text x={0} y={98} className="fig-value" style={{ fontSize: 24, fill: pw >= 0.8 ? 'var(--brand)' : 'var(--text)' }}>
            {de(pw * 100, 0)} %
          </text>
          <text x={0} y={124} className="fig-note" style={{ fontSize: 10.5 }}>
            zweiseitig, α = 0,05
          </text>
        </g>
      </svg>
      <div className="controls">
        <Slider
          label="Effektgröße"
          value={effect}
          min={0.1}
          max={1.2}
          step={0.05}
          unit="SD"
          format={(v) => de(v, 2)}
          onChange={setEffect}
        />
        <Slider label="Fallzahl je Gruppe" value={n} min={5} max={200} step={5} format={(v) => de(v, 0)} onChange={setN} />
        <p className="muted small">
          Ein nicht signifikantes Ergebnis einer Studie mit geringer Teststärke belegt nicht, dass kein Effekt besteht. Üblich ist eine
          geplante Teststärke von 80 bis 90 %.
        </p>
      </div>
    </Figure>
  )
}
