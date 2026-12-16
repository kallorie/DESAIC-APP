import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { gasExpansion, inspiredPO2, o2Supply, type VentDrive, ventO2Consumption } from './models/notfaelle'

/**
 * Intensivtransport: Sauerstoffvorrat und Reichweite für ein Transport-
 * beatmungsgerät sowie Ausdehnung eingeschlossener Gase und inspiratorischer
 * O₂-Partialdruck in der Höhe (Hubschrauber, Kabinendruck im Flugzeug).
 */

export default function NfTransport(props: FigureProps) {
  const [mv, setMv] = useState(8)
  const [fio2, setFio2] = useState(100)
  const [drive, setDrive] = useState<VentDrive>('pneumatisch')
  const [cyl, setCyl] = useState(10)
  const [bar, setBar] = useState(200)
  const [trip, setTrip] = useState(60)
  const [height, setHeight] = useState(1500)
  const use = ventO2Consumption(mv, fio2 / 100, drive)
  const s = o2Supply(cyl, bar, use)
  const enough = s.minutes >= 2 * trip
  const exp = gasExpansion(height)
  const pio2 = inspiredPO2(height, 0.21)
  const pio2Sea = inspiredPO2(0, 0.21)
  const barW = 300
  const fill = Math.min(s.minutes / (3 * trip), 1)
  return (
    <Figure title="Intensivtransport: Sauerstoffvorrat und Höhe" interactive {...props}>
      <div className="chips row">
        {(['pneumatisch', 'turbine'] as const).map((k) => (
          <button key={k} type="button" className={`chip ${k === drive ? 'on' : ''}`} onClick={() => setDrive(k)}>
            {k === 'pneumatisch' ? 'pneumatischer Antrieb' : 'Turbine'}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 720 250" className="chart" role="img" aria-label={`Reichweite ${Math.round(s.minutes)} min, Gasausdehnung Faktor ${exp.toFixed(2)}`}>
        <text x={14} y={24} className="fig-label">
          Sauerstoff
        </text>
        <text x={14} y={46} className="fig-note">
          Vorrat {cyl} l × {bar} bar = {s.litres.toLocaleString('de-DE')} l · Verbrauch {use.toLocaleString('de-DE', { maximumFractionDigits: 1 })} l/min
        </text>
        <rect x={14} y={60} width={barW} height={26} rx={4} fill="var(--fig-fill)" stroke="var(--fig-line)" />
        <rect x={14} y={60} width={barW * fill} height={26} rx={4} fill={enough ? 'var(--fig-ven)' : 'var(--bad)'} opacity={0.75} />
        {[1, 2].map((k) => (
          <g key={k}>
            <line x1={14 + (barW * k) / 3} x2={14 + (barW * k) / 3} y1={54} y2={92} stroke="var(--fig-line)" strokeDasharray="3 2" />
            <text x={14 + (barW * k) / 3} y={106} textAnchor="middle" className="fig-note">
              {k === 1 ? 'Fahrzeit' : 'doppelte Fahrzeit'}
            </text>
          </g>
        ))}
        <text x={14} y={134} className="fig-value" style={{ fontSize: 17, fill: enough ? 'var(--text)' : 'var(--bad)' }}>
          Reichweite {Number.isFinite(s.minutes) ? Math.round(s.minutes).toLocaleString('de-DE') : '∞'} min
        </text>
        <text x={14} y={156} className="fig-note">
          {enough ? 'reicht für mindestens die doppelte Transportzeit' : 'zu knapp: weitere Flasche oder größere Reserve'}
        </text>
        {/* Höhe */}
        <g transform="translate(400 0)">
          <text x={0} y={24} className="fig-label">
            Höhe {height.toLocaleString('de-DE')} m
          </text>
          {(() => {
            const r0 = 26
            const r1 = r0 * Math.cbrt(exp)
            return (
              <g transform="translate(70 110)">
                <circle r={r0} fill="none" stroke="var(--fig-line)" strokeDasharray="4 3" />
                <circle r={r1} fill="color-mix(in srgb, var(--fig-art) 14%, var(--surface))" stroke="var(--fig-art)" strokeWidth={2} />
                <text y={4} textAnchor="middle" className="fig-label" style={{ fontSize: 12 }}>
                  × {exp.toLocaleString('de-DE', { maximumFractionDigits: 2 })}
                </text>
                <text y={r1 + 18} textAnchor="middle" className="fig-note">
                  Volumen Gasraum
                </text>
              </g>
            )
          })()}
          <text x={160} y={80} className="fig-note">
            Cuff, Pneumothorax, Luft
          </text>
          <text x={160} y={96} className="fig-note">
            im Schädel oder Darm
          </text>
          <text x={160} y={136} className="fig-label">
            PIO₂ bei Raumluft
          </text>
          <text x={160} y={158} className="fig-value" style={{ fontSize: 15 }}>
            {pio2.toLocaleString('de-DE', { maximumFractionDigits: 1 })} kPa
          </text>
          <text x={160} y={176} className="fig-note">
            Meereshöhe {pio2Sea.toLocaleString('de-DE', { maximumFractionDigits: 1 })} kPa
          </text>
        </g>
      </svg>
      <div className="controls">
        <Slider label="Atemminutenvolumen" min={3} max={20} step={0.5} value={mv} onChange={setMv} format={(v) => `${v.toLocaleString('de-DE')} l/min`} />
        <Slider label="FiO₂" min={21} max={100} step={1} value={fio2} onChange={setFio2} format={(v) => `${v} %`} />
        <Slider label="Flaschenvolumen" min={2} max={10} step={1} value={cyl} onChange={setCyl} format={(v) => `${v} l`} />
        <Slider label="Fülldruck" min={20} max={200} step={10} value={bar} onChange={setBar} format={(v) => `${v} bar`} />
        <Slider label="Geplante Transportzeit" min={10} max={180} step={5} value={trip} onChange={setTrip} format={(v) => `${v} min`} />
        <Slider label="Höhe bzw. Kabinenhöhe" min={0} max={3000} step={100} value={height} onChange={setHeight} format={(v) => `${v.toLocaleString('de-DE')} m`} />
        <p className="muted small">
          Vereinfachte Rechnung ohne Leckage und Restdruck. Geplant wird mit mindestens der doppelten Transportzeit. Hubschrauber fliegen
          meist bis etwa 1.500 m, Verkehrsflugzeuge halten einen Kabinendruck entsprechend 1.800–2.400 m: Eingeschlossene Gase dehnen sich
          um den Faktor 1,2–1,35 aus, der inspiratorische O₂-Partialdruck sinkt entsprechend.
        </p>
      </div>
    </Figure>
  )
}
