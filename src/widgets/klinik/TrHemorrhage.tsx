import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { de } from '../physio/lib/scale'
import { BLOOD_VOLUME, HEM_CLASSES, hemClass, typicalVitals } from './models/trauma'

/**
 * Hämorrhagischer Schock: Blutungsklassen nach ATLS. Mit zunehmendem
 * Blutverlust steigen Herzfrequenz und Schockindex, der systolische Druck
 * fällt typischerweise erst ab Klasse III.
 */

const ROWS: { key: 'loss' | 'hr' | 'bp' | 'rr' | 'mind' | 'urine'; label: string }[] = [
  { key: 'loss', label: 'Verlust' },
  { key: 'hr', label: 'Herzfrequenz' },
  { key: 'bp', label: 'Blutdruck' },
  { key: 'rr', label: 'Atemfrequenz' },
  { key: 'mind', label: 'Bewusstsein' },
  { key: 'urine', label: 'Urin' },
]

export default function TrHemorrhage(props: FigureProps) {
  const [loss, setLoss] = useState(25)
  const [kg, setKg] = useState(80)
  const cls = hemClass(loss)
  const info = HEM_CLASSES[cls - 1]
  const v = typicalVitals(loss)
  const ml = Math.round(((loss / 100) * BLOOD_VOLUME.erwachsen * kg) / 50) * 50
  const color = cls >= 3 ? 'var(--bad)' : cls === 2 ? 'var(--fig-cond)' : 'var(--brand)'
  return (
    <Figure title="Blutungsklassen nach ATLS" interactive {...props}>
      <svg
        viewBox="0 0 720 300"
        className="chart"
        role="img"
        aria-label={`Verlust ${loss} %: Klasse ${info.roman}, Schockindex ${de(v.si, 1)}`}
      >
        {ROWS.map((r, i) => (
          <text key={r.key} x={10} y={66 + i * 28} className="fig-note">
            {r.label}
          </text>
        ))}
        {HEM_CLASSES.map((c, j) => {
          const on = c.cls === cls
          const x = 116 + j * 151
          return (
            <g key={c.cls}>
              <rect
                x={x}
                y={14}
                width={143}
                height={198}
                rx={8}
                fill={on ? 'color-mix(in srgb, var(--brand) 14%, var(--surface))' : 'var(--surface)'}
                stroke={on ? color : 'var(--fig-line)'}
                strokeWidth={on ? 2.5 : 1}
              />
              <text x={x + 10} y={38} className="fig-label">
                Klasse {c.roman}
              </text>
              {ROWS.map((r, i) => (
                <text
                  key={r.key}
                  x={x + 10}
                  y={66 + i * 28}
                  className="fig-note"
                  style={{ fontSize: r.key === 'bp' || r.key === 'mind' ? 10.5 : undefined }}
                >
                  {r.key === 'bp' && c.cls === 2 ? 'syst. normal' : c[r.key]}
                </text>
              ))}
            </g>
          )
        })}
        <g transform="translate(10 240)">
          <text x={0} y={0} className="fig-note">
            Verlust
          </text>
          <text x={0} y={24} className="fig-value" style={{ fontSize: 17, fill: color }}>
            ≈ {de(ml)} ml
          </text>
          <text x={170} y={0} className="fig-note">
            typisch HF / syst.
          </text>
          <text x={170} y={24} className="fig-value" style={{ fontSize: 17, fill: 'var(--text)' }}>
            {v.hr} / {v.sys} mmHg
          </text>
          <text x={370} y={0} className="fig-note">
            Schockindex HF/syst.
          </text>
          <text x={370} y={24} className="fig-value" style={{ fontSize: 17, fill: v.si >= 1 ? 'var(--bad)' : 'var(--text)' }}>
            {de(v.si, 1)}
          </text>
          <text x={540} y={0} className="fig-note">
            Blutvolumen
          </text>
          <text x={540} y={24} className="fig-value" style={{ fontSize: 17, fill: 'var(--text)' }}>
            {de((BLOOD_VOLUME.erwachsen * kg) / 1000, 1)} l
          </text>
        </g>
      </svg>
      <div className="controls">
        <Slider label="Blutverlust" min={0} max={50} step={1} value={loss} onChange={setLoss} format={(x) => `${x} % des Blutvolumens`} />
        <Slider label="Körpergewicht" min={50} max={120} step={5} value={kg} onChange={setKg} format={(x) => `${x} kg`} />
        <p className="muted small">
          <strong>Vorgehen:</strong> {info.therapy}. Blutvolumen Erwachsener etwa 70 ml/kg, Kinder 80, Säuglinge 90 ml/kg. Junge Patienten
          kompensieren lange; Betablocker, Schrittmacher und hohes Alter verschleiern die Tachykardie.
        </p>
      </div>
    </Figure>
  )
}
