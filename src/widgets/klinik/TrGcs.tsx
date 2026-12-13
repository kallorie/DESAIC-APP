import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { GCS_EYE, GCS_MOTOR, GCS_VERBAL, gcs, shtGrade } from './models/trauma'

/**
 * Glasgow Coma Scale: Summe aus Augenöffnen, verbaler und motorischer
 * Reaktion (3–15). Einteilung des Schädel-Hirn-Traumas und
 * Intubationsgrenze.
 */

const W = 720
const x = (s: number) => 30 + ((s - 3) / 12) * (W - 60)

export default function TrGcs(props: FigureProps) {
  const [eye, setEye] = useState(2)
  const [verbal, setVerbal] = useState(2)
  const [motor, setMotor] = useState(5)
  const score = gcs(eye, verbal, motor)
  const grade = shtGrade(score)
  const color = grade === 'schwer' ? 'var(--bad)' : grade === 'mittelschwer' ? 'var(--fig-cond)' : 'var(--brand)'
  const row = (label: string, items: string[], value: number, set: (n: number) => void) => (
    <div style={{ marginBottom: 6 }}>
      <p className="muted small" style={{ margin: '4px 0' }}>
        {label}
      </p>
      <div className="chips row">
        {items.map((t, i) => (
          <button key={t} type="button" className={`chip ${i + 1 === value ? 'on' : ''}`} onClick={() => set(i + 1)}>
            {i + 1} {t}
          </button>
        ))}
      </div>
    </div>
  )
  const bands = [
    { from: 3, to: 8.5, label: 'schwer (≤ 8)', tone: 'var(--bad)' },
    { from: 8.5, to: 13.5, label: 'mittelschwer (9–13)', tone: 'var(--fig-cond)' },
    { from: 13.5, to: 15, label: 'leicht', tone: 'var(--brand)' },
  ]
  return (
    <Figure title="Glasgow Coma Scale" interactive {...props}>
      {row('Augenöffnen', GCS_EYE, eye, setEye)}
      {row('Verbale Reaktion', GCS_VERBAL, verbal, setVerbal)}
      {row('Motorische Reaktion', GCS_MOTOR, motor, setMotor)}
      <svg viewBox={`0 0 ${W} 150`} className="chart" role="img" aria-label={`GCS ${score}: ${grade}es SHT`}>
        {bands.map((b) => (
          <g key={b.label}>
            <rect x={x(b.from)} y={44} width={x(b.to) - x(b.from)} height={34} fill={b.tone} opacity={0.18} stroke={b.tone} />
            <text x={(x(b.from) + x(b.to)) / 2} y={66} textAnchor="middle" className="fig-label" style={{ fontSize: 11.5 }}>
              {b.label}
            </text>
          </g>
        ))}
        {[3, 5, 8, 10, 13, 15].map((t) => (
          <text key={t} x={x(t)} y={96} textAnchor="middle" className="fig-note">
            {t}
          </text>
        ))}
        <line x1={x(score)} x2={x(score)} y1={34} y2={84} stroke={color} strokeWidth={3} />
        <circle cx={x(score)} cy={34} r={7} fill={color} />
        <text x={30} y={20} className="fig-value" style={{ fontSize: 17, fill: color }}>
          GCS {score} (E{eye} V{verbal} M{motor}): {grade}es SHT
        </text>
        <text x={30} y={128} className="fig-note" style={{ fill: score <= 8 ? 'var(--bad)' : 'var(--muted)' }}>
          {score <= 8
            ? 'GCS ≤ 8: Schutzreflexe unsicher → Intubation, Normoventilation, MAD ≥ 90 mmHg anstreben'
            : 'Engmaschig neu beurteilen: Abfall um 2 Punkte oder Pupillendifferenz → sofortige Bildgebung'}
        </text>
      </svg>
      <div className="controls">
        <p className="muted small">
          Gewertet wird die beste Reaktion, motorisch die der besseren Seite. Bei intubierten Patienten wird die verbale Komponente als „T“
          notiert. Die Pupillen (Weite, Seitendifferenz, Lichtreaktion) gehören immer dazu.
        </p>
      </div>
    </Figure>
  )
}
