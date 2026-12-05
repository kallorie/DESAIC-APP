import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Herzzyklus als Zeitdiagramm (Wiggers): Drücke in Aorta, linkem Ventrikel und
 * linkem Vorhof, Ventrikelvolumen, EKG und Herztöne über einen Zyklus.
 *
 * Die Kurven sind aus Stützpunkten interpoliert und geben die Form, nicht
 * gemessene Einzelwerte wieder; die Zahlen entsprechen Normalwerten in Ruhe.
 */

const W = 660
const H = 440
const PAD = { l: 56, r: 128, t: 16, b: 30 }
const PLOT_W = W - PAD.l - PAD.r
/** Zyklusdauer in Sekunden bei 75/min. */
const T = 0.8

const bands = { pressure: { top: 16, h: 190, max: 130 }, volume: { top: 222, h: 92, max: 140 }, ecg: { top: 330, h: 70 } }

const x = (t: number) => PAD.l + (t / T) * PLOT_W

/** Kubische Interpolation durch Stützpunkte (Catmull-Rom), gibt einen Pfad zurück. */
function curve(points: [number, number][], toY: (v: number) => number) {
  const pts = points.map(([t, v]) => [x(t), toY(v)] as [number, number])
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

/** Phasen des Zyklus, als hinterlegte Bänder. */
const PHASES = [
  { from: 0, to: 0.05, label: 'IVK' },
  { from: 0.05, to: 0.3, label: 'Austreibung' },
  { from: 0.3, to: 0.36, label: 'IVR' },
  { from: 0.36, to: 0.8, label: 'Füllung' },
]

export default function WiggersDiagram(props: FigureProps) {
  const pY = (mmHg: number) => bands.pressure.top + bands.pressure.h - (mmHg / bands.pressure.max) * bands.pressure.h
  const vY = (ml: number) => bands.volume.top + bands.volume.h - (ml / bands.volume.max) * bands.volume.h

  const lv: [number, number][] = [
    [0, 8], [0.03, 45], [0.05, 80], [0.1, 112], [0.18, 120], [0.26, 108], [0.3, 82],
    [0.33, 40], [0.36, 10], [0.42, 4], [0.55, 5], [0.7, 6], [0.76, 11], [0.8, 8],
  ]
  const aorta: [number, number][] = [
    [0, 80], [0.05, 79], [0.1, 110], [0.18, 120], [0.26, 112], [0.3, 100], [0.32, 96],
    [0.34, 101], [0.4, 96], [0.55, 90], [0.7, 84], [0.8, 80],
  ]
  const la: [number, number][] = [
    [0, 10], [0.04, 14], [0.08, 10], [0.16, 8], [0.26, 11], [0.3, 13], [0.36, 9],
    [0.45, 4], [0.6, 5], [0.72, 7], [0.76, 12], [0.8, 10],
  ]
  const vol: [number, number][] = [
    [0, 120], [0.05, 120], [0.12, 95], [0.2, 65], [0.28, 52], [0.3, 50], [0.36, 50],
    [0.45, 85], [0.6, 105], [0.72, 108], [0.76, 118], [0.8, 120],
  ]

  // EKG: schematische Zacken statt gemessener Ableitung
  const ecgBase = bands.ecg.top + bands.ecg.h * 0.65
  const ecg =
    `M${x(0)},${ecgBase}` +
    `L${x(0.01)},${ecgBase}L${x(0.02)},${ecgBase - 34}L${x(0.035)},${ecgBase + 12}L${x(0.05)},${ecgBase}` +
    `L${x(0.16)},${ecgBase}C${x(0.2)},${ecgBase - 16} ${x(0.24)},${ecgBase - 16} ${x(0.28)},${ecgBase}` +
    `L${x(0.68)},${ecgBase}C${x(0.71)},${ecgBase - 10} ${x(0.74)},${ecgBase - 10} ${x(0.77)},${ecgBase}` +
    `L${x(0.8)},${ecgBase}`

  return (
    <Figure title="Herzzyklus im Zeitverlauf" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Druck-, Volumen- und EKG-Kurven über einen Herzzyklus">
        {PHASES.map((p, i) => (
          <g key={p.label}>
            <rect x={x(p.from)} y={bands.pressure.top} width={x(p.to) - x(p.from)} height={bands.ecg.top + bands.ecg.h - bands.pressure.top} fill={i % 2 ? 'transparent' : 'var(--fig-fill)'} />
            <text x={(x(p.from) + x(p.to)) / 2} y={bands.pressure.top - 4} textAnchor="middle" className="fig-note">
              {p.label}
            </text>
          </g>
        ))}

        {/* Druckband */}
        {[0, 40, 80, 120].map((v) => (
          <g key={v}>
            <line x1={PAD.l} x2={W - PAD.r} y1={pY(v)} y2={pY(v)} className="grid" />
            <text x={PAD.l - 8} y={pY(v) + 4} textAnchor="end" className="tick">
              {v}
            </text>
          </g>
        ))}
        <text className="axis-label" transform={`translate(14 ${bands.pressure.top + bands.pressure.h / 2}) rotate(-90)`} textAnchor="middle">
          Druck [mmHg]
        </text>
        <path d={curve(aorta, pY)} fill="none" stroke="var(--fig-art)" strokeWidth="2.4" />
        <path d={curve(lv, pY)} fill="none" stroke="var(--fig-line)" strokeWidth="2.4" />
        <path d={curve(la, pY)} fill="none" stroke="var(--fig-ven)" strokeWidth="1.8" />

        {/* Volumenband */}
        {[50, 120].map((v) => (
          <g key={v}>
            <line x1={PAD.l} x2={W - PAD.r} y1={vY(v)} y2={vY(v)} className="grid" />
            <text x={PAD.l - 8} y={vY(v) + 4} textAnchor="end" className="tick">
              {v}
            </text>
          </g>
        ))}
        <text className="axis-label" transform={`translate(14 ${bands.volume.top + bands.volume.h / 2}) rotate(-90)`} textAnchor="middle">
          Volumen [ml]
        </text>
        <path d={curve(vol, vY)} fill="none" stroke="var(--violet)" strokeWidth="2.4" />
        <text x={x(0.1)} y={vY(132)} className="fig-note">
          SV ≈ 70 ml
        </text>

        {/* EKG und Herztöne */}
        <path d={ecg} fill="none" stroke="var(--ok)" strokeWidth="1.8" />
        <text x={x(0.02) + 6} y={ecgBase - 30} className="fig-note">
          QRS
        </text>
        <text x={x(0.22)} y={ecgBase - 20} className="fig-note">
          T
        </text>
        <text x={x(0.72)} y={ecgBase - 14} textAnchor="middle" className="fig-note">
          P
        </text>
        <text x={x(0.06)} y={bands.ecg.top + 14} textAnchor="middle" className="fig-label">
          1. HT
        </text>
        <text x={x(0.33)} y={bands.ecg.top + 14} textAnchor="middle" className="fig-label">
          2. HT
        </text>

        {/* Zeitachse */}
        {[0, 0.2, 0.4, 0.6, 0.8].map((t) => (
          <text key={t} x={x(t)} y={H - 8} textAnchor="middle" className="tick">
            {t.toFixed(1)}
          </text>
        ))}
        <text x={W - PAD.r + 16} y={H - 8} className="tick">
          [s]
        </text>

        {/* Legende */}
        {[
          { label: 'Aorta', color: 'var(--fig-art)' },
          { label: 'linker Ventrikel', color: 'var(--fig-line)' },
          { label: 'linker Vorhof', color: 'var(--fig-ven)' },
          { label: 'Ventrikelvolumen', color: 'var(--violet)' },
          { label: 'EKG', color: 'var(--ok)' },
        ].map((l, i) => (
          <g key={l.label} transform={`translate(${W - PAD.r + 12} ${bands.pressure.top + 10 + i * 22})`}>
            <line x1="0" x2="20" y1="0" y2="0" stroke={l.color} strokeWidth="2.4" />
            <text x="26" y="4" className="fig-note">
              {l.label}
            </text>
          </g>
        ))}

        <line x1={PAD.l} x2={PAD.l} y1={bands.pressure.top} y2={bands.ecg.top + bands.ecg.h} stroke="var(--fig-line)" strokeWidth="1.2" />
        <line x1={PAD.l} x2={W - PAD.r} y1={bands.ecg.top + bands.ecg.h} y2={bands.ecg.top + bands.ecg.h} stroke="var(--fig-line)" strokeWidth="1.2" />
      </svg>
    </Figure>
  )
}
