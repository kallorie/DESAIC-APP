import Figure, { type FigureProps } from '../../components/Figure'
import { AORTOCAVAL } from './models/lebensphasen'

/**
 * Ab etwa der 20. Woche komprimiert der Uterus in Rückenlage die V. cava inferior
 * und die Aorta. Der venöse Rückstrom fällt, Herzzeitvolumen und uteroplazentare
 * Durchblutung sinken. Die Linksseitenlage oder ein Keil unter die rechte Hüfte
 * verlagert den Uterus und stellt den Rückstrom wieder her.
 */

const W = 700
const H = 300

function Supine({ x, title, compressed, note, noteColor }: { x: number; title: string; compressed: boolean; note: string; noteColor: string }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <text x={0} y={28} textAnchor="middle" className="fig-value" style={{ fill: 'var(--text)' }}>
        {title}
      </text>
      {/* Wirbelsäule */}
      <line x1={-120} y1={150} x2={120} y2={150} stroke="var(--fig-line)" strokeWidth={3} />
      {/* V. cava unter dem Uterus */}
      <line x1={-120} y1={128} x2={120} y2={128} stroke="var(--fig-ven)" strokeWidth={compressed ? 2 : 7} opacity={0.8} />
      {/* Uterus */}
      <ellipse cx={0} cy={compressed ? 96 : 86} rx={64} ry={46} fill="var(--warn)" opacity={0.22} stroke="var(--warn)" strokeWidth={1.2} />
      <text x={0} y={compressed ? 100 : 90} textAnchor="middle" className="fig-note">
        Uterus
      </text>
      {compressed && (
        <>
          <path d="M -8 118 L 0 128 L 8 118" fill="none" stroke="var(--bad)" strokeWidth={1.6} />
          <text x={0} y={166} textAnchor="middle" className="fig-note" style={{ fill: 'var(--bad)' }}>
            V. cava komprimiert
          </text>
        </>
      )}
      {!compressed && (
        <text x={0} y={166} textAnchor="middle" className="fig-note" style={{ fill: 'var(--fig-ven)' }}>
          V. cava frei
        </text>
      )}
      <text x={0} y={248} textAnchor="middle" className="fig-value" style={{ fill: noteColor }}>
        {note}
      </text>
    </g>
  )
}

export default function AortocavalCompression(props: FigureProps) {
  return (
    <Figure title="Aortokavale Kompression und Linksseitenlage" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Aortokavale Kompression in Rückenlage und Entlastung in Linksseitenlage">
        <Supine x={180} title="Rückenlage" compressed note="HZV und Perfusion ↓" noteColor="var(--bad)" />
        <Supine x={520} title="Linksseitenlage / Keil 15°" compressed={false} note="Rückstrom wiederhergestellt" noteColor="var(--fig-ven)" />
        <text x={16} y={H - 8} className="fig-note">
          {AORTOCAVAL.massnahme}; ab etwa der 20. Woche nicht mehr flach auf dem Rücken lagern.
        </text>
      </svg>
    </Figure>
  )
}
