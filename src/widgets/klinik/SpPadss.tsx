import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { padss, type PadssKey } from './sp'

/** Modifizierter Post-Anesthetic Discharge Scoring System (PADSS) nach Chung als Rechner. */

const CATS: { key: PadssKey; label: string; opts: [string, string, string] }[] = [
  { key: 'vital', label: 'Vitalzeichen (Blutdruck, Puls)', opts: ['> 40 % vom Ausgangswert', '20–40 % vom Ausgangswert', '< 20 % vom Ausgangswert'] },
  { key: 'activity', label: 'Aktivität', opts: ['nicht gehfähig', 'braucht Hilfe', 'sicherer Gang, kein Schwindel'] },
  { key: 'nausea', label: 'Übelkeit und Erbrechen', opts: ['schwer, trotz Therapie', 'mäßig, mit i.v.-Therapie', 'gering, orale Therapie'] },
  { key: 'pain', label: 'Schmerz', opts: ['—', 'nicht akzeptabel', 'akzeptabel, orale Analgetika'] },
  { key: 'bleeding', label: 'Chirurgische Blutung', opts: ['stark', 'mäßig', 'gering'] },
]

export default function SpPadss(props: FigureProps) {
  const [s, setS] = useState<Record<PadssKey, number>>({ vital: 2, activity: 1, nausea: 2, pain: 2, bleeding: 2 })
  const r = padss(s)
  const W = 620
  const H = 70
  const x = (v: number) => 20 + (v / 10) * (W - 40)
  return (
    <Figure title="Entlassungskriterien nach ambulanter Anästhesie (PADSS)" interactive {...props}>
      <div className="controls" style={{ marginTop: 0 }}>
        {CATS.map((c) => (
          <div key={c.key} style={{ marginBottom: '0.5rem' }}>
            <div className="small">
              <strong>{c.label}</strong>
            </div>
            <div className="row">
              {c.opts.map((o, i) =>
                o === '—' ? null : (
                  <button key={o} className={`btn small ${s[c.key] === i ? '' : 'secondary'}`} onClick={() => setS({ ...s, [c.key]: i })}>
                    {i}: {o}
                  </button>
                ),
              )}
            </div>
          </div>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`PADSS ${r.sum} von 10 Punkten`}>
        <rect x={x(0)} y={20} width={x(10) - x(0)} height={18} fill="var(--fig-fill)" stroke="var(--border)" />
        <rect x={x(9)} y={20} width={x(10) - x(9)} height={18} fill="var(--fig-ven)" opacity={0.3} />
        <rect x={x(0)} y={20} width={x(r.sum) - x(0)} height={18} fill={r.discharge ? 'var(--fig-ven)' : 'var(--fig-art)'} opacity={0.8} />
        {[0, 2, 4, 6, 8, 9, 10].map((v) => (
          <text key={v} x={x(v)} y={54} textAnchor="middle" className="tick">
            {v}
          </text>
        ))}
        <text x={x(9)} y={14} textAnchor="middle" className="fig-note">
          Entlassung ab 9
        </text>
      </svg>
      <p className="small">
        <strong>{r.sum} von 10 Punkten:</strong>{' '}
        {r.discharge ? 'Entlassungsfähig, sofern eine Begleitperson und eine Erreichbarkeit gewährleistet sind.' : 'Noch nicht entlassungsfähig. Unabhängig von der Summe muss der Patient Flüssigkeit tolerieren und eine Begleitperson haben.'}
      </p>
    </Figure>
  )
}
