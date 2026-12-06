import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { CORMACK_GRADES, VL_EVIDENCE, failuresPer1000 } from './models/airway'

/**
 * Links der Blick bei der Laryngoskopie nach Cormack und Lehane, rechts die
 * Zahl, um die das Videolaryngoskop die misslungenen Intubationen senkt.
 */

const W = 700
const H = 330
const CX = 150
const CY = 158
const RX = 86
const RY = 112
const BASE_FAILURE = 0.012

export default function LaryngealView(props: FigureProps) {
  const [grade, setGrade] = useState(CORMACK_GRADES[0].grade)
  const g = CORMACK_GRADES.find((c) => c.grade === grade) ?? CORMACK_GRADES[0]
  // Der sichtbare Anteil deckt die Stimmritze von unten nach oben auf.
  const glottisTop = CY - 46
  const glottisBottom = CY + 62
  const visibleTop = glottisBottom - g.pogo * (glottisBottom - glottisTop)
  const showEpiglottis = g.grade !== 'IV'

  return (
    <Figure title="Sicht bei der Laryngoskopie und Nutzen des Videolaryngoskops" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Cormack und Lehane Grad ${g.grade}`}>
        <defs>
          <clipPath id="dsa-larynx-clip">
            <ellipse cx={CX} cy={CY} rx={RX} ry={RY} />
          </clipPath>
        </defs>
        <ellipse cx={CX} cy={CY} rx={RX} ry={RY} fill="var(--fig-tissue)" stroke="var(--fig-line)" strokeWidth={1.4} />
        {/* Zunge unten, Rachenhinterwand oben */}
        <path clipPath="url(#dsa-larynx-clip)" d={`M${CX - RX + 6} ${CY + 74} C${CX - 40} ${CY + 118} ${CX + 40} ${CY + 118} ${CX + RX - 6} ${CY + 74} L${CX + RX - 6} ${CY + 108} L${CX - RX + 6} ${CY + 108} Z`} fill="var(--fig-muscle)" opacity={0.5} />

        <defs>
          <clipPath id="dsa-glottis-clip">
            <rect x={CX - 60} y={visibleTop} width={120} height={glottisBottom - visibleTop + 2} />
          </clipPath>
        </defs>

        {/* Stimmritze: zwei Stimmlippen, dazwischen die dunkle Öffnung */}
        <g clipPath="url(#dsa-glottis-clip)">
          <path
            d={`M${CX} ${glottisTop} L${CX - 26} ${glottisBottom} L${CX + 26} ${glottisBottom} Z`}
            fill="var(--text)"
            opacity={0.78}
          />
          <path d={`M${CX} ${glottisTop} L${CX - 26} ${glottisBottom}`} stroke="var(--surface)" strokeWidth={7} strokeLinecap="round" />
          <path d={`M${CX} ${glottisTop} L${CX + 26} ${glottisBottom}`} stroke="var(--surface)" strokeWidth={7} strokeLinecap="round" />
          {/* Aryknorpel */}
          <circle cx={CX - 30} cy={glottisBottom - 4} r={9} fill="var(--fig-cond)" />
          <circle cx={CX + 30} cy={glottisBottom - 4} r={9} fill="var(--fig-cond)" />
        </g>

        {/* Epiglottis verdeckt von unten */}
        {showEpiglottis && (
          <path
            d={`M${CX - 62} ${visibleTop + 6} C${CX - 30} ${visibleTop - 34} ${CX + 30} ${visibleTop - 34} ${CX + 62} ${visibleTop + 6} C${CX + 30} ${visibleTop + 26} ${CX - 30} ${visibleTop + 26} ${CX - 62} ${visibleTop + 6} Z`}
            fill="var(--fig-cond)"
            stroke="var(--fig-line)"
            strokeWidth={1.2}
          />
        )}
        {!showEpiglottis && (
          <text x={CX} y={CY} textAnchor="middle" className="fig-note">
            nur Zunge und Gaumen
          </text>
        )}

        <text x={CX} y={CY + RY + 26} textAnchor="middle" className="fig-label">
          Grad {g.grade}
        </text>
        <text x={CX} y={CY + RY + 44} textAnchor="middle" className="fig-note">
          {g.share}
        </text>

        {/* Rechte Spalte: Text und Evidenz */}
        <g transform="translate(286 44)">
          <text className="fig-label">{g.label}</text>
          <text y={22} className="fig-note">
            {g.action}
          </text>
          <text y={62} className="fig-label">
            Misslungene Intubationen je 1000 Versuche
          </text>
          {[{ id: 'dl', label: 'direkte Laryngoskopie', rr: 1 }, ...VL_EVIDENCE.map((v) => ({ id: v.id, label: `Videolaryngoskop, ${v.label}`, rr: v.failed }))].map(
            (row, i) => {
              const n = failuresPer1000(BASE_FAILURE, row.rr)
              return (
                <g key={row.id} transform={`translate(0 ${86 + i * 34})`}>
                  <text className="fig-note" y={4}>
                    {row.label}
                  </text>
                  <rect x={200} y={-9} width={n * 10} height={13} rx={2} fill={row.id === 'dl' ? 'var(--fig-line)' : 'var(--fig-art)'} />
                  <text x={200 + n * 10 + 8} y={2} className="fig-value">
                    {n.toLocaleString('de-DE', { maximumFractionDigits: 1 })}
                  </text>
                </g>
              )
            },
          )}
          <text y={236} className="fig-note">
            Ausgangsrate 12 je 1000, Risikoverhältnisse der Cochrane-Übersicht 2022
          </text>
        </g>
      </svg>

      <div className="controls">
        <div className="segmented">
          {CORMACK_GRADES.map((c) => (
            <button key={c.grade} type="button" className={c.grade === grade ? 'is-active' : ''} onClick={() => setGrade(c.grade)}>
              Grad {c.grade}
            </button>
          ))}
        </div>
      </div>
    </Figure>
  )
}
