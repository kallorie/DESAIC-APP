import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Die Puffersysteme des Blutes mit ihrem Anteil an der Gesamtpufferkapazität
 * und das offene Kohlensäure-Bikarbonat-System als ihr wichtigster Vertreter.
 */

const W = 760
const H = 430

const BUFFERS = [
  { label: 'Bikarbonat', share: 53, note: 'offen: CO₂ wird abgeatmet', fill: 'var(--fig-art)' },
  { label: 'Hämoglobin', share: 35, note: 'Haldane-Effekt, intraerythrozytär', fill: 'var(--fig-ven)' },
  { label: 'Plasmaproteine', share: 7, note: 'Imidazolgruppen des Histidins', fill: 'var(--fig-cond)' },
  { label: 'Phosphat', share: 5, note: 'intrazellulär und im Knochen', fill: 'var(--fig-muscle)' },
]

const LEFT = 196
const TOP = 96
const BAR_W = 360
const ROW_H = 44

export default function BufferSystems(props: FigureProps) {
  return (
    <Figure title="Puffersysteme des Blutes" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Anteile der Puffersysteme und das offene Bikarbonatsystem">
        <text x={W / 2} y="26" textAnchor="middle" className="fig-label">
          CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻
        </text>
        <text x={W / 2} y="48" textAnchor="middle" className="fig-note">
          Lunge regelt das CO₂ in Minuten, Niere das Bikarbonat in Stunden bis Tagen
        </text>
        <text x={W / 2} y="74" textAnchor="middle" className="fig-note">
          Anteil an der Pufferkapazität des Blutes
        </text>

        {BUFFERS.map((b, i) => {
          const y = TOP + i * ROW_H
          const w = (b.share / 60) * BAR_W
          return (
            <g key={b.label}>
              <text x={LEFT - 12} y={y + 17} textAnchor="end" className="fig-label">
                {b.label}
              </text>
              <rect x={LEFT} y={y} width={w} height="22" rx="4" fill={b.fill} opacity="0.45" stroke="var(--fig-line)" strokeWidth="1" />
              <text x={LEFT + w + 10} y={y + 17} className="fig-value">
                {b.share} %
              </text>
              <text x={LEFT - 12} y={y + 33} textAnchor="end" className="fig-note">
                {b.note}
              </text>
            </g>
          )
        })}

        {/* Offenes System */}
        <g transform={`translate(0 ${TOP + BUFFERS.length * ROW_H + 24})`}>
          <rect x="60" y="0" width="640" height="100" rx="10" fill="var(--fig-fill)" stroke="var(--border)" strokeWidth="1" />
          <text x="80" y="26" className="fig-label">
            Warum das Bikarbonatsystem trotz ungünstigem pK′ von 6,1 so wirksam ist
          </text>
          <text x="80" y="50" className="fig-note">
            Es ist offen: Das entstehende CO₂ verlässt den Körper über die Lunge, das Bikarbonat wird renal geregelt.
          </text>
          <text x="80" y="70" className="fig-note">
            Beide Seiten der Gleichung sind damit unabhängig voneinander einstellbar, was kein geschlossener Puffer leistet.
          </text>
          <text x="80" y="90" className="fig-note">
            Gesamtpufferkapazität des Blutes etwa 50 mmol H⁺ je Liter und pH-Einheit.
          </text>
        </g>
      </svg>
    </Figure>
  )
}
