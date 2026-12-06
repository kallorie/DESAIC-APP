import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { Axes } from './lib/chart'
import { de, scales, type Frame } from './lib/scale'
import { CYP_MODULATORS, enzymeActivity } from './models/leber'

/**
 * Enzymhemmung und Enzyminduktion wirken auf verschiedenen Zeitskalen. Die
 * Hemmung setzt innerhalb von Stunden ein, die Induktion braucht Tage, weil
 * neues Enzym synthetisiert werden muss, und klingt nach Absetzen ebenso
 * langsam wieder ab.
 */

const f: Frame = { w: 460, h: 290, pad: { l: 52, r: 16, t: 24, b: 46 }, x: [0, 14], y: [0, 2.6] }
const { sx, sy } = scales(f)

type Kind = 'induktion' | 'hemmung'

function curve(kind: Kind): [number, number][] {
  return Array.from({ length: 57 }, (_, i) => {
    const d = (i / 56) * 14
    return [d, enzymeActivity(kind, d)] as [number, number]
  })
}

function line(pts: [number, number][]) {
  return pts.map(([a, b], i) => `${i ? 'L' : 'M'}${sx(a).toFixed(1)},${sy(b).toFixed(1)}`).join('')
}

export default function EnzymeModulation(props: FigureProps) {
  const [day, setDay] = useState(4)
  const [kind, setKind] = useState<Kind>('induktion')
  const value = enzymeActivity(kind, day)

  return (
    <Figure title="Enzyminduktion und Enzymhemmung über die Zeit" interactive {...props}>
      <svg viewBox="0 0 700 290" className="chart" role="img" aria-label={`Relative Enzymaktivität bei ${kind} nach ${de(day, 0)} Tagen`}>
        <Axes
          f={f}
          xTicks={[0, 2, 4, 7, 10, 14]}
          yTicks={[0, 0.5, 1, 1.5, 2, 2.5]}
          xLabel="Tage nach Beginn"
          yLabel="relative Enzymaktivität"
          yFormat={(v) => de(v, 1)}
        >
          <line x1={sx(0)} y1={sy(1)} x2={sx(14)} y2={sy(1)} stroke="var(--fig-line)" strokeWidth={0.8} strokeDasharray="4 4" />
          <path d={line(curve('hemmung'))} fill="none" stroke="var(--fig-ven)" strokeWidth={kind === 'hemmung' ? 2.6 : 1.2} opacity={kind === 'hemmung' ? 1 : 0.35} />
          <path d={line(curve('induktion'))} fill="none" stroke="var(--fig-art)" strokeWidth={kind === 'induktion' ? 2.6 : 1.2} opacity={kind === 'induktion' ? 1 : 0.35} />
          <line x1={sx(day)} y1={sy(0)} x2={sx(day)} y2={sy(value)} stroke="var(--fig-line)" strokeWidth={0.8} strokeDasharray="3 3" />
          <circle cx={sx(day)} cy={sy(value)} r={5} style={{ fill: kind === 'induktion' ? 'var(--fig-art)' : 'var(--fig-ven)' }} />
        </Axes>

        <g transform="translate(496 46)">
          <text x={0} y={0} className="fig-value" style={{ fill: 'var(--fig-art)' }}>
            Induktion
          </text>
          <text x={0} y={18} className="fig-note">
            langsam, über Tage
          </text>
          {CYP_MODULATORS.induktoren.slice(0, 4).map((m, i) => (
            <text key={m} x={0} y={40 + i * 16} className="fig-note">
              · {m}
            </text>
          ))}
          <text x={0} y={128} className="fig-value" style={{ fill: 'var(--fig-ven)' }}>
            Hemmung
          </text>
          <text x={0} y={146} className="fig-note">
            rasch, über Stunden
          </text>
          {CYP_MODULATORS.hemmer.slice(0, 4).map((m, i) => (
            <text key={m} x={0} y={168 + i * 16} className="fig-note">
              · {m}
            </text>
          ))}
        </g>
      </svg>

      <div className="controls">
        <div className="segmented">
          <button type="button" className={kind === 'induktion' ? 'is-active' : ''} onClick={() => setKind('induktion')}>
            Induktion
          </button>
          <button type="button" className={kind === 'hemmung' ? 'is-active' : ''} onClick={() => setKind('hemmung')}>
            Hemmung
          </button>
        </div>
        <Slider label="Tag" value={day} min={0} max={14} step={1} unit="d" format={(v) => de(v, 0)} onChange={setDay} />
        <p className="fig-note">
          Aktuelle Aktivität: {de(value * 100, 0)} % der Ausgangsaktivität. Eine Hemmung erhöht den Spiegel des Substrats
          sofort und kann toxisch werden; eine Induktion senkt den Spiegel erst nach Tagen und lässt ihn nach Absetzen
          des Induktors ebenso verzögert wieder ansteigen.
        </p>
      </div>
    </Figure>
  )
}
