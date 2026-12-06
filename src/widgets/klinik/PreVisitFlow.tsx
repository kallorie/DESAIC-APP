import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Ablauf der präoperativen Evaluation: von Anamnese und Untersuchung über die
 * Risikoeinschätzung zur gezielten Diagnostik, Medikationsplanung, Aufklärung
 * und Verfahrenswahl.
 */

const W = 720
const H = 330

const STEPS = [
  { x: 20, y: 30, t: ['Anamnese und', 'Untersuchung'], s: ['Belastbarkeit, Vorerkrankungen,', 'Atemweg, Punktionsorte'] },
  { x: 260, y: 30, t: ['Patientenbezogenes', 'Risiko'], s: ['Alter, Komorbidität, Frailty,', 'RCRI, ARISCAT, STOP-BANG'] },
  { x: 500, y: 30, t: ['Eingriffsbezogenes', 'Risiko'], s: ['niedrig < 1 %, mittel 1–5 %,', 'hoch > 5 % (30-Tage-MACE)'] },
  { x: 500, y: 180, t: ['Gezielte', 'Diagnostik'], s: ['nur bei Konsequenz:', 'EKG, Biomarker, TTE, Labor'] },
  { x: 260, y: 180, t: ['Dauermedikation', 'und Nüchternheit'], s: ['fortführen, pausieren,', 'schriftlicher Plan'] },
  { x: 20, y: 180, t: ['Aufklärung und', 'Verfahrenswahl'], s: ['Einwilligung, Prämedikation,', 'Narkose- und Analgesieplan'] },
]

const BW = 200
const BH = 110

export default function PreVisitFlow(props: FigureProps) {
  return (
    <Figure title="Ablauf der präoperativen Evaluation" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Sechs Schritte der präoperativen Evaluation im Kreis angeordnet">
        <defs>
          <marker id="pre-flow-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="var(--fig-line)" />
          </marker>
        </defs>
        {STEPS.map((s, i) => (
          <g key={i}>
            <rect x={s.x} y={s.y} width={BW} height={BH} rx="10" fill={i === 1 || i === 2 ? 'var(--fig-fill)' : 'var(--surface)'} stroke={i === 3 ? 'var(--fig-art)' : 'var(--fig-line)'} strokeWidth={i === 3 ? 2 : 1.3} />
            <circle cx={s.x + 20} cy={s.y + 22} r="12" fill="var(--fig-ven)" />
            <text x={s.x + 20} y={s.y + 26} textAnchor="middle" className="fig-label" style={{ fill: 'var(--surface)' }}>
              {i + 1}
            </text>
            {s.t.map((l, k) => (
              <text key={k} x={s.x + 40} y={s.y + 22 + k * 16} className="fig-label">
                {l}
              </text>
            ))}
            {s.s.map((l, k) => (
              <text key={k} x={s.x + 12} y={s.y + 72 + k * 15} className="fig-note">
                {l}
              </text>
            ))}
          </g>
        ))}
        <g stroke="var(--fig-line)" strokeWidth="1.5" markerEnd="url(#pre-flow-arrow)">
          <line x1={220} y1={85} x2={256} y2={85} />
          <line x1={460} y1={85} x2={496} y2={85} />
          <line x1={600} y1={140} x2={600} y2={176} />
          <line x1={500} y1={235} x2={464} y2={235} />
          <line x1={260} y1={235} x2={224} y2={235} />
        </g>
        <text x={W / 2} y={H - 10} textAnchor="middle" className="fig-note">
          Leitfrage jedes Schritts: Ändert das Ergebnis das perioperative Vorgehen?
        </text>
      </svg>
    </Figure>
  )
}
