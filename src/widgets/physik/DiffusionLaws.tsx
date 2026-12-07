import Figure, { type FigureProps } from '../../components/Figure'
import { TRANSPORT_LAWS } from './models/gasfluss'

/**
 * Drei Transportgesetze bestimmen Diffusion und Löslichkeit in der Anästhesie:
 * Graham für die Diffusionsgeschwindigkeit nach Molekülmasse, Fick für den
 * Diffusionsfluss durch eine Membran und Henry für die Löslichkeit eines Gases
 * in einer Flüssigkeit.
 */

const W = 720
const COL = { bedeutung: 460 }
const ROW_H = 74
const TOP = 48

export default function DiffusionLaws(props: FigureProps) {
  return (
    <Figure title="Diffusion und Löslichkeit" {...props}>
      <svg
        viewBox={`0 0 ${W} ${TOP + TRANSPORT_LAWS.length * ROW_H + 10}`}
        className="chart"
        role="img"
        aria-label="Transportgesetze Graham, Fick und Henry"
      >
        <text x={16} y={30} className="fig-value" style={{ fill: 'var(--text)' }}>
          Gesetz
        </text>
        <text x={COL.bedeutung} y={30} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          Bedeutung
        </text>
        <line x1={16} y1={40} x2={W - 16} y2={40} stroke="var(--fig-line)" strokeWidth={0.8} />
        {TRANSPORT_LAWS.map((t, i) => {
          const y = TOP + i * ROW_H
          return (
            <g key={t.gesetz}>
              <text x={16} y={y + 18} className="fig-value" style={{ fill: 'var(--brand)', fontSize: 12 }}>
                {t.gesetz}
              </text>
              <text x={COL.bedeutung} y={y + 18} className="fig-note" style={{ fontSize: 10.5 }}>
                {t.bedeutung}
              </text>
              <text x={16} y={y + 42} className="fig-note" style={{ fontSize: 11 }}>
                {t.aussage}
              </text>
              <line x1={16} y1={y + 58} x2={W - 16} y2={y + 58} stroke="var(--fig-line)" strokeWidth={0.3} />
            </g>
          )
        })}
      </svg>
    </Figure>
  )
}
