import Figure, { type FigureProps } from '../../components/Figure'
import { Axes } from './lib/pkChart'
import { de, scales, type Frame } from './lib/pkScale'
import { NMB_DRUGS, clinicalDuration, onsetSeconds } from './models/relaxanzien'

/**
 * Die ganze Substanzgruppe auf einen Blick: Anschlag gegen Wirkdauer,
 * eingefärbt nach der chemischen Klasse, die über den Abbauweg entscheidet.
 */

const f: Frame = { w: 680, h: 390, pad: { l: 62, r: 160, t: 24, b: 58 }, x: [0, 200], y: [0, 100] }

const CLASS_COLOR: Record<string, string> = {
  depolarisierend: 'var(--violet)',
  aminosteroid: 'var(--fig-art)',
  benzylisochinolin: 'var(--fig-ven)',
}

const POINTS = NMB_DRUGS.map((d) => ({
  drug: d,
  onset: onsetSeconds(d),
  duration: clinicalDuration(d),
}))

/** Beschriftung versetzen, damit sich nahe Punkte nicht überdecken. */
const OFFSET: Record<string, [number, number, 'start' | 'end']> = {
  succinylcholin: [10, 4, 'start'],
  rocuronium: [-10, 4, 'end'],
  vecuronium: [-10, -8, 'end'],
  pancuronium: [-10, 4, 'end'],
  atracurium: [10, 18, 'start'],
  cisatracurium: [-10, 4, 'end'],
  mivacurium: [10, 4, 'start'],
}

/** Vecuronium und Atracurium liegen im Modell exakt übereinander. */
const JITTER: Record<string, [number, number]> = {
  vecuronium: [-5, -5],
  atracurium: [5, 5],
}

export default function NmbProfileMap(props: FigureProps) {
  const { sx, sy } = scales(f)
  return (
    <Figure title="Anschlag und Wirkdauer der Substanzen" interactive={false} {...props}>
      <svg viewBox={`0 0 ${f.w} ${f.h}`} className="chart" role="img" aria-label="Streudiagramm: Anschlagzeit gegen klinische Wirkdauer">
        <Axes
          f={f}
          xTicks={[0, 50, 100, 150, 200]}
          yTicks={[0, 25, 50, 75, 100]}
          xLabel="Anschlagzeit bei Intubationsdosis [s]"
          yLabel="klinische Wirkdauer [min]"
        />
        {POINTS.map((p) => {
          const [dx, dy, anchor] = OFFSET[p.drug.id]
          const [jx, jy] = JITTER[p.drug.id] ?? [0, 0]
          return (
            <g key={p.drug.id}>
              <circle cx={sx(p.onset) + jx} cy={sy(p.duration) + jy} r={6} fill={CLASS_COLOR[p.drug.cls]} />
              <text
                x={sx(p.onset) + jx + dx}
                y={sy(p.duration) + jy + dy}
                textAnchor={anchor}
                className="fig-note"
                paintOrder="stroke"
                stroke="var(--surface)"
                strokeWidth={4}
              >
                {p.drug.name}
              </text>
            </g>
          )
        })}
        <g transform={`translate(${f.w - f.pad.r + 12} ${f.pad.t + 16})`}>
          {Object.entries(CLASS_COLOR).map(([cls, color], i) => (
            <g key={cls} transform={`translate(0 ${i * 24})`}>
              <circle cx={6} cy={-4} r={6} fill={color} />
              <text x={20} className="fig-note">
                {cls}
              </text>
            </g>
          ))}
          <text y={102} className="fig-note">
            links unten: kurzer Eingriff
          </text>
          <text y={122} className="fig-note">
            rechts oben: lange Operation
          </text>
          <text y={150} className="fig-note">
            Vecuronium und Atracurium
          </text>
          <text y={168} className="fig-note">
            liegen übereinander.
          </text>
        </g>
        <text x={f.pad.l + 8} y={f.pad.t + 14} className="fig-note">
          Werte aus dem Modell bei üblicher Intubationsdosis
        </text>
      </svg>
      <div className="fig-note">
        {NMB_DRUGS.map((d) => (
          <div key={d.id}>
            <strong>{d.name}:</strong> {de(d.intubation, 2)} mg/kg, {d.elimination}.
          </div>
        ))}
      </div>
    </Figure>
  )
}
