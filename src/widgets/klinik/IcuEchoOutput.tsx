import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { diameterErrorEffect, echoCardiacIndex, echoCardiacOutput, echoStrokeVolume, lvotArea } from './models/hemodynamics'

/**
 * Herzzeitvolumen aus dem linksventrikulären Ausflusstrakt: Der Querschnitt
 * wird aus dem Durchmesser berechnet, das Geschwindigkeits-Zeit-Integral aus
 * dem Dopplerprofil. Das Produkt ist die Schlagdistanz mal Fläche, also das
 * Schlagvolumen.
 */

const W = 720
const H = 320
const BSA = 1.9

const de = (v: number, d = 1) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

export default function IcuEchoOutput(props: FigureProps) {
  const [diameter, setDiameter] = useState(2)
  const [vti, setVti] = useState(18)
  const [rate, setRate] = useState(80)

  const area = lvotArea(diameter)
  const sv = echoStrokeVolume(diameter, vti)
  const co = echoCardiacOutput(diameter, vti, rate)
  const ci = echoCardiacIndex(diameter, vti, rate, BSA)
  const low = ci < 2.2

  // Zylinder: Länge entspricht dem Geschwindigkeits-Zeit-Integral, Höhe dem Durchmesser.
  const cx = 150
  const cy = 120
  const radius = diameter * 26
  const length = vti * 9

  return (
    <Figure title="Herzzeitvolumen aus dem linksventrikulären Ausflusstrakt" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Herzindex ${de(ci, 2)} Liter pro Minute und Quadratmeter`}>
        <text x={40} y={28} className="fig-label">
          Schlagdistanz × Querschnitt
        </text>

        {/* Querschnitt des Ausflusstrakts */}
        <circle cx={cx} cy={cy} r={radius} fill="var(--fig-art)" opacity={0.18} stroke="var(--fig-art)" />
        <line x1={cx - radius} x2={cx + radius} y1={cy} y2={cy} stroke="var(--fig-art)" strokeDasharray="4 3" />
        <text x={cx} y={cy + radius + 20} textAnchor="middle" className="fig-note">
          Durchmesser {de(diameter, 1)} cm · Fläche {de(area, 2)} cm²
        </text>

        {/* Zylinder als Schlagvolumen */}
        <rect x={cx + radius + 24} y={cy - radius} width={length} height={radius * 2} fill="var(--fig-art)" opacity={0.28} />
        <line x1={cx + radius + 24} x2={cx + radius + 24 + length} y1={cy} y2={cy} stroke="var(--fig-art)" strokeWidth={2} />
        <text x={cx + radius + 24 + length / 2} y={cy - radius - 10} textAnchor="middle" className="fig-note">
          VTI {de(vti, 0)} cm
        </text>
        <text x={cx + radius + 24 + length / 2} y={cy + radius + 20} textAnchor="middle" className="fig-value" style={{ fontSize: 13 }}>
          Schlagvolumen {de(sv, 0)} ml
        </text>

        {/* Zahlenspalte */}
        <g>
          {[
            { t: 'Schlagvolumen', v: `${de(sv, 0)} ml`, n: 'normal 60–100 ml' },
            { t: 'Herzzeitvolumen', v: `${de(co, 1)} l/min`, n: `Herzfrequenz ${rate}/min` },
            { t: 'Herzindex', v: `${de(ci, 2)} l/min/m²`, n: low ? 'unter 2,2: niedriges Herzzeitvolumen' : `Körperoberfläche ${de(BSA, 1)} m²` },
          ].map((row, i) => (
            <g key={row.t} transform={`translate(0 ${216 + i * 28})`}>
              <text x={40} y={0} className="fig-note">
                {row.t}
              </text>
              <text x={250} y={0} textAnchor="end" className="fig-value" style={{ fontSize: 14, fill: i === 2 && low ? 'var(--bad)' : 'var(--text)' }}>
                {row.v}
              </text>
              <text x={266} y={0} className="fig-note">
                {row.n}
              </text>
            </g>
          ))}
        </g>

        <text x={40} y={H - 28} className="fig-note">
          Ein um 0,2 cm zu groß gemessener Durchmesser hebt das Ergebnis um {de(diameterErrorEffect(diameter, diameter + 0.2) * 100, 0)} %.
        </text>
        <text x={40} y={H - 10} className="fig-note">
          Der Durchmesser geht quadratisch ein, das Geschwindigkeits-Zeit-Integral nur einfach.
        </text>
      </svg>
      <div className="controls">
        <Slider label="Durchmesser des Ausflusstrakts" min={1.6} max={2.6} step={0.1} value={diameter} onChange={setDiameter} format={(v) => `${de(v, 1)} cm`} />
        <Slider label="Geschwindigkeits-Zeit-Integral" min={8} max={28} step={1} value={vti} onChange={setVti} format={(v) => `${v} cm`} />
        <Slider label="Herzfrequenz" min={40} max={140} step={5} value={rate} onChange={setRate} format={(v) => `${v}/min`} />
        <p className="muted small">
          Gemessen wird der Durchmesser in der parasternal langen Achse unmittelbar unterhalb der Aortenklappe, das
          Geschwindigkeits-Zeit-Integral im apikalen Fünfkammerblick mit gepulstem Doppler an derselben Stelle. Weil sich der Querschnitt
          kaum ändert, genügt im Verlauf die Messung des Integrals allein.
        </p>
      </div>
    </Figure>
  )
}
