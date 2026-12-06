import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { de } from './lib/scale'
import { meldRisk, meldScore } from './models/leber'

/**
 * Der MELD-Score beruht auf drei Laborwerten und war ursprünglich zur
 * Priorisierung auf der Transplantationsliste gedacht. Weil er nur objektive
 * Größen nutzt, dient er auch der perioperativen Risikoabschätzung. Die
 * Schieber zeigen den logarithmischen Einfluss jedes Wertes.
 */

const W = 700
const H = 280

export default function MeldScore(props: FigureProps) {
  const [bilirubin, setBilirubin] = useState(2)
  const [inr, setInr] = useState(1.3)
  const [kreatinin, setKreatinin] = useState(1)

  const score = meldScore({ bilirubin, inr, kreatinin })
  const risk = meldRisk(score)
  const color = risk === 'niedrig' ? 'var(--fig-ven)' : risk === 'mittel' ? 'var(--warn)' : 'var(--bad)'
  const frac = (score - 6) / (40 - 6)

  const ARC_X = 350
  const ARC_Y = 200
  const Rr = 130
  const angle = Math.PI * (1 - frac)
  const needleX = ARC_X + Rr * Math.cos(angle)
  const needleY = ARC_Y - Rr * Math.sin(angle)

  return (
    <Figure title="MELD-Score" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`MELD-Score ${de(score, 0)}`}>
        <text x={16} y={26} className="fig-label">
          Bilirubin, INR und Kreatinin, logarithmisch gewichtet
        </text>

        {/* Halbkreis-Skala */}
        <path d={`M${ARC_X - Rr} ${ARC_Y} A${Rr} ${Rr} 0 0 1 ${ARC_X + Rr} ${ARC_Y}`} fill="none" stroke="var(--fig-line)" strokeWidth={14} opacity={0.15} />
        <path
          d={`M${ARC_X - Rr} ${ARC_Y} A${Rr} ${Rr} 0 0 1 ${needleX} ${needleY}`}
          fill="none"
          stroke={color}
          strokeWidth={14}
          strokeLinecap="round"
          opacity={0.85}
        />
        <line x1={ARC_X} y1={ARC_Y} x2={needleX} y2={needleY} stroke="var(--fig-art)" strokeWidth={2.4} />
        <circle cx={ARC_X} cy={ARC_Y} r={6} fill="var(--fig-art)" />
        <text x={ARC_X - Rr} y={ARC_Y + 22} textAnchor="middle" className="tick">
          6
        </text>
        <text x={ARC_X + Rr} y={ARC_Y + 22} textAnchor="middle" className="tick">
          40
        </text>
        <text x={ARC_X} y={ARC_Y - 40} textAnchor="middle" style={{ fill: color, fontSize: 40, fontWeight: 700 }}>
          {de(score, 0)}
        </text>
        <text x={ARC_X} y={ARC_Y - 16} textAnchor="middle" className="fig-value" style={{ fill: color }}>
          Risiko {risk}
        </text>

        {/* Formel */}
        <g transform="translate(540 70)">
          <text x={0} y={0} className="fig-note">
            3,78 · ln(Bilirubin)
          </text>
          <text x={0} y={20} className="fig-note">
            + 11,2 · ln(INR)
          </text>
          <text x={0} y={40} className="fig-note">
            + 9,57 · ln(Kreatinin)
          </text>
          <text x={0} y={60} className="fig-note">
            + 6,43
          </text>
          <text x={0} y={92} className="fig-note">
            Werte &lt; 1 auf 1 gesetzt,
          </text>
          <text x={0} y={108} className="fig-note">
            Kreatinin bei 4 gedeckelt.
          </text>
        </g>
      </svg>

      <div className="controls">
        <Slider label="Bilirubin" value={bilirubin} min={0.5} max={20} step={0.5} unit="mg/dl" format={(v) => de(v, 1)} onChange={setBilirubin} />
        <Slider label="INR" value={inr} min={1} max={4} step={0.1} format={(v) => de(v, 1)} onChange={setInr} />
        <Slider label="Kreatinin" value={kreatinin} min={0.5} max={5} step={0.1} unit="mg/dl" format={(v) => de(v, 1)} onChange={setKreatinin} />
        <p className="fig-note">
          Ein MELD unter 10 geht mit niedrigem perioperativem Risiko einher, ab etwa 15 steigt die Sterblichkeit nicht
          dringlicher Eingriffe deutlich. Der logarithmische Aufbau dämpft hohe Einzelwerte.
        </p>
      </div>
    </Figure>
  )
}
