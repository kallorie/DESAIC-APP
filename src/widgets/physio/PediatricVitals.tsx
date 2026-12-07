import Figure, { type FigureProps } from '../../components/Figure'
import { PEDIATRIC_VITALS } from './models/lebensphasen'

/**
 * Herzfrequenz und Atemfrequenz sinken mit dem Alter, der systolische Blutdruck
 * steigt. Die Normwerte sind die Grundlage, um perioperativ Bradykardie,
 * Tachypnoe und Hypotonie altersgerecht zu beurteilen.
 */

const W = 700
const ROW_H = 40
const TOP = 60
const COL = { alter: 24, hf: 300, af: 460, rr: 600 }

export default function PediatricVitals(props: FigureProps) {
  return (
    <Figure title="Altersabhängige Normwerte der Vitalparameter" {...props}>
      <svg viewBox={`0 0 ${W} ${TOP + PEDIATRIC_VITALS.length * ROW_H + 16}`} className="chart" role="img" aria-label="Normwerte für Herzfrequenz, Atemfrequenz und Blutdruck nach Alter">
        <text x={COL.alter} y={34} className="fig-value" style={{ fill: 'var(--text)' }}>
          Altersgruppe
        </text>
        <text x={COL.hf} y={34} textAnchor="middle" className="fig-value" style={{ fill: 'var(--fig-art)' }}>
          HF [/min]
        </text>
        <text x={COL.af} y={34} textAnchor="middle" className="fig-value" style={{ fill: 'var(--brand)' }}>
          AF [/min]
        </text>
        <text x={COL.rr} y={34} textAnchor="middle" className="fig-value" style={{ fill: 'var(--fig-ven)' }}>
          RR syst.
        </text>
        <line x1={16} y1={46} x2={W - 16} y2={46} stroke="var(--fig-line)" strokeWidth={0.8} />
        {PEDIATRIC_VITALS.map((v, i) => {
          const y = TOP + i * ROW_H
          return (
            <g key={v.alter}>
              <text x={COL.alter} y={y + 16} className="fig-note">
                {v.alter}
              </text>
              <text x={COL.hf} y={y + 16} textAnchor="middle" className="fig-value" style={{ fill: 'var(--text)' }}>
                {v.hf}
              </text>
              <text x={COL.af} y={y + 16} textAnchor="middle" className="fig-value" style={{ fill: 'var(--text)' }}>
                {v.af}
              </text>
              <text x={COL.rr} y={y + 16} textAnchor="middle" className="fig-value" style={{ fill: 'var(--text)' }}>
                {v.rr_syst}
              </text>
              <line x1={16} y1={y + 28} x2={W - 16} y2={y + 28} stroke="var(--fig-line)" strokeWidth={0.3} />
            </g>
          )
        })}
      </svg>
    </Figure>
  )
}
