import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Zeitabstände zwischen gerinnungshemmenden Substanzen und rückenmarknaher
 * Punktion bzw. Katheterentfernung, logarithmische Zeitachse.
 * Werte nach der S1-Empfehlung der DGAI in der Darstellung des Zwißler
 * (Kap. 51, Tab. 5); sie gelten nur bei normaler Nierenfunktion.
 */

interface Row {
  name: string
  dose: string
  /** Pause vor Punktion/Entfernung in h, [min, max]; null = keine. */
  before: [number, number] | null
  /** Abstand bis zur nächsten Gabe in h, [min, max]; 0 = unmittelbar nach Entfernung. */
  after: [number, number] | null
  note?: string
}

const ROWS: Row[] = [
  { name: 'UFH', dose: 'prophylaktisch', before: [4, 4], after: [1, 1] },
  { name: 'UFH', dose: 'therapeutisch i.v.', before: [4, 6], after: [1, 1], note: 'aPTT normalisiert' },
  { name: 'NMH', dose: 'prophylaktisch', before: [12, 12], after: [4, 4] },
  { name: 'NMH', dose: 'therapeutisch', before: [24, 24], after: [4, 4] },
  { name: 'Fondaparinux', dose: '2,5 mg/d', before: [36, 42], after: [6, 12] },
  { name: 'Rivaroxaban', dose: '10 mg/d', before: [22, 26], after: [4, 5.5] },
  { name: 'Rivaroxaban', dose: '15–20 mg/d', before: [44, 65], after: [4, 5.5] },
  { name: 'Apixaban', dose: '2 × 2,5 mg', before: [26, 30], after: [5, 7] },
  { name: 'Apixaban', dose: '2 × 5 mg', before: [40, 75], after: [5, 7] },
  { name: 'Dabigatran', dose: '1 × 150–220 mg', before: [28, 34], after: [6, 6] },
  { name: 'Dabigatran', dose: '2 × 150 mg', before: [56, 85], after: [6, 6] },
  { name: 'ASS', dose: '100 mg/d', before: null, after: null, note: 'kein Intervall' },
  { name: 'Clopidogrel', dose: '75 mg/d', before: [168, 240], after: [0, 0], note: 'nach Entfernung' },
  { name: 'Prasugrel', dose: '', before: [168, 240], after: [6, 6] },
  { name: 'Ticagrelor', dose: '', before: [120, 120], after: [6, 6] },
  { name: 'Vitamin-K-Antagonist', dose: '', before: [72, 120], after: [0, 0], note: 'INR < 1,4' },
]

const W = 700
const ROW_H = 19
const TOP = 46
const H = TOP + ROW_H * ROWS.length + 44
const LABEL = 180
/** Linke Hälfte: vor der Punktion (Zeit läuft von links nach rechts zur Punktion). */
const MID = 470
const LEFT0 = LABEL + 10
const TICKS = [1, 4, 12, 24, 48, 96, 240]
const LOGMAX = Math.log10(260)
/** x-Position einer Pause von h Stunden vor der Punktion. */
const xb = (h: number) => MID - (Math.log10(Math.max(h, 1)) / LOGMAX) * (MID - LEFT0)
/** x-Position eines Abstands von h Stunden nach der Punktion. */
const xa = (h: number) => MID + (Math.max(h, 0.5) / 12) * (W - 20 - MID)

const fmt = (h: number) => (h >= 72 ? `${(h / 24).toLocaleString('de-DE', { maximumFractionDigits: 1 })} d` : `${h.toLocaleString('de-DE')} h`)

