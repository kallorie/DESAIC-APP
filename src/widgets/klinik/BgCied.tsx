import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { ciedPlan, type CiedType } from './models/begleit'

/**
 * Perioperatives Vorgehen bei Herzschrittmachern und ICD nach Gerätetyp,
 * Schrittmacherabhängigkeit und Lage der elektromagnetischen Störquelle.
 */

export default function BgCied(props: FigureProps) {
  const [type, setType] = useState<CiedType>('ICD')
  const [dependent, setDependent] = useState(false)
  const [emi, setEmi] = useState(true)
  const p = ciedPlan({ type, dependent, emi })
  const wrap = (s: string, n: number) =>
    s.split(' ').reduce<string[]>((acc, w) => {
      const last = acc[acc.length - 1]
      if (last !== undefined && (last + ' ' + w).length <= n) acc[acc.length - 1] = last + ' ' + w
      else acc.push(w)
      return acc
    }, [])
  const rows = [
    { head: 'Intraoperativ', text: p.intraop, tone: 'var(--bad)' },
    { head: 'Magnet', text: p.magnet, tone: 'var(--fig-cond)' },
    { head: 'Außerdem', text: p.extra, tone: 'var(--fig-ven)' },
  ]
  return (
    <Figure title="Herzschrittmacher und ICD" interactive {...props}>
      <div className="chips row">
        {(['SM', 'ICD'] as CiedType[]).map((t) => (
          <button key={t} type="button" className={`chip ${t === type ? 'on' : ''}`} onClick={() => setType(t)}>
            {t === 'SM' ? 'Schrittmacher' : 'ICD'}
          </button>
        ))}
        <button type="button" className={`chip ${dependent ? 'on' : ''}`} onClick={() => setDependent(!dependent)}>
          schrittmacherabhängig
        </button>
        <button type="button" className={`chip ${emi ? 'on' : ''}`} onClick={() => setEmi(!emi)}>
          monopolar oberhalb des Nabels
        </button>
      </div>
      <svg viewBox="0 0 720 250" className="chart" role="img" aria-label={p.intraop}>
        {rows.map((r, i) => {
          const y0 = 8 + i * 80
          return (
            <g key={r.head}>
              <rect x={10} y={y0} width={700} height={70} rx={8} fill="var(--surface)" stroke={r.tone} strokeWidth={1.5} />
              <rect x={10} y={y0} width={8} height={70} rx={3} fill={r.tone} />
              <text x={30} y={y0 + 22} className="fig-label">
                {r.head}
              </text>
              {wrap(r.text, 82).map((l, k) => (
                <text key={k} x={30} y={y0 + 42 + k * 16} className="fig-note">
                  {l}
                </text>
              ))}
            </g>
          )
        })}
      </svg>
      <div className="controls">
        <p className="muted small">
          Präoperativ werden Gerätetyp, Indikation, Abhängigkeit, Batteriestatus und letzte Kontrolle erhoben. Elektromagnetische Störungen
          können beim Schrittmacher zur Inhibition, beim ICD zu inadäquaten Schocks führen. Die Wirkung des Magneten ist herstellerabhängig.
        </p>
      </div>
    </Figure>
  )
}
