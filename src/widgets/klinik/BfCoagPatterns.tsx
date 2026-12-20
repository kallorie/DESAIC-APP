import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { COAG_PATTERNS } from './models/befund'

const W = 720
const ROW = 34
const COLS: { key: 'pt' | 'aptt' | 'fibrinogen' | 'platelets'; head: string }[] = [
  { key: 'pt', head: 'INR / Quick' },
  { key: 'aptt', head: 'aPTT' },
  { key: 'fibrinogen', head: 'Fibrinogen' },
  { key: 'platelets', head: 'Thrombozyten' },
]

/** Konstellationen der Gerinnungsglobaltests und ihre Deutung. */
export default function BfCoagPatterns(props: FigureProps) {
  const [id, setId] = useState(COAG_PATTERNS[0].id)
  const p = COAG_PATTERNS.find((x) => x.id === id) ?? COAG_PATTERNS[0]
  const H = 50 + COAG_PATTERNS.length * ROW
  const cw = 110

  return (
    <Figure title="Gerinnungsbefunde zusammen lesen" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`${p.label}: ${p.causes}`}>
        {COLS.map((c, j) => (
          <text key={c.key} x={262 + j * cw + cw / 2} y={20} textAnchor="middle" className="fig-label" style={{ fontSize: 11.5 }}>
            {c.head}
          </text>
        ))}
        {COAG_PATTERNS.map((row, i) => {
          const y = 30 + i * ROW
          const active = row.id === p.id
          return (
            <g key={row.id}>
              <rect x={10} y={y} width={W - 20} height={ROW - 6} rx={5} fill={active ? 'var(--brand)' : 'var(--fig-ven)'} opacity={active ? 0.16 : 0.07} />
              <text x={22} y={y + 18} className={active ? 'fig-value' : 'fig-label'} style={{ fontSize: 11.5 }}>
                {row.label}
              </text>
              {COLS.map((c, j) => {
                const v = row[c.key]
                const abnormal = v !== 'normal'
                return (
                  <g key={c.key} transform={`translate(${262 + j * cw} ${y + 4})`}>
                    <rect width={cw - 12} height={ROW - 14} rx={4} fill={abnormal ? 'var(--bad)' : 'var(--fig-tissue)'} opacity={abnormal ? 0.22 : 0.16} />
                    <text x={(cw - 12) / 2} y={14} textAnchor="middle" className="fig-note">
                      {v}
                    </text>
                  </g>
                )
              })}
            </g>
          )
        })}
      </svg>

      <div className="controls">
        <div className="chips row">
          {COAG_PATTERNS.map((x) => (
            <button key={x.id} type="button" className={`chip ${x.id === p.id ? 'on' : ''}`} onClick={() => setId(x.id)}>
              {x.label}
            </button>
          ))}
        </div>
        <div className="readout">
          <div>
            <span>mögliche Ursachen</span>
            <strong>{p.causes}</strong>
          </div>
          <div>
            <span>nächster Schritt</span>
            <strong>{p.action}</strong>
          </div>
        </div>
      </div>
    </Figure>
  )
}
