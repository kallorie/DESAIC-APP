import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Aktionspotenzial einer Nervenzelle mit den zugrunde liegenden
 * Leitfähigkeiten für Natrium und Kalium.
 */

const W = 640
const H = 400
const PAD = { l: 58, r: 132, t: 18, b: 44 }
const T_MAX = 6 // ms

const V_TOP = 50
const V_BOT = -100

/** Stützpunkte des Potenzialverlaufs (ms, mV). */
const V_POINTS: [number, number][] = [
  [0, -70], [0.6, -68], [1.0, -55], [1.25, -20], [1.45, 20], [1.6, 35],
  [1.8, 10], [2.0, -25], [2.3, -62], [2.7, -82], [3.4, -86], [4.5, -78], [6, -70],
]

/** Natriumleitfähigkeit, willkürliche Einheiten 0..1. */
const GNA: [number, number][] = [[0, 0], [1.0, 0.02], [1.3, 0.55], [1.5, 1], [1.75, 0.45], [2.1, 0.08], [2.6, 0.01], [6, 0]]
/** Kaliumleitfähigkeit. */
const GK: [number, number][] = [[0, 0.08], [1.3, 0.1], [1.7, 0.35], [2.1, 0.72], [2.5, 0.9], [3.2, 0.6], [4.2, 0.28], [6, 0.1]]

function smooth(points: [number, number][], x: (v: number) => number, y: (v: number) => number) {
  const pts = points.map(([a, b]) => [x(a), y(b)] as [number, number])
  let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)]
    const p1 = pts[i]
    const p2 = pts[i + 1]
    const p3 = pts[Math.min(pts.length - 1, i + 2)]
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    d += `C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`
  }
  return d
}

export default function ActionPotential(props: FigureProps) {
  const plotH = H - PAD.t - PAD.b
  const x = (t: number) => PAD.l + (t / T_MAX) * (W - PAD.l - PAD.r)
  const y = (mv: number) => PAD.t + plotH - ((mv - V_BOT) / (V_TOP - V_BOT)) * plotH
  // Leitfähigkeiten in die untere Hälfte legen, Skala 0..1 auf −100..−40 mV
  const g = (v: number) => y(V_BOT + v * 58)

  return (
    <Figure title="Aktionspotenzial und Ionenleitfähigkeiten" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Zeitverlauf des Aktionspotenzials mit Natrium- und Kaliumleitfähigkeit">
        {[-100, -70, -55, 0, 40].map((v) => (
          <g key={v}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} className={v === -55 ? 'fig-dash' : 'grid'} />
            <text x={PAD.l - 8} y={y(v) + 4} textAnchor="end" className="tick">
              {v}
            </text>
          </g>
        ))}
        <text className="axis-label" transform={`translate(13 ${PAD.t + plotH / 2}) rotate(-90)`} textAnchor="middle">
          Membranpotenzial [mV]
        </text>
        {[0, 1, 2, 3, 4, 5, 6].map((t) => (
          <text key={t} x={x(t)} y={H - PAD.b + 18} textAnchor="middle" className="tick">
            {t}
          </text>
        ))}
        <text x={(PAD.l + W - PAD.r) / 2} y={H - 10} textAnchor="middle" className="axis-label">
          Zeit [ms]
        </text>

        {/* Refraktärzeiten */}
        <rect x={x(1.1)} y={PAD.t} width={x(2.3) - x(1.1)} height={plotH} fill="var(--fig-fill)" />
        <text x={(x(1.1) + x(2.3)) / 2} y={PAD.t + 12} textAnchor="middle" className="fig-note">
          absolut refraktär
        </text>
        <text x={(x(2.3) + x(4.6)) / 2} y={PAD.t + 12} textAnchor="middle" className="fig-note">
          relativ refraktär
        </text>

        {/* Leitfähigkeiten */}
        <path d={smooth(GNA, x, g)} fill="none" stroke="var(--fig-art)" strokeWidth="1.8" strokeDasharray="5 4" />
        <path d={smooth(GK, x, g)} fill="none" stroke="var(--fig-ven)" strokeWidth="1.8" strokeDasharray="5 4" />

        {/* Potenzial */}
        <path d={smooth(V_POINTS, x, y)} fill="none" stroke="var(--fig-line)" strokeWidth="2.6" />

        <text x={PAD.l + 6} y={y(-55) - 6} className="fig-note">
          Schwelle −55 mV
        </text>
        <text x={x(1.62) + 14} y={y(35)} className="fig-value">
          Overshoot +35 mV
        </text>
        <text x={x(3.4)} y={y(-92)} textAnchor="middle" className="fig-note">
          Nachhyperpolarisation
        </text>

        {[
          { label: 'Membranpotenzial', color: 'var(--fig-line)', dash: '' },
          { label: 'gNa⁺', color: 'var(--fig-art)', dash: '5 4' },
          { label: 'gK⁺', color: 'var(--fig-ven)', dash: '5 4' },
        ].map((l, i) => (
          <g key={l.label} transform={`translate(${W - PAD.r + 12} ${PAD.t + 16 + i * 24})`}>
            <line x1="0" x2="22" y1="0" y2="0" stroke={l.color} strokeWidth="2.2" strokeDasharray={l.dash} />
            <text x="28" y="4" className="fig-note">
              {l.label}
            </text>
          </g>
        ))}

        <line x1={PAD.l} x2={PAD.l} y1={PAD.t} y2={PAD.t + plotH} stroke="var(--fig-line)" strokeWidth="1.2" />
        <line x1={PAD.l} x2={W - PAD.r} y1={PAD.t + plotH} y2={PAD.t + plotH} stroke="var(--fig-line)" strokeWidth="1.2" />
      </svg>
    </Figure>
  )
}