export default function RaAnticoagTimeline(props: FigureProps) {
  const [sel, setSel] = useState(2)
  const r = ROWS[sel]
  return (
    <Figure title="Zeitintervalle bei rückenmarknaher Punktion" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Zeitintervalle zwischen Antikoagulanzien und rückenmarknaher Punktion">
        <text x={(LEFT0 + MID) / 2} y={14} textAnchor="middle" className="fig-label">
          letzte Gabe → Punktion / Katheterentfernung
        </text>
        <text x={(MID + W - 20) / 2} y={14} textAnchor="middle" className="fig-label">
          → nächste Gabe
        </text>
        {TICKS.map((t) => (
          <g key={t}>
            <line x1={xb(t)} x2={xb(t)} y1={TOP - 8} y2={H - 40} className="grid" />
            <text x={xb(t)} y={TOP - 14} textAnchor="middle" className="tick" style={{ fontSize: 10.5 }}>
              {fmt(t)}
            </text>
          </g>
        ))}
        {[4, 8, 12].map((t) => (
          <g key={`a${t}`}>
            <line x1={xa(t)} x2={xa(t)} y1={TOP - 8} y2={H - 40} className="grid" />
            <text x={xa(t)} y={TOP - 14} textAnchor="middle" className="tick" style={{ fontSize: 10.5 }}>
              {t} h
            </text>
          </g>
        ))}
        <line x1={MID} x2={MID} y1={TOP - 26} y2={H - 36} stroke="var(--fig-line)" strokeWidth="2" />
        {ROWS.map((row, i) => {
          const yy = TOP + i * ROW_H
          const active = i === sel
          return (
            <g key={`${row.name}${row.dose}`} onClick={() => setSel(i)} style={{ cursor: 'pointer' }}>
              <rect x={0} y={yy - 2} width={W} height={ROW_H} fill={active ? 'var(--fig-fill)' : 'transparent'} />
              <text x={8} y={yy + 11} className={active ? 'fig-label' : 'fig-note'} style={{ fontSize: 11 }}>
                {row.name}
                {row.dose && <tspan className="fig-note"> {row.dose}</tspan>}
              </text>
              {row.before ? (
                <>
                  <rect x={xb(row.before[1])} y={yy + 3} width={MID - xb(row.before[1])} height={10} fill="var(--fig-art)" opacity={active ? 0.35 : 0.18} />
                  <rect x={xb(row.before[0])} y={yy + 3} width={MID - xb(row.before[0])} height={10} fill="var(--fig-art)" opacity={active ? 0.9 : 0.55} />
                </>
              ) : (
                <text x={MID - 8} y={yy + 11} textAnchor="end" className="fig-note">
                  keine Pause
                </text>
              )}
              {row.after && row.after[1] > 0 && (
                <>
                  <rect x={MID} y={yy + 3} width={xa(row.after[1]) - MID} height={10} fill="var(--fig-ven)" opacity={active ? 0.35 : 0.18} />
                  <rect x={MID} y={yy + 3} width={xa(row.after[0]) - MID} height={10} fill="var(--fig-ven)" opacity={active ? 0.9 : 0.55} />
                </>
              )}
              {row.after && row.after[1] === 0 && (
                <text x={MID + 8} y={yy + 11} className="fig-note">
                  nach Entfernung
                </text>
              )}
            </g>
          )
        })}
        <text x={8} y={H - 22} className="fig-label">
          {r.name} {r.dose}:{' '}
          <tspan className="fig-note">
            {r.before ? `Pause ${fmt(r.before[0])}${r.before[1] !== r.before[0] ? `–${fmt(r.before[1])}` : ''}` : 'keine Pause'}
            {r.after ? (r.after[1] === 0 ? '; Wiederbeginn nach Katheterentfernung' : `; nächste Gabe frühestens ${fmt(r.after[0])}${r.after[1] !== r.after[0] ? `–${fmt(r.after[1])}` : ''} danach`) : ''}
            {r.note ? ` (${r.note})` : ''}
          </tspan>
        </text>
        <text x={8} y={H - 6} className="fig-note">
          Linke Achse logarithmisch. Kräftig: Mindestwert, blass: oberer Wert der Spanne. Gilt nur bei normaler Nierenfunktion.
        </text>
      </svg>
    </Figure>
  )
}
