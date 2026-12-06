import Figure, { type FigureProps } from '../../components/Figure'

/** Zeitachse der Versorgung einer proximalen Femurfraktur beim alten Patienten. */

const STEPS: { t: string; title: string; lines: string[] }[] = [
  { t: '0 h', title: 'Aufnahme', lines: ['Schmerzerfassung', 'Delir-Screening'] },
  { t: '< 1 h', title: 'Analgesie', lines: ['Fascia-iliaca- oder', 'Femoralisblock'] },
  { t: '< 12 h', title: 'Vorbereitung', lines: ['Antikoagulation klären', 'Volumen, Hb, Elektrolyte'] },
  { t: '≤ 24 h', title: 'Operation', lines: ['Spinal- oder Allgemein-', 'anästhesie, MAP halten'] },
  { t: 'Tag 1', title: 'Mobilisation', lines: ['Vollbelastung', 'orthogeriatrisch'] },
]

const W = 760
const H = 196
const Y = 70

export default function GerHipTimeline(props: FigureProps) {
  const step = (W - 170) / (STEPS.length - 1)
  return (
    <Figure title="Versorgungspfad bei proximaler Femurfraktur" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Zeitachse von der Aufnahme bis zur Mobilisation">
        <defs>
          <marker id="ger-hip-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="var(--fig-line)" />
          </marker>
        </defs>
        <line x1={60} x2={W - 40} y1={Y} y2={Y} stroke="var(--fig-line)" strokeWidth={1.6} markerEnd="url(#ger-hip-arrow)" />
        {STEPS.map((s, i) => {
          const x = 85 + i * step
          const op = s.title === 'Operation'
          return (
            <g key={s.title}>
              <circle cx={x} cy={Y} r={op ? 11 : 8} fill={op ? 'var(--fig-art)' : 'var(--fig-ven)'} />
              <text x={x} y={Y - 22} textAnchor="middle" className="fig-value" style={{ fill: op ? 'var(--fig-art)' : 'var(--fig-ven)' }}>
                {s.t}
              </text>
              <text x={x} y={Y + 34} textAnchor="middle" className="fig-label">
                {s.title}
              </text>
              {s.lines.map((l, j) => (
                <text key={l} x={x} y={Y + 54 + j * 16} textAnchor="middle" className="fig-note">
                  {l}
                </text>
              ))}
            </g>
          )
        })}
        <rect x={85 + 3 * step - 78} y={H - 30} width={156} height={22} rx={5} fill="var(--fig-fill)" stroke="var(--fig-art)" />
        <text x={85 + 3 * step} y={H - 15} textAnchor="middle" className="fig-note" style={{ fill: 'var(--fig-art)' }}>
          Verzögerung → Letalität ↑
        </text>
      </svg>
    </Figure>
  )
}
