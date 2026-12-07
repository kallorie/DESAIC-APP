import Figure, { type FigureProps } from '../../components/Figure'
import { CHOLINESTERASE_INHIBITORS } from './models/vegetativ'

/**
 * Cholinesterasehemmer steigern die Acetylcholinkonzentration durch Blockade des
 * Abbaus. Quartäre Vertreter (Neostigmin, Pyridostigmin, Edrophonium) bleiben
 * peripher, das tertiäre Physostigmin erreicht das ZNS und behandelt das zentrale
 * anticholinerge Syndrom.
 */

const W = 720
const COL = { zns: 180, einsatz: 320, dauer: 630 }
const ROW_H = 50
const TOP = 60

export default function CholinesteraseInhibitors(props: FigureProps) {
  return (
    <Figure title="Cholinesterasehemmer" {...props}>
      <svg viewBox={`0 0 ${W} ${TOP + CHOLINESTERASE_INHIBITORS.length * ROW_H + 10}`} className="chart" role="img" aria-label="Cholinesterasehemmer und ihre Indikationen">
        <text x={16} y={34} className="fig-value" style={{ fill: 'var(--text)' }}>
          Wirkstoff
        </text>
        <text x={COL.zns} y={34} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          ZNS
        </text>
        <text x={COL.einsatz} y={34} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          Einsatz
        </text>
        <text x={COL.dauer} y={34} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          Dauer
        </text>
        <line x1={16} y1={46} x2={W - 16} y2={46} stroke="var(--fig-line)" strokeWidth={0.8} />
        {CHOLINESTERASE_INHIBITORS.map((c, i) => {
          const y = TOP + i * ROW_H
          const central = c.zns.startsWith('ja')
          return (
            <g key={c.name}>
              <text x={16} y={y + 18} className="fig-value" style={{ fill: 'var(--brand)', fontSize: 12.5 }}>
                {c.name}
              </text>
              <text x={COL.zns} y={y + 18} className="fig-value" style={{ fill: central ? 'var(--violet)' : 'var(--muted)', fontSize: 11 }}>
                {c.zns}
              </text>
              <text x={COL.einsatz} y={y + 18} className="fig-note" style={{ fontSize: 11 }}>
                {c.einsatz}
              </text>
              <text x={COL.dauer} y={y + 18} className="fig-note" style={{ fontSize: 11 }}>
                {c.dauer}
              </text>
              <line x1={16} y1={y + 34} x2={W - 16} y2={y + 34} stroke="var(--fig-line)" strokeWidth={0.3} />
            </g>
          )
        })}
      </svg>
    </Figure>
  )
}
