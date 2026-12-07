import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Multimodale Prognoseabschätzung nach Kreislaufstillstand bei weiterhin
 * komatösen Patienten: Jeder Prädiktor hat sein eigenes Zeitfenster; eine
 * ungünstige Prognose ist wahrscheinlich, wenn ab 72 h mindestens zwei
 * Befunde vorliegen und Störfaktoren wie Sedierung ausgeschlossen sind.
 */

const W = 720
const X0 = 210
const X1 = 700
const TMAX = 120
const sx = (h: number) => X0 + (h / TMAX) * (X1 - X0)
const ROW_H = 32
const TOP = 30

const ITEMS = [
  { name: 'EEG: hochmaligne Muster', from: 24, to: 120, note: 'ab 24 h' },
  { name: 'SSEP: N20 beidseits fehlend', from: 24, to: 120, note: 'ab 24 h' },
  { name: 'NSE über 60 µg/l', from: 48, to: 72, note: '48 und/oder 72 h' },
  { name: 'Status myoclonus', from: 0, to: 72, note: 'bis 72 h' },
  { name: 'Pupillen- und Kornealreflex fehlend', from: 72, to: 120, note: 'ab 72 h' },
  { name: 'CT/MRT: diffuse Hypoxieschäden', from: 0, to: 120, note: 'CT früh, MRT nach Tagen' },
]

export default function ReaPrognosis(props: FigureProps) {
  const yAxis = TOP + ITEMS.length * ROW_H + 18
  return (
    <Figure title="Zeitfenster der Prognoseabschätzung" {...props}>
      <svg
        viewBox={`0 0 ${W} ${yAxis + 76}`}
        className="chart"
        role="img"
        aria-label="Zeitfenster der Prädiktoren einer ungünstigen neurologischen Prognose"
      >
        <rect x={sx(72)} y={TOP - 14} width={sx(120) - sx(72)} height={yAxis - TOP + 14} fill="var(--brand-soft)" opacity={0.5} />
        <text x={sx(72) + 6} y={TOP - 2} className="fig-value" style={{ fontSize: 11, fill: 'var(--brand)' }}>
          Beurteilung ab 72 h
        </text>
        {ITEMS.map((it, i) => {
          const y = TOP + 22 + i * ROW_H
          return (
            <g key={it.name}>
              <text x={16} y={y + 4} className="fig-note" style={{ fontSize: 11 }}>
                {it.name}
              </text>
              <rect x={sx(it.from)} y={y - 7} width={sx(it.to) - sx(it.from)} height={14} rx={7} fill="var(--fig-art)" opacity={0.75} />
              <text x={sx(it.from) + 8} y={y + 4} className="fig-value" style={{ fontSize: 10, fill: 'var(--surface)' }}>
                {it.note}
              </text>
            </g>
          )
        })}
        <line x1={X0} y1={yAxis} x2={X1} y2={yAxis} stroke="var(--fig-line)" />
        {[0, 24, 48, 72, 96, 120].map((h) => (
          <g key={h}>
            <line x1={sx(h)} y1={yAxis} x2={sx(h)} y2={yAxis + 5} stroke="var(--fig-line)" />
            <text x={sx(h)} y={yAxis + 18} textAnchor="middle" className="tick">
              {h}
            </text>
          </g>
        ))}
        <text x={(X0 + X1) / 2} y={yAxis + 36} textAnchor="middle" className="axis-label">
          Stunden nach ROSC
        </text>
        <text x={16} y={yAxis + 54} className="fig-note" style={{ fontSize: 10.5, fontStyle: 'italic' }}>
          ungünstige Prognose wahrscheinlich bei mindestens zwei Befunden,
        </text>
        <text x={16} y={yAxis + 70} className="fig-note" style={{ fontSize: 10.5, fontStyle: 'italic' }}>
          nach Ausschluss von Sedierung, Relaxierung, Hypothermie und Stoffwechselstörungen
        </text>
      </svg>
    </Figure>
  )
}
