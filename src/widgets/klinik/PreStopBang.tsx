import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { stopBangRisk } from './models/prepacu'

/**
 * STOP-BANG-Fragebogen zum Screening auf eine obstruktive Schlafapnoe:
 * acht Ja/Nein-Fragen, die Summe ordnet einer Risikokategorie zu.
 */

const ITEMS = [
  { k: 'S', t: 'Snoring', d: 'lautes Schnarchen' },
  { k: 'T', t: 'Tired', d: 'Tagesmüdigkeit' },
  { k: 'O', t: 'Observed', d: 'beobachtete Atempausen' },
  { k: 'P', t: 'Pressure', d: 'arterielle Hypertonie' },
  { k: 'B', t: 'BMI', d: 'BMI > 35 kg/m²' },
  { k: 'A', t: 'Age', d: 'Alter > 50 Jahre' },
  { k: 'N', t: 'Neck', d: 'Halsumfang > 40 cm' },
  { k: 'G', t: 'Gender', d: 'männliches Geschlecht' },
]

const W = 640
const H = 204

export default function PreStopBang(props: FigureProps) {
  const [on, setOn] = useState<boolean[]>([true, false, false, true, false, true, false, true])
  const total = on.filter(Boolean).length
  const risk = stopBangRisk(on)
  const cell = (W - 40) / 8
  const scaleX = (v: number) => 20 + (v / 8) * (W - 40)

  return (
    <Figure title="STOP-BANG-Fragebogen" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`STOP-BANG ${total} von 8 Punkten, Risiko ${risk}`}>
        {ITEMS.map((it, i) => {
          const x = 20 + i * cell
          return (
            <g key={it.k} onClick={() => setOn(on.map((v, k) => (k === i ? !v : v)))} style={{ cursor: 'pointer' }}>
              <rect x={x + 4} y={14} width={cell - 8} height={64} rx="8" fill={on[i] ? 'var(--fig-art)' : 'var(--surface)'} opacity={on[i] ? 0.85 : 1} stroke="var(--fig-line)" strokeWidth="1.2" />
              <text x={x + cell / 2} y={46} textAnchor="middle" className="fig-label" style={{ fontSize: 22, fill: on[i] ? 'var(--surface)' : 'var(--text)' }}>
                {it.k}
              </text>
              <text x={x + cell / 2} y={66} textAnchor="middle" className="fig-note" style={on[i] ? { fill: 'var(--surface)' } : undefined}>
                {it.t}
              </text>
            </g>
          )
        })}
        {/* Skala 0–8 */}
        <rect x={scaleX(0)} y={118} width={scaleX(3) - scaleX(0)} height={14} fill="var(--fig-ven)" opacity="0.35" />
        <rect x={scaleX(3)} y={118} width={scaleX(5) - scaleX(3)} height={14} fill="var(--fig-cond)" opacity="0.45" />
        <rect x={scaleX(5)} y={118} width={scaleX(8) - scaleX(5)} height={14} fill="var(--fig-art)" opacity="0.45" />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((v) => (
          <text key={v} x={scaleX(v)} y={162} textAnchor="middle" className="tick">
            {v}
          </text>
        ))}
        <text x={scaleX(1.5)} y={112} textAnchor="middle" className="fig-note">
          niedrig 0–2
        </text>
        <text x={scaleX(4)} y={112} textAnchor="middle" className="fig-note">
          intermediär 3–4
        </text>
        <text x={scaleX(6.5)} y={112} textAnchor="middle" className="fig-note">
          hoch 5–8
        </text>
        <path d={`M${scaleX(total)} 134 l-7 12 h14 Z`} fill="var(--fig-line)" />
        <text x={W / 2} y={192} textAnchor="middle" className="fig-label">
          {total} von 8 Punkten: Risiko einer mittel- bis schwergradigen OSA {risk}
        </text>
      </svg>
      <div className="controls">
        <div className="chips row">
          {ITEMS.map((it, i) => (
            <button key={it.k} className={`chip ${on[i] ? 'on' : ''}`} onClick={() => setOn(on.map((v, k) => (k === i ? !v : v)))}>
              {it.k}: {it.d}
            </button>
          ))}
        </div>
        <p className="muted small">
          Bei 3–4 Punkten gilt das Risiko als hoch, wenn mindestens zwei der vier STOP-Fragen zutreffen und zusätzlich BMI, Halsumfang oder
          männliches Geschlecht positiv sind.
        </p>
      </div>
    </Figure>
  )
}
