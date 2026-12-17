import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { PACU_OPIOIDS, type PacuOpioid, peakTime, stacksDoses, titrationCourse } from './models/pacu'

/**
 * Titration eines Opioids im Aufwachraum. Jeder Bolus erreicht seinen Wirkort
 * erst nach einigen Minuten; wird vor dem Wirkmaximum nachinjiziert, addieren
 * sich die Spitzen.
 */

const W = 640
const H = 370
const PAD = { l: 50, r: 18, t: 18, b: 92 }
const MINUTES = 60
const Y_MAX = 14
const ANALGESIE = 2.5
const ATEMDEPRESSION = 8

const de = (v: number, d = 0) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

export default function PacuTitration(props: FigureProps) {
  const [drug, setDrug] = useState<PacuOpioid>(PACU_OPIOIDS[0])
  const [interval, setInterval] = useState(10)
  const [boluses, setBoluses] = useState(3)

  const course = titrationCourse(drug, drug.bolusMg, interval, boluses, MINUTES)
  const peak = Math.max(...course)
  const peakAt = course.indexOf(peak)
  const stacking = stacksDoses(drug, interval) && boluses > 1
  const tooHigh = peak > ATEMDEPRESSION

  const x = (t: number) => PAD.l + (t / MINUTES) * (W - PAD.l - PAD.r)
  const y = (v: number) => PAD.t + (1 - Math.min(v, Y_MAX) / Y_MAX) * (H - PAD.t - PAD.b)
  const path = course.map((v, t) => `${t ? 'L' : 'M'}${x(t).toFixed(1)},${y(v).toFixed(1)}`).join('')

  return (
    <Figure title="Titration eines Opioids im Aufwachraum" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Wirkspitze ${de(peak, 1)} Einheiten nach ${peakAt} Minuten`}>
        {[0, 2, 4, 6, 8, 10, 12, 14].map((v) => (
          <g key={v}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} className="grid" />
            <text x={PAD.l - 8} y={y(v) + 4} textAnchor="end" className="tick">
              {v}
            </text>
          </g>
        ))}
        {[0, 10, 20, 30, 40, 50, 60].map((t) => (
          <text key={t} x={x(t)} y={H - PAD.b + 18} textAnchor="middle" className="tick">
            {t}
          </text>
        ))}
        <text x={(PAD.l + W - PAD.r) / 2} y={H - PAD.b + 40} textAnchor="middle" className="axis-label">
          Zeit nach dem ersten Bolus [min]
        </text>
        <text className="axis-label" transform={`translate(14 ${(PAD.t + H - PAD.b) / 2}) rotate(-90)`} textAnchor="middle">
          Wirkspiegel am Wirkort
        </text>

        {/* Zielbereich und Gefahrenschwelle */}
        <rect x={PAD.l} y={y(ATEMDEPRESSION)} width={W - PAD.l - PAD.r} height={y(ANALGESIE) - y(ATEMDEPRESSION)} fill="var(--brand)" opacity={0.1} />
        <line x1={PAD.l} x2={W - PAD.r} y1={y(ATEMDEPRESSION)} y2={y(ATEMDEPRESSION)} stroke="var(--bad)" strokeDasharray="5 4" />
        <text x={W - PAD.r} y={y(ATEMDEPRESSION) - 6} textAnchor="end" className="fig-note" style={{ fill: 'var(--bad)' }}>
          Sedierung und Atemdepression
        </text>
        <text x={PAD.l + 6} y={y(ANALGESIE) - 6} className="fig-note">
          Analgesie
        </text>

        {/* Boli */}
        {Array.from({ length: boluses }, (_, i) => i * interval)
          .filter((t) => t <= MINUTES)
          .map((t) => (
            <line key={t} x1={x(t)} x2={x(t)} y1={PAD.t} y2={H - PAD.b} stroke="var(--fig-line)" strokeDasharray="2 4" />
          ))}

        <path d={path} className="fig-art" />
        <circle cx={x(peakAt)} cy={y(peak)} r={4} fill={tooHigh ? 'var(--bad)' : 'var(--brand)'} />

        <text x={PAD.l} y={H - 26} className="fig-note" style={{ fill: tooHigh ? 'var(--bad)' : 'var(--text)' }}>
          {boluses} × {de(drug.bolusMg, drug.bolusMg < 1 ? 2 : 0)} mg {drug.label} alle {interval} min · Spitze {de(peak, 1)} Einheiten
          nach {peakAt} min
        </text>
        <text x={PAD.l} y={H - 8} className="fig-note">
          Wirkmaximum eines einzelnen Bolus nach {de(peakTime(drug), 0)} min
          {stacking ? ' · davor nachinjiziert: die Spitzen addieren sich' : ''}
        </text>
      </svg>
      <div className="controls">
        <div className="chips row">
          {PACU_OPIOIDS.map((d) => (
            <button key={d.id} type="button" className={d.id === drug.id ? 'chip on' : 'chip'} onClick={() => setDrug(d)}>
              {d.label}
            </button>
          ))}
        </div>
        <Slider label="Abstand der Boli" min={3} max={20} step={1} value={interval} onChange={setInterval} format={(v) => `${v} min`} />
        <Slider label="Anzahl der Boli" min={1} max={5} step={1} value={boluses} onChange={setBoluses} format={(v) => `${v}`} />
        <p className="muted small">
          Die Einheiten sind willkürlich und bilden den Verlauf ab, nicht eine Konzentration. Titriert wird nach Wirkung: Nach jedem Bolus
          wird das Wirkmaximum abgewartet, bevor nachinjiziert wird. Fentanyl erreicht es nach wenigen Minuten und ist deshalb im
          Aufwachraum gut steuerbar, wirkt aber kurz; Piritramid und Morphin verführen dazu, zu früh nachzugeben.
        </p>
      </div>
    </Figure>
  )
}
