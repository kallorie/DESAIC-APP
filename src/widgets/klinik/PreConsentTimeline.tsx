import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Zeitlicher Abstand zwischen Aufklärung und Eingriff nach der deutschen
 * Rechtsprechung (zusammengefasst in DGAI/DGCH/DGIM 2024): keine Sperrfrist,
 * Wirksamkeit bis etwa sechs Wochen gesichert, ab drei Monaten kritisch,
 * ab sechs Monaten vollständig neue Aufklärung.
 */

const W = 700
const H = 166
const PAD = { l: 30, r: 30, t: 58, b: 52 }
const MAXW = 30 // Wochen

const ZONES = [
  { from: 0, to: 6, label: 'wirksam', sub: 'BGH 2014: bis 6 Wochen', fill: 'var(--fig-ven)', op: 0.35 },
  { from: 6, to: 13, label: 'Einzelfall', sub: 'Erinnerung, neue Befunde?', fill: 'var(--fig-cond)', op: 0.4 },
  { from: 13, to: 26, label: 'kritisch', sub: '> 3 Monate', fill: 'var(--fig-art)', op: 0.3 },
  { from: 26, to: 30, label: 'neu', sub: '> 6 Monate', fill: 'var(--fig-art)', op: 0.65 },
]

export default function PreConsentTimeline(props: FigureProps) {
  const pw = W - PAD.l - PAD.r
  const x = (w: number) => PAD.l + (w / MAXW) * pw
  const y = PAD.t
  return (
    <Figure title="Abstand zwischen Aufklärung und Eingriff" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Zeitstrahl der Wirksamkeit einer Aufklärung">
        {ZONES.map((z) => (
          <g key={z.label}>
            <rect x={x(z.from)} y={y} width={x(z.to) - x(z.from)} height={44} fill={z.fill} opacity={z.op} />
            <text x={(x(z.from) + x(z.to)) / 2} y={y + 20} textAnchor="middle" className="fig-label">
              {z.label}
            </text>
            <text x={(x(z.from) + x(z.to)) / 2} y={y + 36} textAnchor="middle" className="fig-note">
              {z.sub}
            </text>
          </g>
        ))}
        {[0, 6, 13, 26].map((w) => (
          <g key={w}>
            <line x1={x(w)} x2={x(w)} y1={y - 6} y2={y + 52} stroke="var(--fig-line)" strokeWidth="1" />
            <text x={x(w)} y={y + 68} textAnchor="middle" className="tick">
              {w === 0 ? 'Aufklärung' : w === 6 ? '6 Wo.' : w === 13 ? '3 Mon.' : '6 Mon.'}
            </text>
          </g>
        ))}
        <text x={x(0)} y={22} className="fig-note">
          Keine gesetzliche Sperrfrist: Einwilligung sofort möglich, wenn die Entscheidung wohlüberlegt getroffen werden kann.
        </text>
        <text x={x(0)} y={38} className="fig-note">
          Je länger die Aufklärung zurückliegt, desto umfassender die Erneuerung; neue Befunde erfordern neue Einwilligung.
        </text>
        <text x={W / 2} y={H - 8} textAnchor="middle" className="axis-label">
          Zeit zwischen Aufklärung und Eingriff
        </text>
      </svg>
    </Figure>
  )
}
