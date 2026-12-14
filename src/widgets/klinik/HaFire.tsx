import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { de } from '../physio/lib/scale'
import { airwayFireRisk } from './models/hnoauge'

/**
 * Brandtrias im Atemweg bei Laserchirurgie: Oxidans, Brennstoff und
 * Zündquelle, mit den beeinflussbaren Faktoren der Anästhesie.
 */

export default function HaFire(props: FigureProps) {
  const [fio2, setFio2] = useState(0.5)
  const [n2o, setN2o] = useState(false)
  const [laserTube, setLaserTube] = useState(true)
  const [salineCuff, setSalineCuff] = useState(false)
  const r = airwayFireRisk({ fio2, n2o, laserTube, salineCuff })
  const color = r.level === 'hoch' ? 'var(--bad)' : r.level === 'erhöht' ? 'var(--fig-cond)' : 'var(--brand)'
  const oxOn = fio2 > 0.3 || n2o
  const fuelOn = !laserTube || !salineCuff
  const tri = [
    { label: 'Oxidans', sub: 'O₂, N₂O', x: 120, y: 30, on: oxOn },
    { label: 'Brennstoff', sub: 'Tubus, Tupfer', x: 40, y: 170, on: fuelOn },
    { label: 'Zündquelle', sub: 'Laser, Kauter', x: 200, y: 170, on: true },
  ]
  return (
    <Figure title="Atemwegsbrand bei Laserchirurgie" interactive {...props}>
      <div className="chips row">
        <button type="button" className={`chip ${n2o ? 'on' : ''}`} onClick={() => setN2o(!n2o)}>
          Lachgas
        </button>
        <button type="button" className={`chip ${laserTube ? 'on' : ''}`} onClick={() => setLaserTube(!laserTube)}>
          Laserschutztubus
        </button>
        <button type="button" className={`chip ${salineCuff ? 'on' : ''}`} onClick={() => setSalineCuff(!salineCuff)}>
          Cuff mit Kochsalz
        </button>
      </div>
      <svg viewBox="0 0 720 240" className="chart" role="img" aria-label={`Brandrisiko ${r.level}`}>
        <path d="M 160 60 L 80 190 L 240 190 Z" fill="none" stroke="var(--fig-grid)" strokeWidth={2} />
        {tri.map((t) => (
          <g key={t.label}>
            <circle
              cx={t.x + 40}
              cy={t.y + 22}
              r={42}
              fill={t.on ? 'color-mix(in srgb, var(--bad) 22%, var(--surface))' : 'var(--surface)'}
              stroke={t.on ? 'var(--bad)' : 'var(--fig-line)'}
              strokeWidth={t.on ? 2.5 : 1}
            />
            <text x={t.x + 40} y={t.y + 20} textAnchor="middle" className="fig-label" style={{ fontSize: 11.5 }}>
              {t.label}
            </text>
            <text x={t.x + 40} y={t.y + 35} textAnchor="middle" className="fig-note" style={{ fontSize: 9.5 }}>
              {t.sub}
            </text>
          </g>
        ))}
        <g transform="translate(320,30)">
          <text x={0} y={0} className="fig-note">
            Brandrisiko
          </text>
          <text x={0} y={26} className="fig-value" style={{ fontSize: 18, fill: color }}>
            {r.level}
          </text>
          {r.advice.map((a, i) => (
            <text key={a} x={0} y={60 + i * 20} className="fig-note">
              {'· ' + a}
            </text>
          ))}
        </g>
      </svg>
      <div className="controls">
        <Slider label="FiO₂" min={0.21} max={1} step={0.01} value={fio2} onChange={setFio2} format={(v) => de(v, 2)} />
        <p className="muted small">
          Bei Brand: Laser stopp, Beatmung und Gasfluss unterbrechen, Tubus entfernen, Kochsalz in den Atemweg, danach mit Luft beatmen,
          Bronchoskopie und erneute Intubation. Die Reihenfolge von Gasstopp und Extubation folgt den lokalen Vorgaben; beides geschieht
          sofort.
        </p>
      </div>
    </Figure>
  )
}
