import { useMemo, useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { Axes } from './lib/pkChart'
import { de, path, scales, type Frame } from './lib/pkScale'
import { TCI_TARGETS, agentById, tciCourse } from './models/ivanaesthetika'

/**
 * Zielsteuerung: Die Pumpe rechnet mit dem Plasma, wirksam ist der Effektort.
 * Zwischen beiden liegt die Hysterese, die ke0 beschreibt.
 */

const f: Frame = { w: 680, h: 340, pad: { l: 56, r: 152, t: 22, b: 54 }, x: [0, 30], y: [0, 10] }

export default function TciHysteresis(props: FigureProps) {
  const [target, setTarget] = useState(4)
  const [ke0, setKe0] = useState(1.21)
  const { sx, sy } = scales(f)

  const { cp, ce, reached } = useMemo(() => {
    const agent = { ...agentById('propofol'), ke0 }
    const course = tciCourse(agent, target, 20)
    const hit = course.find((p) => p.ce >= target * 0.95)
    return {
      cp: path(f, course.map((p) => [p.t, p.cp] as [number, number])),
      ce: path(f, course.map((p) => [p.t, p.ce] as [number, number])),
      reached: hit ? Math.round(hit.t * 60) : null,
    }
  }, [target, ke0])

  return (
    <Figure title="Zielsteuerung und die Verzögerung am Effektort" interactive {...props}>
      <svg viewBox={`0 0 ${f.w} ${f.h}`} className="chart" role="img" aria-label={`Zielkonzentration ${de(target, 1)} µg/ml`}>
        <Axes
          f={f}
          xTicks={[0, 5, 10, 15, 20, 25, 30]}
          yTicks={[0, 2, 4, 6, 8, 10]}
          xLabel="Zeit [min]"
          yLabel="Konzentration [µg/ml]"
        />
        {TCI_TARGETS.filter((t) => t.id !== 'erwachen').map((t) => (
          <rect key={t.id} x={sx(0)} y={sy(t.high)} width={sx(30) - sx(0)} height={sy(t.low) - sy(t.high)} fill="var(--brand-soft)" opacity={0.35} />
        ))}
        <line x1={sx(0)} x2={sx(30)} y1={sy(target)} y2={sy(target)} stroke="var(--fig-line)" strokeWidth={1} strokeDasharray="4 4" />
        <line x1={sx(20)} x2={sx(20)} y1={sy(0)} y2={sy(10)} stroke="var(--fig-line)" strokeWidth={1} />
        <text x={sx(20) + 6} y={sy(9.6)} className="fig-note" paintOrder="stroke" stroke="var(--surface)" strokeWidth={4}>
          Infusion aus
        </text>
        <path d={cp} fill="none" stroke="var(--fig-ven)" strokeWidth={2} strokeDasharray="6 4" />
        <path d={ce} fill="none" stroke="var(--fig-art)" strokeWidth={2.4} />
        {TCI_TARGETS.filter((t) => t.id !== 'erwachen').map((t) => (
          <text key={t.id} x={sx(29.4)} y={sy(t.high) + 14} textAnchor="end" className="fig-note" paintOrder="stroke" stroke="var(--surface)" strokeWidth={4}>
            {t.label}
          </text>
        ))}
        {reached !== null && (
          <g>
            <circle cx={sx(reached / 60)} cy={sy(target * 0.95)} r={4} fill="var(--fig-art)" />
            <text x={sx(reached / 60) + 8} y={sy(target * 0.95) - 8} className="fig-note" paintOrder="stroke" stroke="var(--surface)" strokeWidth={4}>
              Effektort fast am Ziel
            </text>
          </g>
        )}

        <g transform={`translate(${f.w - f.pad.r + 12} ${f.pad.t + 16})`}>
          <line x1={0} x2={24} y1={-4} y2={-4} stroke="var(--fig-ven)" strokeWidth={2} strokeDasharray="6 4" />
          <text x={30} className="fig-note">
            Plasma
          </text>
          <line x1={0} x2={24} y1={22} y2={22} stroke="var(--fig-art)" strokeWidth={2.4} />
          <text x={30} y={26} className="fig-note">
            Effektort
          </text>
          <text y={62} className="fig-note">
            Ziel erreicht nach
          </text>
          <text y={82} className="fig-value">
            {reached === null ? '–' : `${reached} s`}
          </text>
        </g>
      </svg>

      <div className="controls">
        <Slider label="Zielkonzentration am Effektort" value={target} min={1} max={8} step={0.5} unit="µg/ml" format={(v) => de(v, 1)} onChange={setTarget} />
        <Slider label="ke0: Geschwindigkeit des Ausgleichs zwischen Plasma und Wirkort" value={ke0} min={0.2} max={2} step={0.05} unit="1/min" format={(v) => de(v, 2)} onChange={setKe0} />
        <p className="fig-note">
          Ein kleines ke0 bedeutet eine träge Substanz: Die Pumpe muss überdosieren, um den Wirkort rechtzeitig zu erreichen,
          und beim Abstellen hält die Wirkung länger an.
        </p>
      </div>
    </Figure>
  )
}
