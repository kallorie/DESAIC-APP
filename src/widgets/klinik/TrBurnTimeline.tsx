import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Zeitlicher Verlauf nach schwerer Verbrennung und die daraus folgenden
 * anästhesiologischen Konsequenzen.
 */

const W = 690
const H = 330
const L = 30
const R = 670

const PHASES = [
  { from: 0, to: 0.18, label: 'Schockphase', sub: '24–72 h: Capillary Leak', color: 'var(--fig-ven)' },
  { from: 0.18, to: 0.72, label: 'hypermetabole Phase', sub: 'Tage bis Wochen: HZV ↑, Sepsis', color: 'var(--fig-art)' },
  { from: 0.72, to: 1, label: 'Rehabilitation', sub: 'Monate: Narben, Kontrakturen', color: 'var(--fig-cond)' },
]

const ROWS = [
  { label: 'Succinylcholin', from: 0, to: 0.06, text: 'bis 24 h vertretbar', after: 'danach kontraindiziert (Hyperkaliämie), bis über 1 Jahr', color: 'var(--fig-art)' },
  { label: 'Nichtdepolarisierende', from: 0.06, to: 1, text: 'Bedarf auf das 2- bis 5-Fache gesteigert (extrajunktionale Rezeptoren)', color: 'var(--fig-ven)' },
  { label: 'Atemweg', from: 0, to: 0.12, text: 'zunehmendes Ödem: früh sichern', color: 'var(--fig-cond)' },
  { label: 'Wärme', from: 0, to: 1, text: 'Hautbarriere fehlt: Raum 28 °C, Infusionen warm', color: 'var(--fig-cond)' },
]

export default function TrBurnTimeline(props: FigureProps) {
  const x = (f: number) => L + f * (R - L)
  return (
    <Figure title="Verlauf nach Verbrennung und anästhesiologische Konsequenzen" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Schockphase, hypermetabole Phase, Rehabilitation mit Relaxanzienwahl">
        {PHASES.map((p) => (
          <g key={p.label}>
            <rect x={x(p.from)} y={20} width={x(p.to) - x(p.from)} height={50} fill={p.color} fillOpacity={0.18} stroke={p.color} />
            <text x={x(p.from) + 8} y={40} className="fig-label">
              {p.label}
            </text>
            <text x={x(p.from) + 8} y={58} className="fig-note">
              {p.sub}
            </text>
          </g>
        ))}
        {ROWS.map((r, i) => {
          const y = 104 + i * 52
          return (
            <g key={r.label}>
              <text x={L} y={y} className="fig-label">
                {r.label}
              </text>
              <rect x={x(r.from)} y={y + 8} width={Math.max(6, x(r.to) - x(r.from))} height={14} rx={3} fill={r.color} fillOpacity={0.75} />
              {r.after && (
                <rect x={x(r.to)} y={y + 8} width={x(1) - x(r.to)} height={14} rx={3} fill="none" stroke="var(--fig-art)" strokeDasharray="4 3" />
              )}
              <text x={r.after ? x(r.to) + 8 : x(r.from) + 8} y={y + 38} className="fig-note">
                {r.after ? `${r.text}; ${r.after}` : r.text}
              </text>
            </g>
          )
        })}
        <line x1={L} x2={R} y1={H - 18} y2={H - 18} className="fig-line" />
        {[
          [0, 'Trauma'],
          [0.06, '24 h'],
          [0.18, '72 h'],
          [0.72, 'Wochen'],
          [1, 'Monate'],
        ].map(([f, t]) => (
          <g key={String(t)}>
            <line x1={x(Number(f))} x2={x(Number(f))} y1={H - 22} y2={H - 14} className="fig-line" />
            <text x={x(Number(f))} y={H - 2} textAnchor={Number(f) === 1 ? 'end' : Number(f) === 0 ? 'start' : 'middle'} className="tick">
              {t}
            </text>
          </g>
        ))}
      </svg>
    </Figure>
  )
}
