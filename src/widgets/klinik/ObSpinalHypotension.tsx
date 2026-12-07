import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { Axes } from '../physio/lib/chart'
import { de, scales, type Frame } from '../physio/lib/scale'
import { isTreatableHypotension, spinalSbp, type BpStrategy } from './models/geburt'

/**
 * Blutdruck nach Spinalanästhesie zur Sectio: Ohne Prophylaxe fällt der
 * systolische Druck häufig unter die Behandlungsschwelle; Kohydratation mildert
 * den Abfall, eine prophylaktische Phenylephrin-Infusion verhindert ihn meist.
 */

const BASE = 120
const f: Frame = { w: 470, h: 270, pad: { l: 56, r: 14, t: 18, b: 46 }, x: [0, 20], y: [60, 130] }
const { sx, sy } = scales(f)

const S: { id: BpStrategy; label: string; color: string }[] = [
  { id: 'keine', label: 'ohne Prophylaxe', color: 'var(--fig-art)' },
  { id: 'kohydratation', label: 'Kohydratation', color: 'var(--fig-cond)' },
  { id: 'phenylephrin', label: 'Phenylephrin-Infusion', color: 'var(--brand)' },
]

const path = (s: BpStrategy) =>
  Array.from({ length: 101 }, (_, i) => {
    const t = i / 5
    return `${i ? 'L' : 'M'}${sx(t).toFixed(1)},${sy(spinalSbp(BASE, t, s)).toFixed(1)}`
  }).join('')

export default function ObSpinalHypotension(props: FigureProps) {
  const [s, setS] = useState<BpStrategy>('keine')
  const nadir = spinalSbp(BASE, 20, s)
  const treat = isTreatableHypotension(BASE, nadir)
  return (
    <Figure title="Hypotonie nach Spinalanästhesie zur Sectio" interactive {...props}>
      <div className="chips row">
        {S.map((x) => (
          <button key={x.id} type="button" className={`chip ${x.id === s ? 'on' : ''}`} onClick={() => setS(x.id)}>
            {x.label}
          </button>
        ))}
      </div>
      <svg
        viewBox="0 0 720 270"
        className="chart"
        role="img"
        aria-label={`${S.find((x) => x.id === s)?.label}: tiefster Wert ${de(nadir, 0)} mmHg`}
      >
        <Axes
          f={f}
          xTicks={[0, 5, 10, 15, 20]}
          yTicks={[60, 80, 100, 120]}
          xLabel="Minuten nach spinaler Injektion"
          yLabel="systolisch [mmHg]"
        >
          <rect
            x={sx(0)}
            y={sy(0.9 * BASE)}
            width={sx(20) - sx(0)}
            height={sy(BASE) - sy(0.9 * BASE)}
            fill="var(--brand-soft)"
            opacity={0.6}
          />
          <line x1={sx(0)} y1={sy(100)} x2={sx(20)} y2={sy(100)} stroke="var(--bad)" strokeDasharray="5 4" />
          {S.filter((x) => x.id !== s).map((x) => (
            <path key={x.id} d={path(x.id)} fill="none" stroke={x.color} strokeWidth={1.4} opacity={0.35} />
          ))}
          <path d={path(s)} fill="none" stroke={S.find((x) => x.id === s)?.color} strokeWidth={2.8} />
        </Axes>
        <g transform="translate(510 44)">
          <text x={0} y={0} className="fig-note">
            Ausgangswert
          </text>
          <text x={0} y={24} className="fig-value" style={{ fontSize: 20, fill: 'var(--text)' }}>
            {BASE} mmHg
          </text>
          <text x={0} y={58} className="fig-note">
            tiefster Wert
          </text>
          <text x={0} y={84} className="fig-value" style={{ fontSize: 20, fill: treat ? 'var(--bad)' : 'var(--brand)' }}>
            {de(nadir, 0)} mmHg
          </text>
          <text x={0} y={104} className="fig-note" style={{ fill: treat ? 'var(--bad)' : 'var(--brand)' }}>
            {treat ? 'behandlungsbedürftig' : 'im Zielbereich'}
          </text>
          <rect x={0} y={128} width={14} height={10} fill="var(--brand-soft)" />
          <text x={20} y={137} className="fig-note" style={{ fontSize: 10.5 }}>
            Ziel ≥ 90 % des Ausgangswerts
          </text>
          <line x1={0} y1={156} x2={14} y2={156} stroke="var(--bad)" strokeDasharray="5 4" />
          <text x={20} y={160} className="fig-note" style={{ fontSize: 10.5 }}>
            100 mmHg
          </text>
        </g>
      </svg>
      <p className="muted small">
        Schematischer Verlauf. Behandlungsbedürftig ist ein Abfall um mehr als 20 % oder unter 100 mmHg systolisch.
      </p>
    </Figure>
  )
}
