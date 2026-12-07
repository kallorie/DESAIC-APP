import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { Axes } from './lib/chart'
import { de, scales, type Frame } from './lib/scale'
import { anesthesiaCore } from './models/thermoreg'

/**
 * Unter Allgemeinanästhesie fällt die Kerntemperatur in drei Phasen: rasche
 * Umverteilung in der ersten Stunde, langsamer linearer Verlust über mehrere
 * Stunden und schließlich ein Plateau, wenn die thermoregulatorische
 * Vasokonstriktion wieder einsetzt. Der Schieber liest die Phasen ab.
 */

const f: Frame = { w: 470, h: 290, pad: { l: 50, r: 16, t: 24, b: 46 }, x: [0, 240], y: [34, 37.5] }
const { sx, sy } = scales(f)

const curve: [number, number][] = Array.from({ length: 49 }, (_, i) => {
  const m = (i / 48) * 240
  return [m, anesthesiaCore(m)]
})

function line(pts: [number, number][]) {
  return pts.map(([a, b], i) => `${i ? 'L' : 'M'}${sx(a).toFixed(1)},${sy(b).toFixed(1)}`).join('')
}

function phaseOf(min: number): string {
  if (min <= 60) return 'Phase 1: Umverteilung'
  if (min <= 240) return 'Phase 2: linearer Verlust'
  return 'Phase 3: Plateau'
}

export default function AnesthesiaHeatCurve(props: FigureProps) {
  const [min, setMin] = useState(30)
  const core = anesthesiaCore(min)

  return (
    <Figure title="Dreiphasiger Temperaturverlauf unter Anästhesie" interactive {...props}>
      <svg viewBox="0 0 700 290" className="chart" role="img" aria-label={`Kerntemperatur ${de(core, 1)} Grad nach ${de(min, 0)} Minuten`}>
        <Axes
          f={f}
          xTicks={[0, 60, 120, 180, 240]}
          yTicks={[34, 35, 36, 37]}
          xLabel="Zeit [min]"
          yLabel="Kerntemperatur [°C]"
          xFormat={(v) => de(v, 0)}
          yFormat={(v) => de(v, 0)}
        >
          {/* Phasenhintergrund */}
          <rect x={sx(0)} y={f.pad.t} width={sx(60) - sx(0)} height={f.h - f.pad.t - f.pad.b} fill="var(--fig-art)" opacity={0.08} />
          <rect x={sx(60)} y={f.pad.t} width={sx(240) - sx(60)} height={f.h - f.pad.t - f.pad.b} fill="var(--brand)" opacity={0.06} />
          <path d={line(curve)} fill="none" stroke="var(--brand)" strokeWidth={2.4} />
          <line x1={sx(min)} y1={sy(34)} x2={sx(min)} y2={sy(core)} stroke="var(--fig-line)" strokeWidth={0.8} strokeDasharray="3 3" />
          <circle cx={sx(min)} cy={sy(core)} r={5} fill="var(--fig-art)" />
        </Axes>

        <g transform="translate(510 70)">
          <text x={0} y={0} className="fig-note">
            Kerntemperatur
          </text>
          <text x={0} y={26} className="fig-value" style={{ fontSize: 20, fill: 'var(--fig-art)' }}>
            {de(core, 1)} °C
          </text>
          <text x={0} y={58} className="fig-value" style={{ fill: 'var(--text)' }}>
            {phaseOf(min)}
          </text>
          <text x={0} y={92} className="fig-note">
            1: Blut fließt in die
          </text>
          <text x={0} y={108} className="fig-note">
            vasodilatierte Peripherie.
          </text>
          <text x={0} y={132} className="fig-note">
            2: Verlust über die Haut
          </text>
          <text x={0} y={148} className="fig-note">
            übersteigt die Produktion.
          </text>
          <text x={0} y={172} className="fig-note">
            3: Vasokonstriktion fängt
          </text>
          <text x={0} y={188} className="fig-note">
            den Kern wieder ab.
          </text>
        </g>
      </svg>

      <div className="controls">
        <Slider label="Zeit nach Einleitung" value={min} min={0} max={240} step={5} unit="min" format={(v) => de(v, 0)} onChange={setMin} />
        <p className="fig-note">
          Der größte Teil des Abfalls entsteht schon in der ersten Stunde durch Umverteilung und lässt sich nur durch
          vorheriges Vorwärmen der Peripherie mildern. Aktives Erwärmen während der Operation wirkt vor allem in Phase 2.
        </p>
      </div>
    </Figure>
  )
}
