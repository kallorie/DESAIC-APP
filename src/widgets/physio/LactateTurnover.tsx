import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { LACTATE_SCENARIOS, lactateFor, type LactateScenario } from './models/acidbase'

/**
 * Herkunft und Schicksal des Laktats. Die Abbildung trennt die beiden
 * Fragen, die in der Praxis vermischt werden: Woher kommt das Laktat, und
 * woher kommen die Protonen? Die Umwandlung von Pyruvat zu Laktat
 * verbraucht ein Proton; die Azidose stammt aus der ATP-Hydrolyse.
 */

const W = 800
const H = 360
const BOX = { w: 132, h: 52 }

const de = (v: number, d = 1) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

const LABELS: Record<LactateScenario, string> = {
  ruhe: 'Ruhe',
  hypoperfusion: 'Minderperfusion',
  sepsis: 'Sepsis',
  beta2: 'β₂-Stimulation',
  leberversagen: 'Leberversagen',
}

function Box({ x, y, title, sub, accent }: { x: number; y: number; title: string; sub?: string; accent?: string }) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={BOX.w}
        height={BOX.h}
        rx="6"
        fill={accent ?? 'var(--fig-fill)'}
        fillOpacity={accent ? 0.22 : 1}
        stroke="var(--fig-line)"
        strokeWidth="1.2"
      />
      <text x={x + BOX.w / 2} y={y + (sub ? 22 : 30)} textAnchor="middle" className="fig-label">
        {title}
      </text>
      {sub && (
        <text x={x + BOX.w / 2} y={y + 39} textAnchor="middle" className="fig-note">
          {sub}
        </text>
      )}
    </g>
  )
}

export default function LactateTurnover(props: FigureProps) {
  const [scenario, setScenario] = useState<LactateScenario>('ruhe')
  const s = LACTATE_SCENARIOS[scenario]
  const level = lactateFor(scenario)

  const prodWidth = 1.2 + 1.6 * s.production
  const clearWidth = 1.2 + 1.6 * s.clearance

  return (
    <Figure title="Herkunft und Schicksal des Laktats" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Weg von Glukose über Pyruvat zu Laktat und dessen Abbau in Leber, Niere und Herz">
        <defs>
          <marker
            id="lt-arrow"
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="11"
            markerHeight="11"
            markerUnits="userSpaceOnUse"
            orient="auto-start-reverse"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--fig-line)" />
          </marker>
        </defs>

        <text x="24" y="26" className="fig-note">
          Zelle mit hoher glykolytischer Flussrate
        </text>
        <rect x="18" y="36" width="330" height="190" rx="8" fill="none" stroke="var(--fig-line)" strokeWidth="1" strokeDasharray="5 4" />

        <Box x={28} y={58} title="Glukose" sub="Glykogenolyse, Glykolyse" />
        <Box x={28} y={160} title="Pyruvat" sub="Knotenpunkt" />
        <Box x={206} y={58} title="Acetyl-CoA" sub="Mitochondrium, aerob" accent="var(--fig-ven)" />
        <Box x={206} y={160} title="Laktat" sub="LDH, verbraucht ein H⁺" accent="var(--fig-art)" />

        {/* Glukose → Pyruvat */}
        <line x1={94} x2={94} y1={110} y2={156} stroke="var(--fig-line)" strokeWidth={prodWidth} markerEnd="url(#lt-arrow)" />
        <text x={102} y={136} className="fig-note">
          2 ATP
        </text>

        {/* Pyruvat → Acetyl-CoA über PDH */}
        <line x1={160} x2={202} y1={178} y2={110} stroke="var(--fig-line)" strokeWidth="1.6" markerEnd="url(#lt-arrow)" />
        <text x={150} y={132} className="fig-note">
          PDH
        </text>
        {(scenario === 'sepsis' || scenario === 'hypoperfusion') && (
          <g>
            <line x1={168} x2={192} y1={156} y2={132} stroke="var(--bad)" strokeWidth="2.4" />
            <line x1={168} x2={192} y1={132} y2={156} stroke="var(--bad)" strokeWidth="2.4" />
          </g>
        )}

        {/* Pyruvat → Laktat */}
        <line x1={160} x2={202} y1={186} y2={186} stroke="var(--fig-line)" strokeWidth={prodWidth} markerEnd="url(#lt-arrow)" />

        {/* Laktat → Blut */}
        <line x1={338} x2={408} y1={186} y2={186} stroke="var(--fig-line)" strokeWidth={prodWidth} markerEnd="url(#lt-arrow)" />
        <text x={348} y={176} className="fig-note">
          MCT
        </text>

        <Box x={412} y={160} title="Laktat im Blut" sub={`${de(level)} mmol/l`} accent="var(--fig-art)" />

        {/* Clearance */}
        <line x1={548} x2={616} y1={176} y2={96} stroke="var(--fig-line)" strokeWidth={clearWidth} markerEnd="url(#lt-arrow)" />
        <line x1={548} x2={616} y1={186} y2={186} stroke="var(--fig-line)" strokeWidth={clearWidth} markerEnd="url(#lt-arrow)" />
        <line x1={548} x2={616} y1={196} y2={276} stroke="var(--fig-line)" strokeWidth={clearWidth} markerEnd="url(#lt-arrow)" />
        <Box x={620} y={70} title="Leber" sub="60 %, Cori-Zyklus" accent="var(--fig-ven)" />
        <Box x={620} y={160} title="Niere" sub="30 %" accent="var(--fig-ven)" />
        <Box x={620} y={250} title="Herz, Muskel" sub="10 %, als Substrat" accent="var(--fig-ven)" />

        {/* Protonenquelle */}
        <rect x="18" y="244" width="356" height="76" rx="8" fill="var(--bad)" fillOpacity="0.1" stroke="var(--fig-line)" strokeWidth="1" />
        <text x="32" y="266" className="fig-label">
          Woher kommt das Proton?
        </text>
        <text x="32" y="285" className="fig-note">
          ATP + H₂O → ADP + Pᵢ + H⁺
        </text>
        <text x="32" y="302" className="fig-note">
          Nicht aus der Laktatbildung: Pyruvat → Laktat verbraucht ein H⁺.
        </text>

        <text x={24} y={346} className="fig-note">
          Näherung: Spiegel aus Produktion geteilt durch Clearance, ausgehend von 1,0 mmol/l in Ruhe
        </text>
      </svg>

      <div className="controls">
        <div className="segmented">
          {(Object.keys(LABELS) as LactateScenario[]).map((key) => (
            <button key={key} className={scenario === key ? 'is-active' : ''} onClick={() => setScenario(key)}>
              {LABELS[key]}
            </button>
          ))}
        </div>
        <p className="muted small">{s.grund}</p>
      </div>

      <div className="readout">
        <div>
          <span className="muted small">Laktat</span>
          <strong className={level > 2 ? 'right' : ''}>{de(level)} mmol/l</strong>
          <span className="muted small">Norm unter 2</span>
        </div>
        <div>
          <span className="muted small">Produktion</span>
          <strong>{de(s.production)}-fach</strong>
          <span className="muted small">bezogen auf Ruhe</span>
        </div>
        <div>
          <span className="muted small">Clearance</span>
          <strong>{de(s.clearance * 100, 0)} %</strong>
          <span className="muted small">bezogen auf Ruhe</span>
        </div>
        <div>
          <span className="muted small">Einordnung</span>
          <strong>{s.typ}</strong>
          <span className="muted small">nach Cohen und Woods</span>
        </div>
      </div>
    </Figure>
  )
}
