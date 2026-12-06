import { useMemo } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { Axes } from './lib/pkChart'
import { de, path, scales, type Frame } from './lib/pkScale'
import { IV_AGENTS, csht } from './models/ivanaesthetika'

/**
 * Nach langer Infusion entscheidet nicht die Halbwertszeit, sondern die
 * Füllung der peripheren Kompartimente, wie schnell die Wirkung nachlässt.
 */

const f: Frame = { w: 680, h: 330, pad: { l: 58, r: 158, t: 20, b: 54 }, x: [0, 480], y: [0, 120] }
const SHOWN = ['remimazolam', 'propofol', 'etomidat', 'midazolam', 'thiopental']
const COLORS: Record<string, string> = {
  remimazolam: 'var(--fig-ven)',
  propofol: 'var(--fig-art)',
  etomidat: 'var(--fig-cond)',
  midazolam: 'var(--violet)',
  thiopental: 'var(--fig-muscle)',
}

export default function IvContextSensitive(props: FigureProps) {
  const { sy } = scales(f)
  const curves = useMemo(
    () =>
      SHOWN.map((id) => {
        const agent = IV_AGENTS.find((a) => a.id === id)!
        const pts: [number, number][] = []
        for (let t = 10; t <= 480; t += 10) pts.push([t, csht(agent, t)])
        return { agent, d: path(f, pts), last: csht(agent, 480) }
      }),
    [],
  )

  return (
    <Figure title="Kontextsensitive Halbwertszeit" interactive={false} {...props}>
      <svg viewBox={`0 0 ${f.w} ${f.h}`} className="chart" role="img" aria-label="Abfallzeit um die Hälfte in Abhängigkeit von der Infusionsdauer">
        <Axes
          f={f}
          xTicks={[0, 120, 240, 360, 480]}
          yTicks={[0, 30, 60, 90, 120]}
          xLabel="Dauer der Infusion [min]"
          yLabel="Zeit bis zum Abfall um die Hälfte [min]"
        />
        {curves.map((c) => (
          <path key={c.agent.id} d={c.d} fill="none" stroke={COLORS[c.agent.id]} strokeWidth={2.2} />
        ))}
        <g transform={`translate(${f.w - f.pad.r + 12} ${f.pad.t + 16})`}>
          {curves
            .slice()
            .sort((a, b) => b.last - a.last)
            .map((c, i) => (
              <g key={c.agent.id} transform={`translate(0 ${i * 26})`}>
                <line x1={0} x2={22} y1={-4} y2={-4} stroke={COLORS[c.agent.id]} strokeWidth={2.4} />
                <text x={28} className="fig-note">
                  {c.agent.name}
                </text>
                <text x={28} y={14} className="fig-note">
                  {de(c.last, 0)} min nach 8 h
                </text>
              </g>
            ))}
        </g>
        <text x={f.pad.l + 10} y={sy(114)} className="fig-note">
          Remimazolam bleibt flach: die Esterasen arbeiten unabhängig vom Speicher.
        </text>
      </svg>
    </Figure>
  )
}
