import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Schwellenmodell des Delirs nach Inouye: Je vulnerabler der Patient, desto
 * geringer muss die auslösende Noxe sein. Die Punktwerte sind schematisch,
 * kein validierter Score.
 */

const PRED = ['Alter > 70 Jahre', 'kognitive Einschränkung / Demenz', 'Frailty', 'Seh- oder Hörminderung', 'Alkoholabusus', 'Delir in der Vorgeschichte']
const PREC = [
  'Notfalleingriff',
  'großer Eingriff, lange Dauer',
  'Benzodiazepine, Anticholinergika',
  'Burst Suppression im EEG',
  'unzureichende Analgesie',
  'Hypoxie, Infektion, Elektrolytstörung',
]

const W = 560
const H = 300
const P = { l: 56, r: 20, t: 20, b: 50 }
const K = 10

export default function GerDeliriumModel(props: FigureProps) {
  const [pred, setPred] = useState<boolean[]>([true, false, true, false, false, false])
  const [prec, setPrec] = useState<boolean[]>([false, true, true, false, false, false])
  const vx = 1 + pred.filter(Boolean).length
  const vy = 1 + prec.filter(Boolean).length
  const x = (v: number) => P.l + ((v - 1) / 6) * (W - P.l - P.r)
  const y = (v: number) => H - P.b - ((v - 1) / 6) * (H - P.t - P.b)
  const curve: string[] = []
  for (let v = K / 7; v <= 7.001; v += 0.05) curve.push(`${x(v).toFixed(1)},${y(Math.min(7, K / v)).toFixed(1)}`)
  const area = `M${x(7)},${y(7)} L${curve.join(' L')} L${x(7)},${y(K / 7)} Z`
  const risk = vx * vy >= K
  const toggle = (arr: boolean[], set: (a: boolean[]) => void, i: number) => set(arr.map((b, j) => (j === i ? !b : b)))
  return (
    <Figure title="Schwellenmodell des postoperativen Delirs" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Vulnerabilität ${vx}, Noxe ${vy}, ${risk ? 'oberhalb' : 'unterhalb'} der Delirschwelle`}>
        <path d={area} fill="var(--fig-art)" opacity={0.15} />
        <polyline points={curve.join(' ')} className="fig-art" />
        <line x1={P.l} x2={W - P.r} y1={H - P.b} y2={H - P.b} className="fig-line" />
        <line x1={P.l} x2={P.l} y1={P.t} y2={H - P.b} className="fig-line" />
        <text x={(W + P.l) / 2} y={H - 16} textAnchor="middle" className="axis-label">
          Vulnerabilität (prädisponierende Faktoren) →
        </text>
        <text className="axis-label" transform={`translate(18 ${(H - P.b + P.t) / 2}) rotate(-90)`} textAnchor="middle">
          Schwere der Noxe →
        </text>
        <text x={x(6.6)} y={y(6.6)} textAnchor="end" className="fig-label">
          Delir
        </text>
        <text x={x(1.3)} y={y(1.4)} className="fig-label">
          kein Delir
        </text>
        <circle cx={x(vx)} cy={y(vy)} r={8} fill={risk ? 'var(--fig-art)' : 'var(--fig-ven)'} stroke="var(--surface)" strokeWidth={2} />
      </svg>
      <div className="controls">
        <div className="row" style={{ alignItems: 'flex-start' }}>
          <div style={{ flex: '1 1 220px' }}>
            <p className="small">
              <strong>prädisponierend</strong>
            </p>
            {PRED.map((t, i) => (
              <label key={t} className="small" style={{ display: 'block' }}>
                <input type="checkbox" checked={pred[i]} onChange={() => toggle(pred, setPred, i)} /> {t}
              </label>
            ))}
          </div>
          <div style={{ flex: '1 1 220px' }}>
            <p className="small">
              <strong>auslösend</strong>
            </p>
            {PREC.map((t, i) => (
              <label key={t} className="small" style={{ display: 'block' }}>
                <input type="checkbox" checked={prec[i]} onChange={() => toggle(prec, setPrec, i)} /> {t}
              </label>
            ))}
          </div>
        </div>
        <p className="muted small">
          {risk ? 'Oberhalb der Schwelle: hohes Delirrisiko.' : 'Unterhalb der Schwelle.'} Schematische Darstellung; prädisponierende
          Faktoren sind kaum beeinflussbar, auslösende zum großen Teil schon.
        </p>
      </div>
    </Figure>
  )
}
