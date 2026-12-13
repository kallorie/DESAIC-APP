import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { NEXT_STEP, ppo, RESECTIONS, resectionRisk, TOTAL_SEGMENTS } from './models/thorax'

/**
 * Erwartete postoperative Lungenfunktion nach Segmentzählung und daraus
 * folgende Risikoeinstufung vor Lungenresektion (Grenzen 60 % und 30 % des
 * Solls). Vor Pneumonektomie wird die Verteilung besser szintigraphisch bestimmt.
 */

const X0 = 170
const W = 420
const sx = (v: number) => X0 + (W * Math.min(v, 120)) / 120

export default function ThResectionRisk(props: FigureProps) {
  const [rid, setRid] = useState('rll')
  const [fev1, setFev1] = useState(70)
  const [dlco, setDlco] = useState(65)
  const r = RESECTIONS.find((x) => x.id === rid)!
  const pf = ppo(fev1, r.segments)
  const pd = ppo(dlco, r.segments)
  const risk = resectionRisk(pf, pd)
  const color = risk === 'hoch' ? 'var(--bad)' : risk === 'mittel' ? 'var(--fig-cond)' : 'var(--brand)'
  const rows = [
    { label: 'FEV1', pre: fev1, post: pf, y: 40 },
    { label: 'DLCO', pre: dlco, post: pd, y: 110 },
  ]
  return (
    <Figure title="Postoperative Lungenfunktion vor Resektion" interactive {...props}>
      <div className="chips row">
        {RESECTIONS.map((x) => (
          <button key={x.id} type="button" className={`chip ${x.id === rid ? 'on' : ''}`} onClick={() => setRid(x.id)}>
            {x.label}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 720 250" className="chart" role="img" aria-label={`ppoFEV1 ${pf} %, ppoDLCO ${pd} %: Risiko ${risk}`}>
        <rect x={sx(0)} y={24} width={sx(30) - sx(0)} height={150} fill="var(--bad)" opacity={0.08} />
        <rect x={sx(30)} y={24} width={sx(60) - sx(30)} height={150} fill="var(--fig-cond)" opacity={0.1} />
        {[0, 30, 60, 90, 120].map((t) => (
          <g key={t}>
            <line
              x1={sx(t)}
              x2={sx(t)}
              y1={24}
              y2={176}
              stroke="var(--fig-grid)"
              strokeDasharray={t === 30 || t === 60 ? '5 4' : undefined}
            />
            <text x={sx(t)} y={192} textAnchor="middle" className="fig-note">
              {t} %
            </text>
          </g>
        ))}
        {rows.map((row) => (
          <g key={row.label}>
            <text x={X0 - 14} y={row.y + 14} textAnchor="end" className="fig-label">
              {row.label} präop.
            </text>
            <rect x={sx(0)} y={row.y} width={sx(row.pre) - sx(0)} height={20} rx={3} fill="var(--fig-line)" opacity={0.45} />
            <text x={X0 - 14} y={row.y + 42} textAnchor="end" className="fig-label">
              ppo{row.label}
            </text>
            <rect x={sx(0)} y={row.y + 28} width={Math.max(0, sx(row.post) - sx(0))} height={20} rx={3} fill={color} />
            <text x={sx(row.post) + 8} y={row.y + 43} className="fig-label">
              {row.post} %
            </text>
          </g>
        ))}
        <text x={X0} y={222} className="fig-note">
          {r.segments} von {TOTAL_SEGMENTS} Segmenten entfernt · in % des Solls
        </text>
        <text x={620} y={60} className="fig-note">
          Risiko
        </text>
        <text x={620} y={86} className="fig-value" style={{ fontSize: 20, fill: color }}>
          {risk}
        </text>
      </svg>
      <div className="controls">
        <Slider label="FEV1 präoperativ" min={20} max={110} step={1} value={fev1} onChange={setFev1} format={(v) => `${v} % Soll`} />
        <Slider label="DLCO präoperativ" min={20} max={110} step={1} value={dlco} onChange={setDlco} format={(v) => `${v} % Soll`} />
        <p className="muted small">
          <strong>Nächster Schritt:</strong> {NEXT_STEP[risk]}. Die Werte nach Bronchodilatation gelten; nicht belüftete, tumorverschlossene
          Segmente zählen nicht. Vor Pneumonektomie wird der Anteil der Lunge mit einer Perfusionsszintigraphie bestimmt.
        </p>
      </div>
    </Figure>
  )
}
