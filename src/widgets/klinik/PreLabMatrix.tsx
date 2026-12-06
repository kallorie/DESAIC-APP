import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Minimalstandard präoperativer Blutuntersuchungen bei bekannter oder
 * vermuteter Organerkrankung (nach DGAI/DGCH/DGIM 2024, Tab. 7). Ohne
 * Organbefund ist kein Routinelabor indiziert.
 */

const W = 640
const H = 300
const COLS = ['keine', 'Herz/Lunge', 'Leber', 'Niere', 'Blut']
const ROWS: { p: string; c: boolean[] }[] = [
  { p: 'Hämoglobin', c: [false, true, true, true, true] },
  { p: 'Leukozyten', c: [false, false, false, false, true] },
  { p: 'Thrombozyten', c: [false, false, true, false, true] },
  { p: 'Natrium, Kalium', c: [false, true, true, true, true] },
  { p: 'Kreatinin', c: [false, true, true, true, true] },
  { p: 'ASAT, Bilirubin, aPTT, INR', c: [false, false, true, false, false] },
]

export default function PreLabMatrix(props: FigureProps) {
  const x0 = 210
  const y0 = 56
  const cw = (W - x0 - 10) / COLS.length
  const rh = 32
  return (
    <Figure title="Präoperatives Labor nach Organerkrankung" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Matrix der Laborparameter je Organerkrankung">
        <text x={x0 + (W - x0 - 10) / 2} y={18} textAnchor="middle" className="axis-label">
          bekannte oder vermutete Organerkrankung
        </text>
        {COLS.map((c, j) => (
          <text key={c} x={x0 + j * cw + cw / 2} y={42} textAnchor="middle" className="fig-label">
            {c}
          </text>
        ))}
        {ROWS.map((r, i) => {
          const y = y0 + i * rh
          return (
            <g key={r.p}>
              <rect x={8} y={y} width={W - 16} height={rh} fill={i % 2 ? 'var(--fig-fill)' : 'transparent'} />
              <text x={16} y={y + 21} className="fig-label">
                {r.p}
              </text>
              {r.c.map((on, j) => (
                <circle
                  key={j}
                  cx={x0 + j * cw + cw / 2}
                  cy={y + rh / 2}
                  r={on ? 8 : 4}
                  fill={on ? 'var(--fig-art)' : 'none'}
                  stroke={on ? 'none' : 'var(--border)'}
                  strokeWidth="1.5"
                />
              ))}
            </g>
          )
        })}
        <text x={16} y={y0 + ROWS.length * rh + 24} className="fig-note">
          Ohne Organbefund kein Routinelabor. Hb vor Eingriffen mit &gt; 10 % Transfusionswahrscheinlichkeit,
        </text>
        <text x={16} y={y0 + ROWS.length * rh + 40} className="fig-note">
          Kreatinin vor Hochrisikoeingriffen, Gerinnung nur bei Antikoagulanzien oder positiver Blutungsanamnese.
        </text>
      </svg>
    </Figure>
  )
}
