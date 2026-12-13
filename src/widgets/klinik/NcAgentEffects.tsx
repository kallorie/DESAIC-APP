import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { AGENTS, type Arrow } from './models/neuro'

/**
 * Wirkung der Anästhetika auf zerebralen Sauerstoffverbrauch, Durchblutung,
 * ICP, CO₂-Reaktivität und Autoregulation. Qualitative Darstellung.
 */

const ROWS: { key: 'cmro2' | 'cbf' | 'icp'; label: string }[] = [
  { key: 'cmro2', label: 'CMRO₂' },
  { key: 'cbf', label: 'CBF' },
  { key: 'icp', label: 'ICP' },
]

const X0 = 250
const UNIT = 90

function color(a: Arrow) {
  return a < 0 ? 'var(--fig-ven)' : a > 0 ? 'var(--bad)' : 'var(--fig-line)'
}

export default function NcAgentEffects(props: FigureProps) {
  const [id, setId] = useState('sevo-lo')
  const a = AGENTS.find((x) => x.id === id)!
  return (
    <Figure title="Anästhetika und Gehirn" interactive {...props}>
      <div className="chips row">
        {AGENTS.map((x) => (
          <button key={x.id} type="button" className={`chip ${x.id === id ? 'on' : ''}`} onClick={() => setId(x.id)}>
            {x.label}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 720 230" className="chart" role="img" aria-label={`${a.label}: CMRO2 ${a.cmro2}, CBF ${a.cbf}, ICP ${a.icp}`}>
        <line x1={X0} x2={X0} y1={14} y2={140} stroke="var(--fig-line)" />
        <text x={X0 - UNIT * 2} y={156} textAnchor="middle" className="fig-note">
          stark gesenkt
        </text>
        <text x={X0 + UNIT * 2} y={156} textAnchor="middle" className="fig-note">
          stark erhöht
        </text>
        {ROWS.map((r, i) => {
          const v = a[r.key]
          const y = 24 + i * 40
          return (
            <g key={r.key}>
              <text x={30} y={y + 16} className="fig-label">
                {r.label}
              </text>
              <rect x={X0 - UNIT * 2} y={y} width={UNIT * 4} height={24} rx={3} fill="var(--fig-grid)" opacity={0.2} />
              {v !== 0 ? (
                <rect x={v < 0 ? X0 + v * UNIT : X0} y={y} width={Math.abs(v) * UNIT} height={24} rx={3} fill={color(v)} />
              ) : (
                <text x={X0 + 8} y={y + 17} className="fig-note">
                  unverändert
                </text>
              )}
            </g>
          )
        })}
        <g transform="translate(500 34)">
          <text x={0} y={0} className="fig-note">
            CO₂-Reaktivität
          </text>
          <text x={0} y={22} className="fig-label" style={{ fill: a.co2 === 'erhalten' ? 'var(--text)' : 'var(--bad)' }}>
            {a.co2}
          </text>
          <text x={0} y={56} className="fig-note">
            Autoregulation
          </text>
          <text x={0} y={78} className="fig-label" style={{ fill: a.autoreg === 'erhalten' ? 'var(--text)' : 'var(--bad)' }}>
            {a.autoreg}
          </text>
        </g>
        <text x={30} y={196} className="fig-note">
          Senkung von CMRO₂ und CBF ist bei intravenösen Hypnotika gekoppelt; hohe Volatila-Dosen entkoppeln.
        </text>
      </svg>
      <div className="controls">
        <p className="muted small">{a.note}</p>
      </div>
    </Figure>
  )
}
