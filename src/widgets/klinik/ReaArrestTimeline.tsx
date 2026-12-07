import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { arrestTimeline, type RhythmGroup } from './models/rea'

/**
 * Zeitlicher Ablauf der ersten zwölf Minuten: Schocks zu Beginn jedes Zyklus bei
 * defibrillierbarem Rhythmus, Adrenalin und Amiodaron nach festen Regeln.
 */

const W = 720
const X0 = 70
const X1 = 690
const CYC = 6
const cx = (c: number) => X0 + ((c - 1) / CYC) * (X1 - X0)
const ROW = { shock: 70, adr: 120, amio: 170 }

function Bolt({ x, y }: { x: number; y: number }) {
  return (
    <polygon
      points={`${x - 3},${y - 12} ${x + 6},${y - 12} ${x + 1},${y - 2} ${x + 7},${y - 2} ${x - 5},${y + 12} ${x - 1},${y + 1} ${x - 7},${y + 1}`}
      fill="var(--warn)"
    />
  )
}

export default function ReaArrestTimeline(props: FigureProps) {
  const [group, setGroup] = useState<RhythmGroup>('defibrillierbar')
  const tl = arrestTimeline(group, CYC)
  return (
    <Figure title="Schocks und Medikamente im Zeitverlauf" interactive {...props}>
      <div className="chips row">
        {(['defibrillierbar', 'nicht defibrillierbar'] as RhythmGroup[]).map((g) => (
          <button key={g} type="button" className={`chip ${group === g ? 'on' : ''}`} onClick={() => setGroup(g)}>
            {g === 'defibrillierbar' ? 'VF / pulslose VT' : 'PEA / Asystolie'}
          </button>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} 250`} className="chart" role="img" aria-label={`Ablauf bei ${group}em Rhythmus`}>
        {tl.map((e) => (
          <g key={e.cycle}>
            <rect x={cx(e.cycle)} y={36} width={(X1 - X0) / CYC - 4} height={160} rx={4} fill="var(--fig-fill)" />
            <text x={cx(e.cycle) + 6} y={30} className="fig-note" style={{ fontSize: 10.5 }}>
              Zyklus {e.cycle}
            </text>
            {e.shock && (
              <g>
                <Bolt x={cx(e.cycle) + 14} y={ROW.shock} />
                <text x={cx(e.cycle) + 26} y={ROW.shock + 4} className="fig-value" style={{ fill: 'var(--warn)', fontSize: 11 }}>
                  {e.cycle}. Schock
                </text>
              </g>
            )}
            {e.drugs
              .filter((d) => d.startsWith('Adrenalin'))
              .map((d) => (
                <g key={d}>
                  <circle cx={cx(e.cycle) + 14} cy={ROW.adr} r={7} fill="var(--fig-art)" />
                  <text x={cx(e.cycle) + 26} y={ROW.adr + 4} className="fig-value" style={{ fill: 'var(--fig-art)', fontSize: 11 }}>
                    1 mg
                  </text>
                </g>
              ))}
            {e.drugs
              .filter((d) => d.startsWith('Amiodaron'))
              .map((d) => (
                <g key={d}>
                  <rect x={cx(e.cycle) + 7} y={ROW.amio - 7} width={14} height={14} fill="var(--violet)" />
                  <text x={cx(e.cycle) + 26} y={ROW.amio + 4} className="fig-value" style={{ fill: 'var(--violet)', fontSize: 11 }}>
                    {d.replace('Amiodaron ', '')}
                  </text>
                </g>
              ))}
          </g>
        ))}
        <text x={X0 - 8} y={ROW.shock + 4} textAnchor="end" className="fig-note" style={{ fontSize: 10.5 }}>
          Schock
        </text>
        <text x={X0 - 8} y={ROW.adr + 4} textAnchor="end" className="fig-note" style={{ fontSize: 10.5 }}>
          Adrenalin
        </text>
        <text x={X0 - 8} y={ROW.amio + 4} textAnchor="end" className="fig-note" style={{ fontSize: 10.5 }}>
          Amiodaron
        </text>
        <line x1={X0} y1={206} x2={X1} y2={206} stroke="var(--fig-line)" />
        {Array.from({ length: CYC + 1 }, (_, i) => (
          <g key={i}>
            <line x1={X0 + (i / CYC) * (X1 - X0)} y1={206} x2={X0 + (i / CYC) * (X1 - X0)} y2={211} stroke="var(--fig-line)" />
            <text x={X0 + (i / CYC) * (X1 - X0)} y={225} textAnchor="middle" className="tick">
              {i * 2}
            </text>
          </g>
        ))}
        <text x={(X0 + X1) / 2} y={244} textAnchor="middle" className="axis-label">
          Zeit [min]
        </text>
      </svg>
      <div className="controls">
        <p className="muted small">
          {group === 'defibrillierbar'
            ? 'Adrenalin und Amiodaron folgen auf den dritten erfolglosen Schock, eine zweite Amiodarondosis auf den fünften. Alternativ Lidocain 100 mg und 50 mg.'
            : 'Kein Schock; Adrenalin so früh wie möglich, dann alle 3–5 min. Bei jedem Rhythmuswechsel in einen defibrillierbaren Rhythmus gilt der linke Zweig.'}
        </p>
      </div>
    </Figure>
  )
}
