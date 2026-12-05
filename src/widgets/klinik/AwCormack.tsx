import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Laryngoskopischer Befund nach Cormack und Lehane (mit Unterteilung 2a/2b nach
 * Yentis). Die Ansicht zeigt den Kehlkopfeingang von oben, wie er sich über den
 * Spatel darstellt; der Spatel verdeckt je nach Grad Teile der Glottis.
 */

const W = 560
const H = 300

const GRADES = [
  { id: '1', cover: 20, epi: true, text: 'Glottis vollständig einsehbar' },
  { id: '2a', cover: 120, epi: true, text: 'Teile der Stimmlippen sichtbar' },
  { id: '2b', cover: 185, epi: true, text: 'nur Aryknorpel bzw. hintere Kommissur sichtbar' },
  { id: '3', cover: 220, epi: true, text: 'nur Epiglottis sichtbar' },
  { id: '4', cover: 260, epi: false, text: 'weder Glottis noch Epiglottis sichtbar' },
] as const

export default function AwCormack(props: FigureProps) {
  const [g, setG] = useState(0)
  const grade = GRADES[g]
  const cx = 280
  // Spatel bzw. Zungengrund schiebt sich von oben (ventral) ins Bild
  const coverY = 30 + grade.cover

  return (
    <Figure title="Laryngoskopischer Befund nach Cormack und Lehane" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Cormack-Lehane Grad ${grade.id}: ${grade.text}`}>
        <defs>
          <clipPath id="aw-cl-view">
            <ellipse cx={cx} cy={150} rx={170} ry={130} />
          </clipPath>
        </defs>
        <ellipse cx={cx} cy={150} rx={170} ry={130} fill="var(--fig-muscle)" stroke="var(--fig-line)" strokeWidth="1.2" />
        <g clipPath="url(#aw-cl-view)">
          {/* Hypopharynx, dunkel */}
          <ellipse cx={cx} cy={180} rx={120} ry={100} fill="var(--fig-tissue)" />
          {/* Glottis: Dreieck mit Spitze vorne (oben im Bild) */}
          <path d={`M${cx} 92 L${cx - 52} 214 L${cx + 52} 214 Z`} fill="var(--fig-fill)" stroke="var(--fig-line)" strokeWidth="1" />
          {/* Stimmlippen */}
          <path d={`M${cx} 92 L${cx - 46} 212`} stroke="var(--surface)" strokeWidth="6" strokeLinecap="round" />
          <path d={`M${cx} 92 L${cx + 46} 212`} stroke="var(--surface)" strokeWidth="6" strokeLinecap="round" />
          <path d={`M${cx} 92 L${cx - 46} 212 M${cx} 92 L${cx + 46} 212`} stroke="var(--fig-line)" strokeWidth="0.8" />
          {/* Taschenfalten */}
          <path d={`M${cx - 6} 96 L${cx - 70} 214`} stroke="var(--fig-art)" strokeWidth="3" opacity="0.6" />
          <path d={`M${cx + 6} 96 L${cx + 70} 214`} stroke="var(--fig-art)" strokeWidth="3" opacity="0.6" />
          {/* Aryknorpel */}
          <circle cx={cx - 40} cy={232} r={16} fill="var(--fig-muscle)" stroke="var(--fig-line)" strokeWidth="1" />
          <circle cx={cx + 40} cy={232} r={16} fill="var(--fig-muscle)" stroke="var(--fig-line)" strokeWidth="1" />
          {/* Epiglottis */}
          <path d={`M${cx - 70} 86 Q${cx} 40 ${cx + 70} 86 Q${cx} 72 ${cx - 70} 86 Z`} fill="var(--fig-cond)" stroke="var(--fig-line)" strokeWidth="1" />
          {/* Spatel und Zungengrund verdecken von ventral */}
          <rect x={0} y={0} width={W} height={grade.epi ? coverY - 20 : H} fill="var(--fig-muscle)" />
          {grade.epi && (
            <path d={`M0 ${coverY - 20} Q${cx} ${coverY + 20} ${W} ${coverY - 20} L${W} 0 L0 0 Z`} fill="var(--fig-muscle)" stroke="var(--fig-line)" strokeWidth="1" />
          )}
          {grade.id === '3' && (
            <path d={`M${cx - 70} ${coverY - 6} Q${cx} ${coverY + 30} ${cx + 70} ${coverY - 6} Q${cx} ${coverY + 6} ${cx - 70} ${coverY - 6} Z`} fill="var(--fig-cond)" stroke="var(--fig-line)" strokeWidth="1" />
          )}
          <rect x={cx - 40} y={0} width={80} height={grade.epi ? coverY - 30 : 150} fill="var(--surface)" stroke="var(--fig-line)" strokeWidth="1" opacity="0.9" />
        </g>
        <text x={cx} y={16} textAnchor="middle" className="fig-note">
          Spatel (ventral)
        </text>
        <text x={W - 10} y={H - 10} textAnchor="end" className="fig-label">
          Grad {grade.id}
        </text>
        {g < 3 && (
          <text x={10} y={H - 10} className="fig-note">
            Aryknorpel dorsal
          </text>
        )}
      </svg>
      <div className="controls">
        <div className="row">
          {GRADES.map((x, i) => (
            <button key={x.id} className={`btn small ${g === i ? '' : 'secondary'}`} onClick={() => setG(i)}>
              Grad {x.id}
            </button>
          ))}
        </div>
        <p className="muted small">{grade.text}</p>
      </div>
    </Figure>
  )
}
