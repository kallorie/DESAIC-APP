import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { de } from '../physio/lib/scale'
import { EYE_GASES, bubbleExpansion } from './models/hnoauge'

/**
 * Intraokulare Gastamponade und Lachgas: Ausdehnung der Blase und
 * Mindestabstand bis zu einer erneuten Lachgasanwendung.
 */

export default function HaGasBubble(props: FigureProps) {
  const [gasId, setGasId] = useState('sf6')
  const [n2o, setN2o] = useState(50)
  const gas = EYE_GASES.find((g) => g.id === gasId) ?? EYE_GASES[0]
  const exp = bubbleExpansion(n2o / 100)
  const r0 = 34
  const r1 = r0 * Math.cbrt(1 + exp)
  const danger = exp > 0.3
  return (
    <Figure title="Gastamponade und Lachgas" interactive {...props}>
      <div className="chips row">
        {EYE_GASES.map((g) => (
          <button key={g.id} type="button" className={`chip ${g.id === gasId ? 'on' : ''}`} onClick={() => setGasId(g.id)}>
            {g.label}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 720 220" className="chart" role="img" aria-label={`Volumenzunahme ${Math.round(exp * 100)} %`}>
        <circle cx={140} cy={110} r={90} fill="var(--surface)" stroke="var(--fig-line)" strokeWidth={2} />
        <ellipse cx={54} cy={110} rx={10} ry={30} fill="var(--fig-ven)" opacity={0.4} />
        <circle
          cx={140}
          cy={62}
          r={Math.min(r1, 84)}
          fill="var(--fig-ven)"
          opacity={0.18}
          stroke="var(--fig-ven)"
          strokeDasharray={exp > 0 ? '5 4' : undefined}
        />
        <circle cx={140} cy={62} r={r0} fill="var(--fig-ven)" opacity={0.35} />
        <text x={140} y={66} textAnchor="middle" className="fig-label" style={{ fontSize: 11 }}>
          {gas.label}
        </text>
        <text x={140} y={216} textAnchor="middle" className="fig-note" style={{ fontSize: 10.5 }}>
          Bulbus mit Gasblase (schematisch)
        </text>
        <g transform="translate(290,40)">
          <text x={0} y={0} className="fig-note">
            Volumenzunahme bei {n2o} % Lachgas
          </text>
          <text x={0} y={26} className="fig-value" style={{ fontSize: 18, fill: danger ? 'var(--bad)' : 'var(--brand)' }}>
            + {de(exp * 100, 0)} %
          </text>
          <text x={0} y={60} className="fig-note">
            Kein Lachgas für mindestens
          </text>
          <text x={0} y={86} className="fig-value" style={{ fontSize: 18 }}>
            {gas.days < 14 ? `${gas.days} Tage` : `${gas.days / 7} Wochen`}
          </text>
          <text x={0} y={120} className="fig-label" style={{ fill: danger ? 'var(--bad)' : 'var(--text)' }}>
            {danger ? 'Druckanstieg im starren Bulbus: Zentralarterienverschluss droht' : 'Ohne Lachgas bleibt die Blase stabil'}
          </text>
        </g>
      </svg>
      <div className="controls">
        <Slider label="Lachgasanteil" min={0} max={70} step={5} value={n2o} onChange={setN2o} format={(v) => `${v} %`} />
        <p className="muted small">
          Lachgas ist rund 30-mal besser löslich als Stickstoff und strömt schneller in die Blase ein, als Stickstoff sie verlässt.
          Patienten erhalten nach der Operation ein Armband mit Gasart und Datum. Die Zahlen sind Richtwerte; die Herstellerangaben gehen
          vor.
        </p>
      </div>
    </Figure>
  )
}
