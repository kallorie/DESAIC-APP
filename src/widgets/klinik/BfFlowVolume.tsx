import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { de } from '../physio/lib/scale'
import { flowVolumeLoop, type LoopKind } from './models/befund'

/**
 * Fluss-Volumen-Kurve: normale Form im Vergleich zu Obstruktion, Restriktion
 * und den drei Formen der Stenose der großen Atemwege.
 */

const KINDS: { id: LoopKind; label: string; note: string }[] = [
  { id: 'normal', label: 'Normal', note: 'Steiler Anstieg zum Spitzenfluss, danach annähernd linearer Abfall; Inspiration halbkreisförmig.' },
  {
    id: 'obstruktiv',
    label: 'Obstruktion',
    note: 'Konkav ausgebuchteter absteigender Schenkel: Die kleinen Atemwege kollabieren früh in der Exspiration. Spitzenfluss und FEV₁ sinken, das Residualvolumen steigt.',
  },
  {
    id: 'restriktiv',
    label: 'Restriktion',
    note: 'Form erhalten, aber verkleinert und nach rechts verschoben: Die Vitalkapazität ist vermindert, die Lunge beginnt bei niedrigerer TLC. Der Tiffeneau-Index ist normal oder erhöht.',
  },
  {
    id: 'fix',
    label: 'Fixierte Stenose',
    note: 'Plateau in Ex- und Inspiration: Der Fluss ist in beiden Richtungen durch einen starren Querschnitt begrenzt, etwa bei Trachealstenose nach Langzeitintubation.',
  },
  {
    id: 'extrathorakal',
    label: 'Variabel extrathorakal',
    note: 'Plateau nur in der Inspiration: Der Unterdruck im Lumen zieht die extrathorakale Stenose zusammen, etwa bei Stimmlippenparese oder Struma.',
  },
  {
    id: 'intrathorakal',
    label: 'Variabel intrathorakal',
    note: 'Plateau nur in der Exspiration: Der positive Pleuradruck komprimiert die intrathorakale Trachea, etwa bei Tracheomalazie oder Mediastinaltumor.',
  },
]

const W = 640
const H = 330
const L = 56
const R = 20
const T = 18
const B = 44
const xmax = 6
const ymax = 10
const ymin = -7
const sx = (v: number) => L + (v / xmax) * (W - L - R)
const sy = (f: number) => T + ((ymax - f) / (ymax - ymin)) * (H - T - B)

const toPath = (pts: [number, number][]) => pts.map(([v, f], i) => `${i ? 'L' : 'M'}${sx(v).toFixed(1)},${sy(f).toFixed(1)}`).join('')

export default function BfFlowVolume(props: FigureProps) {
  const [kind, setKind] = useState<LoopKind>('obstruktiv')
  const ref = flowVolumeLoop('normal')
  const loop = flowVolumeLoop(kind)
  const meta = KINDS.find((k) => k.id === kind)!
  return (
    <Figure title="Fluss-Volumen-Kurve" interactive {...props}>
      <div className="chips row">
        {KINDS.map((k) => (
          <button key={k.id} type="button" className={`chip ${k.id === kind ? 'on' : ''}`} onClick={() => setKind(k.id)}>
            {k.label}
          </button>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Fluss-Volumen-Kurve: ${meta.label}`}>
        <line x1={L} x2={W - R} y1={sy(0)} y2={sy(0)} className="fig-line" />
        <line x1={L} x2={L} y1={T} y2={H - B} className="fig-line" />
        {[-6, -3, 0, 3, 6, 9].map((f) => (
          <g key={f}>
            <line x1={L - 5} x2={L} y1={sy(f)} y2={sy(f)} className="fig-line" />
            <text x={L - 8} y={sy(f) + 4} textAnchor="end" className="tick">
              {f}
            </text>
          </g>
        ))}
        {[0, 1, 2, 3, 4, 5, 6].map((v) => (
          <g key={v}>
            <line x1={sx(v)} x2={sx(v)} y1={sy(0)} y2={sy(0) + 5} className="fig-line" />
            <text x={sx(v)} y={sy(0) + 17} textAnchor="middle" className="tick">
              {v}
            </text>
          </g>
        ))}
        <text x={14} y={(T + H - B) / 2} transform={`rotate(-90 14 ${(T + H - B) / 2})`} textAnchor="middle" className="axis-label">
          Fluss [l/s]
        </text>
        <text x={(L + W - R) / 2} y={H - 6} textAnchor="middle" className="axis-label">
          Volumen ab TLC [l]
        </text>
        <text x={sx(0.1)} y={T + 10} className="fig-note">
          Exspiration
        </text>
        <text x={sx(0.1)} y={H - B - 4} className="fig-note">
          Inspiration
        </text>
        <path d={toPath([...ref.exp, ...[...ref.insp].reverse()])} className="fig-dash" />
        <path d={toPath(loop.exp)} className="fig-art" />
        <path d={toPath(loop.insp)} className="fig-ven" />
        <text x={sx(loop.exp[0][0] + loop.fvc)} y={sy(0) - 8} textAnchor="end" className="fig-note">
          RV
        </text>
        <text x={sx(loop.exp[0][0])} y={sy(0) - 8} textAnchor="start" className="fig-note">
          {loop.exp[0][0] > 0 ? ' TLC' : ''}
        </text>
      </svg>
      <div className="readout">
        <div>
          <span>Spitzenfluss</span>
          <strong>{de(loop.pef, 1)} l/s</strong>
        </div>
        <div>
          <span>Forcierte Vitalkapazität</span>
          <strong>{de(loop.fvc, 1)} l</strong>
        </div>
      </div>
      <p className="muted small">{meta.note} Gestrichelt: Normalbefund. Schematische Kurven, Zahlen nur zur Orientierung.</p>
    </Figure>
  )
}
