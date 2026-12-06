import { useMemo, useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { Axes } from './lib/pkChart'
import { de, path, scales, type Frame } from './lib/pkScale'
import {
  type Reversal,
  blockDepth,
  drugById,
  nmbCourse,
  reversalCourse,
  sugammadexCapacity,
  timeToRecovery,
} from './models/relaxanzien'

/**
 * Der Unterschied zwischen beiden Antagonisten liegt nicht in der
 * Geschwindigkeit allein, sondern darin, ob die Blockadetiefe eine Rolle
 * spielt: Neostigmin braucht eine begonnene Erholung, Sugammadex nur genug
 * Bindungsreserve.
 */

const f: Frame = { w: 680, h: 340, pad: { l: 56, r: 152, t: 22, b: 54 }, x: [0, 120], y: [0, 1] }
const ROC = drugById('rocuronium')

const AGENTS: { id: Reversal; label: string }[] = [
  { id: 'keine', label: 'ohne Antagonist' },
  { id: 'neostigmin', label: 'Neostigmin 50 µg/kg' },
  { id: 'sugammadex', label: 'Sugammadex' },
]

export default function NmbReversal(props: FigureProps) {
  const [agent, setAgent] = useState<Reversal>('sugammadex')
  const [at, setAt] = useState(30)
  const [sugDose, setSugDose] = useState(2)
  const [nmbDose, setNmbDose] = useState(0.6)
  const { sx, sy } = scales(f)

  const data = useMemo(() => {
    const dose = agent === 'sugammadex' ? sugDose : 50
    const spontan = nmbCourse(ROC, { dose: nmbDose, minutes: 120, dt: 0.1 })
    const course = reversalCourse(ROC, { at, agent, dose, nmbDose, minutes: 120 })
    const atPoint = spontan.find((p) => p.t >= at) ?? spontan[spontan.length - 1]
    return {
      spontan: path(f, spontan.map((p) => [p.t, p.ratio] as [number, number])),
      ratio: path(f, course.map((p) => [p.t, p.ratio] as [number, number])),
      t1: path(f, course.map((p) => [p.t, p.t1] as [number, number])),
      depth: blockDepth(atPoint.u),
      recovery: timeToRecovery(ROC, { at, agent, dose, nmbDose, minutes: 240 }),
      capacity: sugammadexCapacity(sugDose, ROC),
      remaining: nmbDose * Math.exp(-ROC.b * at),
    }
  }, [agent, at, sugDose, nmbDose])

  return (
    <Figure title="Antagonisierung: Neostigmin und Sugammadex" interactive {...props}>
      <svg
        viewBox={`0 0 ${f.w} ${f.h}`}
        className="chart"
        role="img"
        aria-label={`Antagonisierung in Minute ${de(at, 0)}: ${AGENTS.find((a) => a.id === agent)?.label}`}
      >
        <Axes
          f={f}
          xTicks={[0, 20, 40, 60, 80, 100, 120]}
          yTicks={[0, 0.25, 0.5, 0.75, 1]}
          xLabel="Zeit nach dem Bolus [min]"
          yLabel="Anteil des Ausgangswerts"
          yFormat={(v) => de(v, 2)}
        />
        <line x1={sx(0)} x2={sx(120)} y1={sy(0.9)} y2={sy(0.9)} stroke="var(--fig-line)" strokeWidth={1} strokeDasharray="4 4" />
        <path d={data.spontan} fill="none" stroke="var(--fig-line)" strokeWidth={1.6} strokeDasharray="5 4" />
        <path d={data.t1} fill="none" stroke="var(--fig-ven)" strokeWidth={1.8} />
        <path d={data.ratio} fill="none" stroke="var(--fig-art)" strokeWidth={2.6} />
        {agent !== 'keine' && (
          <line x1={sx(at)} x2={sx(at)} y1={sy(0)} y2={sy(1)} stroke="var(--fig-line)" strokeWidth={1.2} />
        )}
        {agent !== 'keine' && (
          <text x={sx(at) + 6} y={sy(0.78)} className="fig-note" paintOrder="stroke" stroke="var(--surface)" strokeWidth={4}>
            Antagonist
          </text>
        )}
        <text x={sx(119)} y={sy(0.9) - 8} textAnchor="end" className="fig-note" paintOrder="stroke" stroke="var(--surface)" strokeWidth={4}>
          Extubationsschwelle 0,9
        </text>

        <g transform={`translate(${f.w - f.pad.r + 12} ${f.pad.t + 16})`}>
          <line x1={0} x2={22} y1={-4} y2={-4} stroke="var(--fig-art)" strokeWidth={2.6} />
          <text x={28} className="fig-note">
            TOF-Ratio
          </text>
          <line x1={0} x2={22} y1={22} y2={22} stroke="var(--fig-ven)" strokeWidth={1.8} />
          <text x={28} y={26} className="fig-note">
            T1
          </text>
          <line x1={0} x2={22} y1={48} y2={48} stroke="var(--fig-line)" strokeWidth={1.6} strokeDasharray="5 4" />
          <text x={28} y={52} className="fig-note">
            ohne Antagonist
          </text>
          <text y={88} className="fig-note">
            Tiefe bei der Gabe
          </text>
          <text y={108} className="fig-value">
            {data.depth}
          </text>
          <text y={140} className="fig-note">
            bis Ratio 0,9
          </text>
          <text y={160} className="fig-value">
            {Number.isFinite(data.recovery) ? `${de(data.recovery, 1)} min` : 'über 2 h'}
          </text>
        </g>
      </svg>

      <div className="controls">
        <div className="segmented">
          {AGENTS.map((a) => (
            <button key={a.id} type="button" className={a.id === agent ? 'is-active' : ''} onClick={() => setAgent(a.id)}>
              {a.label}
            </button>
          ))}
        </div>
        <Slider label="Rocuronium" value={nmbDose} min={0.6} max={1.2} step={0.6} unit="mg/kg" format={(v) => de(v, 1)} onChange={setNmbDose} />
        <Slider label="Antagonist nach" value={at} min={2} max={90} step={1} unit="min" format={(v) => de(v, 0)} onChange={setAt} />
        {agent === 'sugammadex' && (
          <Slider label="Sugammadex" value={sugDose} min={2} max={16} step={2} unit="mg/kg" format={(v) => de(v, 0)} onChange={setSugDose} />
        )}
        {agent === 'sugammadex' && (
          <div className="readout">
            <div>
              <span className="fig-value">{de(data.remaining, 2)} mg/kg</span>
              <span>noch im Körper</span>
            </div>
            <div>
              <span className="fig-value">{de(data.capacity, 2)} mg/kg</span>
              <span>davon durch {de(sugDose, 0)} mg/kg Sugammadex sicher gebunden</span>
            </div>
          </div>
        )}
        <p className="fig-note">
          {agent === 'neostigmin'
            ? 'Neostigmin erhöht das Angebot an Acetylcholin und hat damit eine Obergrenze: Im tiefen Block bleibt die Erholung aus, weil die Rezeptoren besetzt bleiben.'
            : agent === 'sugammadex'
              ? 'Sugammadex umhüllt das Molekül selbst. Entscheidend ist allein, ob die Bindungsreserve die noch vorhandene Menge übersteigt.'
              : 'Ohne Antagonist entscheidet allein die Ausscheidung; die Ratio erreicht 0,9 lange nach der vollen Einzelzuckung.'}
        </p>
      </div>
    </Figure>
  )
}
