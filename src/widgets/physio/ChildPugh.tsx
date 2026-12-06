import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { de } from './lib/scale'
import { childPughClass, childPughScore, type ChildPughInput } from './models/leber'

/**
 * Der Child-Pugh-Score schätzt die Leberfunktion aus fünf Größen, drei
 * laborchemischen und zwei klinischen. Jede trägt einen bis drei Punkte bei;
 * die Summe ordnet in die Klassen A bis C ein. Die Schieber zeigen, wie die
 * Punktzahl entsteht.
 */

const W = 700
const H = 300
const ASCITES: ChildPughInput['ascites'][] = ['keine', 'mild', 'ausgeprägt']
const ENCEPH: { v: ChildPughInput['enzephalopathie']; label: string }[] = [
  { v: 0, label: 'keine' },
  { v: 1, label: 'Grad 1–2' },
  { v: 3, label: 'Grad 3–4' },
]

export default function ChildPugh(props: FigureProps) {
  const [bilirubin, setBilirubin] = useState(1.5)
  const [albumin, setAlbumin] = useState(3.6)
  const [inr, setInr] = useState(1.3)
  const [ascites, setAscites] = useState<ChildPughInput['ascites']>('keine')
  const [enzephalopathie, setEnceph] = useState<ChildPughInput['enzephalopathie']>(0)

  const input = { bilirubin, albumin, inr, ascites, enzephalopathie }
  const score = childPughScore(input)
  const { klasse, survival } = childPughClass(score)
  const color = klasse === 'A' ? 'var(--fig-ven)' : klasse === 'B' ? 'var(--warn)' : 'var(--bad)'

  const ROWS = [
    { label: 'Bilirubin', value: `${de(bilirubin, 1)} mg/dl` },
    { label: 'Albumin', value: `${de(albumin, 1)} g/dl` },
    { label: 'INR', value: de(inr, 1) },
    { label: 'Aszites', value: ascites },
    { label: 'Enzephalopathie', value: ENCEPH.find((e) => e.v === enzephalopathie)!.label },
  ]

  return (
    <Figure title="Child-Pugh-Score" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Child-Pugh-Score ${de(score, 0)}, Klasse ${klasse}`}>
        <text x={16} y={26} className="fig-label">
          Fünf Größen, je ein bis drei Punkte
        </text>

        {ROWS.map((r, i) => (
          <g key={r.label} transform={`translate(16 ${60 + i * 36})`}>
            <text x={0} y={16} className="fig-value">
              {r.label}
            </text>
            <text x={300} y={16} textAnchor="end" className="fig-note">
              {r.value}
            </text>
            <line x1={0} y1={26} x2={300} y2={26} stroke="var(--fig-line)" strokeWidth={0.4} />
          </g>
        ))}

        {/* Ergebnis */}
        <g transform="translate(420 70)">
          <circle cx={90} cy={70} r={62} fill={color} opacity={0.14} stroke={color} strokeWidth={2} />
          <text x={90} y={58} textAnchor="middle" className="fig-value" style={{ fontSize: 15 }}>
            Klasse
          </text>
          <text x={90} y={94} textAnchor="middle" style={{ fill: color, fontSize: 40, fontWeight: 700 }}>
            {klasse}
          </text>
          <text x={90} y={168} textAnchor="middle" className="fig-value">
            {de(score, 0)} Punkte
          </text>
          <text x={90} y={190} textAnchor="middle" className="fig-note">
            1-Jahr-Überleben etwa {de(survival, 0)} %
          </text>
        </g>
      </svg>

      <div className="controls">
        <Slider label="Bilirubin" value={bilirubin} min={0.5} max={6} step={0.1} unit="mg/dl" format={(v) => de(v, 1)} onChange={setBilirubin} />
        <Slider label="Albumin" value={albumin} min={2} max={5} step={0.1} unit="g/dl" format={(v) => de(v, 1)} onChange={setAlbumin} />
        <Slider label="INR" value={inr} min={1} max={3} step={0.1} format={(v) => de(v, 1)} onChange={setInr} />
        <div className="segmented">
          {ASCITES.map((a) => (
            <button key={a} type="button" className={ascites === a ? 'is-active' : ''} onClick={() => setAscites(a)}>
              Aszites: {a}
            </button>
          ))}
        </div>
        <div className="segmented">
          {ENCEPH.map((e) => (
            <button key={e.label} type="button" className={enzephalopathie === e.v ? 'is-active' : ''} onClick={() => setEnceph(e.v)}>
              Enzephalopathie: {e.label}
            </button>
          ))}
        </div>
        <p className="fig-note">
          Klasse A bedeutet eine kompensierte Zirrhose, Klasse C eine dekompensierte. Der Score geht in die
          perioperative Risikoabschätzung ein; elektive Eingriffe werden bei Klasse C möglichst vermieden.
        </p>
      </div>
    </Figure>
  )
}
