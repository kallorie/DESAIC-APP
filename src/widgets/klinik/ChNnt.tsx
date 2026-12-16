import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { NEUROPATHIC_DRUGS, nnt } from './models/chronschmerz'

/**
 * Wirksamkeit der Medikamente gegen neuropathischen Schmerz als Number needed
 * to treat (NNT) für eine Schmerzreduktion um mindestens 50 %, dazu die
 * Number needed to harm (NNH). Oben ein Rechner, der die NNT aus Ansprechraten
 * herleitet.
 */

const MAX = 14
const X0 = 170
const BW = 360

function fmt(v: number) {
  return Number.isFinite(v) ? v.toLocaleString('de-DE', { maximumFractionDigits: 1 }) : 'n. b.'
}

export default function ChNnt(props: FigureProps) {
  const [verum, setVerum] = useState(45)
  const [placebo, setPlacebo] = useState(25)
  const calc = nnt(verum / 100, placebo / 100)
  const rows = NEUROPATHIC_DRUGS
  const sx = (v: number) => X0 + (Math.min(v, MAX) / MAX) * BW
  return (
    <Figure title="Neuropathischer Schmerz: NNT und NNH" interactive {...props}>
      <svg viewBox={`0 0 720 ${70 + rows.length * 26}`} className="chart" role="img" aria-label="Number needed to treat der Medikamente gegen neuropathischen Schmerz">
        <text x={X0} y={18} className="fig-label">
          NNT für 50 % Schmerzreduktion (kleiner ist besser)
        </text>
        {[0, 2, 4, 6, 8, 10, 12, 14].map((v) => (
          <g key={v}>
            <line x1={sx(v)} x2={sx(v)} y1={28} y2={40 + rows.length * 26} stroke="var(--fig-grid)" />
            <text x={sx(v)} y={54 + rows.length * 26} textAnchor="middle" className="fig-note">
              {v}
            </text>
          </g>
        ))}
        {rows.map((d, i) => {
          const y = 34 + i * 26
          const tone = d.line === 1 ? 'var(--fig-art)' : d.line === 2 ? 'var(--fig-ven)' : 'var(--fig-cond)'
          return (
            <g key={d.id}>
              <text x={X0 - 8} y={y + 14} textAnchor="end" className="fig-label" style={{ fontSize: 12 }}>
                {d.label}
              </text>
              {Number.isFinite(d.nnt) ? (
                <rect x={X0} y={y + 3} width={sx(d.nnt) - X0} height={16} rx={3} fill={tone} opacity={0.8} />
              ) : (
                <text x={X0 + 4} y={y + 15} className="fig-note">
                  nicht berechenbar, Evidenz schwach
                </text>
              )}
              <text x={560} y={y + 15} className="fig-note">
                NNT {fmt(d.nnt)} · NNH {fmt(d.nnh)}
              </text>
            </g>
          )
        })}
        <g transform={`translate(${X0} ${64 + rows.length * 26})`}>
          <rect x={0} y={-10} width={10} height={10} fill="var(--fig-art)" />
          <text x={14} y={0} className="fig-note">erste Wahl</text>
          <rect x={90} y={-10} width={10} height={10} fill="var(--fig-ven)" />
          <text x={104} y={0} className="fig-note">zweite Wahl</text>
          <rect x={190} y={-10} width={10} height={10} fill="var(--fig-cond)" />
          <text x={204} y={0} className="fig-note">dritte Wahl</text>
        </g>
      </svg>
      <div className="controls">
        <Slider label="Ansprechrate unter Verum" min={0} max={100} step={1} value={verum} onChange={setVerum} format={(v) => `${v} %`} />
        <Slider label="Ansprechrate unter Placebo" min={0} max={100} step={1} value={placebo} onChange={setPlacebo} format={(v) => `${v} %`} />
        <p className="readout">
          NNT = 1 / ({verum} % − {placebo} %) = <strong>{Number.isFinite(calc) ? Math.ceil(calc).toLocaleString('de-DE') : 'kein Vorteil'}</strong>
        </p>
        <p className="muted small">
          Gepoolte Werte nach der Metaanalyse von Finnerup und Mitarbeitern (2015), gerundet. Selbst die wirksamsten Substanzen helfen nur
          einem von drei bis acht Behandelten deutlich; die Wahl richtet sich deshalb auch nach Nebenwirkungen, Begleiterkrankungen und
          Wechselwirkungen. Die Dosis wird langsam gesteigert und erst nach ausreichender Zeit auf Zieldosis beurteilt.
        </p>
      </div>
    </Figure>
  )
}
