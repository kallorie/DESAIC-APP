import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Verteilung von Ventilation und Perfusion in Seitenlage: wach, in Narkose mit
 * Überdruckbeatmung und bei Ein-Lungen-Ventilation mit offenem Thorax.
 */

const W = 720
const H = 330

const PANELS = [
  { t: 'wach, spontan atmend', up: { v: 40, q: 40 }, down: { v: 60, q: 60 }, note: 'V und Q beide nach unten verteilt' },
  { t: 'Narkose, beide Lungen beatmet', up: { v: 55, q: 40 }, down: { v: 45, q: 60 }, note: 'V nach oben, Q bleibt unten: Mismatch' },
  { t: 'Ein-Lungen-Ventilation', up: { v: 0, q: 22 }, down: { v: 100, q: 78 }, note: 'Perfusion oben ist Shunt: durch HPV vermindert' },
]

function Bars({ x, y, v, q }: { x: number; y: number; v: number; q: number }) {
  const k = 0.6
  return (
    <g>
      <rect x={x} y={y} width={v * k} height="9" fill="var(--fig-ven)" opacity="0.75" />
      <text x={x + v * k + 4} y={y + 8} className="fig-note">V {v} %</text>
      <rect x={x} y={y + 13} width={q * k} height="9" fill="var(--fig-art)" opacity="0.75" />
      <text x={x + q * k + 4} y={y + 21} className="fig-note">Q {q} %</text>
    </g>
  )
}

export default function ThLateralVQ(props: FigureProps) {
  return (
    <Figure title="Ventilation und Perfusion in Seitenlage" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Drei Situationen der Seitenlage mit Anteilen von Ventilation und Perfusion der oberen und unteren Lunge">
        {PANELS.map((p, i) => {
          const x0 = 10 + i * 238
          return (
            <g key={p.t}>
              <text x={x0 + 110} y="20" textAnchor="middle" className="fig-label">{p.t}</text>
              {/* obere Lunge */}
              <ellipse cx={x0 + 60} cy="80" rx="48" ry="34" fill={p.up.v === 0 ? 'var(--fig-muscle)' : 'var(--fig-tissue)'} stroke="var(--fig-line)" strokeWidth="1.2" strokeDasharray={p.up.v === 0 ? '4 3' : undefined} />
              <text x={x0 + 60} y="84" textAnchor="middle" className="fig-note">{p.up.v === 0 ? 'kollabiert' : 'oben'}</text>
              {/* untere Lunge */}
              <ellipse cx={x0 + 60} cy="170" rx="54" ry="40" fill="var(--fig-tissue)" stroke="var(--fig-line)" strokeWidth="1.2" />
              <text x={x0 + 60} y="174" textAnchor="middle" className="fig-note">unten</text>
              <Bars x={x0 + 120} y={66} v={p.up.v} q={p.up.q} />
              <Bars x={x0 + 120} y={158} v={p.down.v} q={p.down.q} />
              {/* Unterlage */}
              <line x1={x0 + 4} x2={x0 + 116} y1="216" y2="216" stroke="var(--fig-line)" strokeWidth="2" />
              <text x={x0 + 110} y="244" textAnchor="middle" className="fig-note">{p.note.split(':')[0]}</text>
              {p.note.includes(':') && <text x={x0 + 110} y="259" textAnchor="middle" className="fig-note">{p.note.split(':')[1].trim()}</text>}
            </g>
          )
        })}
        <rect x="10" y="290" width="12" height="9" fill="var(--fig-ven)" opacity="0.75" />
        <text x="28" y="299" className="fig-note">Ventilation</text>
        <rect x="110" y="290" width="12" height="9" fill="var(--fig-art)" opacity="0.75" />
        <text x="128" y="299" className="fig-note">Perfusion (Anteil am HZV)</text>
        <text x="10" y="320" className="fig-note">Typische Näherungswerte; im offenen Thorax entfällt zusätzlich die Stütze der oberen Thoraxwand.</text>
      </svg>
    </Figure>
  )
}
