import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { HVPG, PORTAL_STAGES, paracentesisAlbumin, portalStage, saag } from './models/leber'

/**
 * Portale Hypertension: der Druckgradient mit seinen Schwellen, der
 * Albumingradient im Aszites und der Albuminersatz nach Parazentese.
 */

const de = (v: number, d = 1) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })
const W = 720
const PAD = { l: 60, r: 40 }
const MAXP = 20

export default function PortalHypertension(props: FigureProps) {
  const [hvpg, setHvpg] = useState(14)
  const [serum, setSerum] = useState(3.0)
  const [ascites, setAscites] = useState(1.2)
  const [litres, setLitres] = useState(7)
  const stage = portalStage(hvpg)
  const g = saag(serum, ascites)
  const plotW = W - PAD.l - PAD.r
  const x = (v: number) => PAD.l + (Math.min(MAXP, v) / MAXP) * plotW
  const colour = hvpg >= HVPG.blutung ? 'var(--fig-art)' : hvpg >= HVPG.klinisch ? 'var(--fig-cond)' : 'var(--fig-ven)'

  return (
    <Figure title="Portale Hypertension, Aszites und Parazentese" interactive {...props}>
      <svg viewBox={`0 0 ${W} 230`} className="chart" role="img" aria-label={`Druckgradient ${de(hvpg)} mmHg: ${stage.label}`}>
        <text x={16} y={24} className="fig-label">
          Lebervenenverschlussdruckgradient
        </text>
        <rect x={PAD.l} y={40} width={plotW} height={26} rx={6} fill="var(--fig-ven)" opacity={0.12} />
        <rect x={PAD.l} y={40} width={x(hvpg) - PAD.l} height={26} rx={6} fill={colour} opacity={0.7} />
        {[HVPG.normal, HVPG.klinisch, HVPG.blutung].map((t) => (
          <g key={t}>
            <line x1={x(t)} x2={x(t)} y1={34} y2={78} stroke="var(--fig-line)" strokeWidth={1} strokeDasharray="3 3" />
            <text x={x(t)} y={94} textAnchor="middle" className="fig-note">
              {t}
            </text>
          </g>
        ))}
        <text x={PAD.l} y={116} className="fig-note">
          5 mmHg normal · ab 10 klinisch bedeutsam · ab 12 Blutungsschwelle (mmHg)
        </text>
        <text x={16} y={148} className="fig-value" style={{ fontSize: 16, fill: colour }}>
          {de(hvpg)} mmHg: {stage.label}
        </text>
        <text x={16} y={172} className="fig-note">
          {stage.features}
        </text>
        <text x={16} y={204} className="fig-note">
          SAAG {de(g.value, 2)} g/dl · {g.hint}
        </text>
      </svg>

      <div className="controls">
        <Slider label="Druckgradient HVPG" value={hvpg} min={2} max={20} step={1} unit="mmHg" onChange={setHvpg} />
        <Slider label="Albumin im Serum" value={serum} min={1.5} max={5} step={0.1} unit="g/dl" format={(v) => de(v)} onChange={setSerum} />
        <Slider label="Albumin im Aszites" value={ascites} min={0.2} max={4} step={0.1} unit="g/dl" format={(v) => de(v)} onChange={setAscites} />
        <Slider label="Entlastete Menge" value={litres} min={1} max={12} step={1} unit="l" format={(v) => de(v, 0)} onChange={setLitres} />
        <div className="readout">
          <div>
            <span className="fig-value">{paracentesisAlbumin(litres) === 0 ? 'kein Ersatz' : `${paracentesisAlbumin(litres)} g`}</span>
            <span>Albumin nach Parazentese (8 g je Liter über 5 l)</span>
          </div>
          <div>
            <span className="fig-value">{g.portal ? 'portal bedingt' : 'nicht portal bedingt'}</span>
            <span>Einordnung über den Albumingradienten</span>
          </div>
        </div>
        <ul className="muted small">
          {PORTAL_STAGES.map((s) => (
            <li key={s.id}>
              <strong>{s.label}</strong> ({s.hvpg}): {s.features}.
            </li>
          ))}
        </ul>
      </div>
    </Figure>
  )
}
