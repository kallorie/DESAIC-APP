import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { FOUR_T, fourT } from './models/gerinnung'

/** 4T-Score zur Vortestwahrscheinlichkeit einer heparininduzierten Thrombozytopenie. */

const ADVICE = {
  niedrig: 'HIT unwahrscheinlich (negativer prädiktiver Wert über 99 %): keine Labortestung, Heparin fortführen, andere Ursachen suchen.',
  mittel: 'Heparin absetzen, heparinfreies Antikoagulans in therapeutischer Dosis, PF4/Heparin-Antikörper und funktionellen Test bestimmen.',
  hoch: 'Heparin sofort absetzen, Argatroban, Bivalirudin, Danaparoid oder Fondaparinux therapeutisch, Antikörpertest, Duplex der Beinvenen.',
} as const

export default function HitScore(props: FigureProps) {
  const [pts, setPts] = useState([2, 2, 0, 1])
  const r = fourT(pts)
  const tone = r.risk === 'niedrig' ? 'var(--brand)' : r.risk === 'mittel' ? 'var(--fig-cond)' : 'var(--bad)'
  return (
    <Figure title="4T-Score bei Verdacht auf HIT" interactive {...props}>
      <div className="controls">
        {FOUR_T.map((item, i) => (
          <div key={item.id}>
            <p className="small" style={{ margin: '0.4rem 0 0.2rem', fontWeight: 600 }}>
              {item.label}
            </p>
            <div className="chips row">
              {item.options.map((o, p) => (
                <button
                  key={p}
                  type="button"
                  className={`chip ${pts[i] === p ? 'on' : ''}`}
                  onClick={() => setPts(pts.map((v, j) => (j === i ? p : v)))}
                >
                  {p}: {o}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <svg viewBox="0 0 720 90" className="chart" role="img" aria-label={`4T-Score ${r.score}, Wahrscheinlichkeit ${r.risk}`}>
        {Array.from({ length: 9 }, (_, k) => (
          <g key={k}>
            <rect
              x={40 + k * 72}
              y={14}
              width={66}
              height={26}
              rx={4}
              fill={k <= 3 ? 'var(--fig-ven)' : k <= 5 ? 'var(--fig-cond)' : 'var(--fig-art)'}
              opacity={k === r.score ? 1 : 0.25}
            />
            <text x={73 + k * 72} y={32} textAnchor="middle" className="fig-label" style={{ fill: k === r.score ? '#fff' : undefined }}>
              {k}
            </text>
          </g>
        ))}
        <text x={40} y={70} className="fig-value" style={{ fontSize: 16, fill: tone }}>
          {r.score} Punkte: {r.risk}e Wahrscheinlichkeit
        </text>
      </svg>
      <p className="muted small">{ADVICE[r.risk]}</p>
    </Figure>
  )
}
