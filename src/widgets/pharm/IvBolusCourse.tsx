import { useMemo, useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { Axes } from './lib/pkChart'
import { de, path, scales, type Frame } from './lib/pkScale'
import { IV_AGENTS, agentById, bolusCourse, emergenceTime, peakEffectTime } from './models/ivanaesthetika'

/**
 * Eine Einzeldosis endet nicht durch Abbau, sondern durch Umverteilung: die
 * Konzentration am Effektort steigt in einer Minute und fällt in wenigen.
 */

const f: Frame = { w: 680, h: 340, pad: { l: 56, r: 150, t: 20, b: 54 }, x: [0, 20], y: [0, 1.6] }

export default function IvBolusCourse(props: FigureProps) {
  const [id, setId] = useState('propofol')
  const [doseFactor, setDoseFactor] = useState(100)
  const agent = agentById(id)
  const { sx, sy } = scales(f)

  const { cpPath, cePath, relative, peak, emerge } = useMemo(() => {
    const dosePerKg = { propofol: 2, thiopental: 4, etomidat: 0.3, ketamin: 1.5, remimazolam: 0.25, midazolam: 0.1 }[agent.id] ?? 2
    const dose = dosePerKg * 70 * (doseFactor / 100)
    const course = bolusCourse(agent, dose, 20)
    const peakCe = Math.max(...course.map((p) => p.ce))
    // Auf den Höchstwert normiert, damit alle Substanzen vergleichbar bleiben.
    const norm = (v: number) => v / peakCe
    return {
      cpPath: path(f, course.map((p) => [p.t, norm(p.cp)] as [number, number])),
      cePath: path(f, course.map((p) => [p.t, norm(p.ce)] as [number, number])),
      relative: norm(agent.wakeUp),
      peak: peakEffectTime(agent),
      emerge: emergenceTime(agent, dosePerKg * (doseFactor / 100)),
    }
  }, [agent, doseFactor])

  return (
    <Figure title="Verlauf nach einer Einleitungsdosis" interactive {...props}>
      <svg viewBox={`0 0 ${f.w} ${f.h}`} className="chart" role="img" aria-label={`${agent.name}: Höchstwert am Effektort nach ${peak} Sekunden`}>
        <Axes
          f={f}
          xTicks={[0, 5, 10, 15, 20]}
          yTicks={[0, 0.4, 0.8, 1.2, 1.6]}
          xLabel="Zeit nach dem Bolus [min]"
          yLabel="Anteil des Höchstwerts"
          yFormat={(v) => de(v, 1)}
        />
        <path d={cpPath} fill="none" stroke="var(--fig-ven)" strokeWidth={2} strokeDasharray="6 4" />
        <path d={cePath} fill="none" stroke="var(--fig-art)" strokeWidth={2.4} />
        <line x1={sx(0)} x2={sx(20)} y1={sy(relative)} y2={sy(relative)} stroke="var(--warn)" strokeWidth={1.4} strokeDasharray="3 3" />
        <text x={sx(19.5)} y={sy(relative) - 6} textAnchor="end" className="fig-note">
          Schwelle des Erwachens
        </text>
        <circle cx={sx(peak / 60)} cy={sy(1)} r={4} fill="var(--fig-art)" />

        <g transform={`translate(${f.w - f.pad.r + 12} ${f.pad.t + 14})`}>
          <text className="fig-label">{agent.name}</text>
          <text y={22} className="fig-note">
            {agent.dose}
          </text>
          <line x1={0} x2={26} y1={44} y2={44} stroke="var(--fig-art)" strokeWidth={2.4} />
          <text x={32} y={48} className="fig-note">
            Effektort
          </text>
          <line x1={0} x2={26} y1={66} y2={66} stroke="var(--fig-ven)" strokeWidth={2} strokeDasharray="6 4" />
          <text x={32} y={70} className="fig-note">
            Plasma
          </text>
        </g>
      </svg>

      <div className="controls">
        <div className="segmented">
          {IV_AGENTS.map((a) => (
            <button key={a.id} type="button" className={a.id === id ? 'is-active' : ''} onClick={() => setId(a.id)}>
              {a.name}
            </button>
          ))}
        </div>
        <Slider label="Anteil der üblichen Einleitungsdosis" value={doseFactor} min={50} max={200} step={10} unit="%" onChange={setDoseFactor} />
        <div className="readout">
          <div>
            <span className="fig-value">{peak} s</span>
            <span>bis zum Höchstwert am Effektort</span>
          </div>
          <div>
            <span className="fig-value">{emerge === null ? 'über 60' : de(emerge, 1)} min</span>
            <span>bis zum Unterschreiten der Aufwachschwelle</span>
          </div>
        </div>
        <p className="fig-note">{agent.note}</p>
      </div>
    </Figure>
  )
}
