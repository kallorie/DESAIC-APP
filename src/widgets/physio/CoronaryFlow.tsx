import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Zeitlicher Verlauf der Koronardurchblutung über einen Herzzyklus, getrennt
 * für linke und rechte Koronararterie, unter dem Druckverlauf im linken
 * Ventrikel und in der Aorta.
 */

const W = 620
const H = 400
const PAD = { l: 56, r: 126, t: 16, b: 34 }
const PLOT_W = W - PAD.l - PAD.r
const T = 0.8

const press = { top: 16, h: 150, max: 130 }
const flow = { top: 196, h: 160, max: 180 }

const x = (t: number) => PAD.l + (t / T) * PLOT_W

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

export default function CoronaryFlow(props: FigureProps) {
  const pY = (v: number) => press.top + press.h - (v / press.max) * press.h
  const fY = (v: number) => flow.top + flow.h - (v / flow.max) * flow.h

  const aorta: [number, number][] = [
    [0, 80], [0.05, 79], [0.1, 110], [0.18, 120], [0.26, 112], [0.3, 100], [0.32, 96], [0.34, 101], [0.45, 95], [0.6, 88], [0.8, 80],
  ]
  const lv: [number, number][] = [
    [0, 8], [0.03, 45], [0.05, 80], [0.1, 112], [0.18, 120], [0.26, 108], [0.3, 82], [0.33, 40], [0.36, 10], [0.5, 5], [0.7, 7], [0.8, 8],
  ]
  // Linke Koronararterie: Fluss bricht in der Systole ein, Maximum früh in der Diastole
  const left: [number, number][] = [
    [0, 60], [0.04, 12], [0.08, 30], [0.16, 42], [0.26, 46], [0.32, 70], [0.38, 150], [0.44, 160], [0.55, 125], [0.68, 90], [0.8, 60],
  ]
  // Rechte Koronararterie: niedrigerer Wanddruck, Fluss in Systole und Diastole
  const right: [number, number][] = [
    [0, 38], [0.06, 52], [0.14, 64], [0.22, 66], [0.3, 56], [0.38, 58], [0.5, 52], [0.65, 44], [0.8, 38],
  ]

  return (
    <Figure title="Koronardurchblutung im Herzzyklus" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Fluss in linker und rechter Koronararterie über einen Herzzyklus im Vergleich zum Druckverlauf">
        {/* Systole hinterlegen */}
        <rect x={x(0)} y={press.top} width={x(0.36) - x(0)} height={flow.top + flow.h - press.top} fill="var(--fig-fill)" />
        <text x={(x(0) + x(0.36)) / 2} y={press.top - 3} textAnchor="middle" className="fig-note">
          Systole
        </text>
        <text x={(x(0.36) + x(0.8)) / 2} y={press.top - 3} textAnchor="middle" className="fig-note">
          Diastole
        </text>

        {[0, 40, 80, 120].map((v) => (
          <g key={v}>
            <line x1={PAD.l} x2={W - PAD.r} y1={pY(v)} y2={pY(v)} className="grid" />
            <text x={PAD.l - 8} y={pY(v) + 4} textAnchor="end" className="tick">
              {v}
            </text>
          </g>
        ))}
        <text className="axis-label" transform={`translate(14 ${press.top + press.h / 2}) rotate(-90)`} textAnchor="middle">
          Druck [mmHg]
        </text>
        <path d={curve(aorta, pY)} fill="none" stroke="var(--fig-art)" strokeWidth="2.4" />
        <path d={curve(lv, pY)} fill="none" stroke="var(--fig-line)" strokeWidth="2.4" />

        {[0, 60, 120, 180].map((v) => (
          <g key={v}>
            <line x1={PAD.l} x2={W - PAD.r} y1={fY(v)} y2={fY(v)} className="grid" />
            <text x={PAD.l - 8} y={fY(v) + 4} textAnchor="end" className="tick">
              {v}
            </text>
          </g>
        ))}
        <text className="axis-label" transform={`translate(14 ${flow.top + flow.h / 2}) rotate(-90)`} textAnchor="middle">
          Fluss [ml/min]
        </text>
        <path d={curve(left, fY)} fill="none" stroke="var(--fig-art)" strokeWidth="2.4" />
        <path d={curve(right, fY)} fill="none" stroke="var(--fig-ven)" strokeWidth="2.4" />

        {[0, 0.2, 0.4, 0.6, 0.8].map((t) => (
          <text key={t} x={x(t)} y={H - 10} textAnchor="middle" className="tick">
            {t.toFixed(1)}
          </text>
        ))}
        <text x={W - PAD.r + 16} y={H - 10} className="tick">
          [s]
        </text>

        {[
          { label: 'Aortendruck', color: 'var(--fig-art)', y: 0 },
          { label: 'Druck im LV', color: 'var(--fig-line)', y: 22 },
          { label: 'Fluss LCA (links)', color: 'var(--fig-art)', y: 56 },
          { label: 'Fluss RCA (rechts)', color: 'var(--fig-ven)', y: 78 },
        ].map((l) => (
          <g key={l.label} transform={`translate(${W - PAD.r + 10} ${press.top + 14 + l.y})`}>
            <line x1="0" x2="18" y1="0" y2="0" stroke={l.color} strokeWidth="2.4" />
            <text x="24" y="4" className="fig-note">
              {l.label}
            </text>
          </g>
        ))}

        <line x1={PAD.l} x2={PAD.l} y1={press.top} y2={flow.top + flow.h} stroke="var(--fig-line)" strokeWidth="1.2" />
        <line x1={PAD.l} x2={W - PAD.r} y1={flow.top + flow.h} y2={flow.top + flow.h} stroke="var(--fig-line)" strokeWidth="1.2" />
      </svg>
    </Figure>
  )
}
