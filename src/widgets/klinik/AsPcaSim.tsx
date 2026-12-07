import { useMemo, useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { Axes } from '../physio/lib/chart'
import { de, scales, type Frame } from '../physio/lib/scale'
import { PCA_LEVELS, simulatePca } from './models/akutschmerz'

/**
 * Patientenkontrollierte intravenöse Analgesie als Regelkreis: Die Patientin
 * fordert nur bei Schmerz einen Bolus an, sediert fordert sie nichts mehr an.
 * Eine Basalrate läuft dagegen unabhängig weiter und kann den Opioidspiegel
 * bei opioidnaiven Patienten über die Sedierungsschwelle treiben.
 */

const f: Frame = { w: 470, h: 280, pad: { l: 56, r: 14, t: 18, b: 46 }, x: [0, 12], y: [0, 24] }
const { sx, sy } = scales(f)

export default function AsPcaSim(props: FigureProps) {
  const [bolus, setBolus] = useState(2)
  const [lockout, setLockout] = useState(10)
  const [basal, setBasal] = useState(0)
  const r = useMemo(() => simulatePca({ bolus, lockout, basal, loading: 7.5 }), [bolus, lockout, basal])
  const path = r.points
    .filter((_, i) => i % 3 === 0)
    .map((p, i) => `${i ? 'L' : 'M'}${sx(p.t / 60).toFixed(1)},${sy(Math.min(24, p.amount)).toFixed(1)}`)
    .join('')
  const danger = r.max > PCA_LEVELS.sedation
  return (
    <Figure title="Patientenkontrollierte Analgesie als Regelkreis" interactive {...props}>
      <svg viewBox="0 0 720 280" className="chart" role="img" aria-label={`${r.boluses} Boli in 12 h, Höchstwert ${de(r.max, 1)} mg`}>
        <Axes f={f} xTicks={[0, 2, 4, 6, 8, 10, 12]} yTicks={[0, 6, 12, 18, 24]} xLabel="Stunden" yLabel="Opioid im Körper [mg]">
          <rect
            x={sx(0)}
            y={sy(PCA_LEVELS.sedation)}
            width={sx(12) - sx(0)}
            height={sy(PCA_LEVELS.meac) - sy(PCA_LEVELS.sedation)}
            fill="var(--brand-soft)"
            opacity={0.6}
          />
          <rect x={sx(0)} y={sy(24)} width={sx(12) - sx(0)} height={sy(PCA_LEVELS.apnoea) - sy(24)} fill="var(--bad)" opacity={0.12} />
          <text x={sx(11.9)} y={sy(PCA_LEVELS.sedation) + 14} textAnchor="end" className="fig-note">
            analgetischer Bereich
          </text>
          <text x={sx(11.9)} y={sy(PCA_LEVELS.apnoea) - 6} textAnchor="end" className="fig-note" style={{ fill: 'var(--bad)' }}>
            Atemdepression
          </text>
          <path d={path} fill="none" stroke={danger ? 'var(--bad)' : 'var(--fig-art)'} strokeWidth={2.2} />
          {r.points
            .filter((p) => p.bolus)
            .map((p) => (
              <line key={p.t} x1={sx(p.t / 60)} y1={sy(0)} x2={sx(p.t / 60)} y2={sy(0) - 8} stroke="var(--fig-ven)" strokeWidth={1.6} />
            ))}
        </Axes>
        <g transform="translate(510 40)">
          <text x={0} y={0} className="fig-note">
            angeforderte Boli in 12 h
          </text>
          <text x={0} y={26} className="fig-value" style={{ fontSize: 20, fill: 'var(--fig-ven)' }}>
            {r.boluses}
          </text>
          <text x={0} y={58} className="fig-note">
            Gesamtdosis
          </text>
          <text x={0} y={84} className="fig-value" style={{ fontSize: 20, fill: 'var(--text)' }}>
            {de(r.total, 0)} mg
          </text>
          <text x={0} y={116} className="fig-note">
            Höchstwert
          </text>
          <text x={0} y={142} className="fig-value" style={{ fontSize: 20, fill: danger ? 'var(--bad)' : 'var(--brand)' }}>
            {de(r.max, 1)} mg
          </text>
          <text x={0} y={166} className="fig-note" style={{ fill: danger ? 'var(--bad)' : 'var(--brand)' }}>
            {danger ? 'über der Sedierungsschwelle' : 'Regelkreis intakt'}
          </text>
        </g>
      </svg>
      <div className="controls">
        <Slider label="Bolus" min={0.5} max={4} step={0.5} value={bolus} onChange={setBolus} format={(v) => `${de(v, 1)} mg`} />
        <Slider label="Sperrintervall" min={5} max={30} step={1} value={lockout} onChange={setLockout} format={(v) => `${v} min`} />
        <Slider label="Basalrate" min={0} max={4} step={0.5} value={basal} onChange={setBasal} format={(v) => `${de(v, 1)} mg/h`} />
        <p className="muted small">
          Schematisch, Piritramid nach Titration mit 7,5 mg. Striche an der Zeitachse: angeforderte Boli. Eine Basalrate ist nur bei
          opioidgewöhnten Patienten zur Deckung des gewohnten Bedarfs vorgesehen.
        </p>
      </div>
    </Figure>
  )
}
