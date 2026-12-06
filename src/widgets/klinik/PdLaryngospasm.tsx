import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Stufenschema zur Behandlung des Laryngospasmus beim Kind. Die Stufen
 * folgen der üblichen Eskalation: Reiz beenden, CPAP mit 100 % O₂,
 * Narkose vertiefen, Relaxierung, bei Bradykardie Atropin bzw. Adrenalin.
 */

const STEPS = [
  { t: 'Erkennen', d: 'inspiratorischer Stridor oder stille Obstruktion, paradoxe Atmung, kein CO₂ trotz Atemexkursion' },
  { t: 'Reiz beenden, Hilfe rufen', d: 'Chirurgie stoppen, Sekret absaugen, Kopf überstrecken, Esmarch-Handgriff' },
  { t: 'CPAP mit 100 % O₂', d: 'dicht sitzende Maske, Ventil schließen; Druck auf den Larson-Punkt hinter dem Kieferwinkel' },
  { t: 'Narkose vertiefen', d: 'Propofol 1–2 mg/kg i.v.; löst den Großteil der Spasmen' },
  { t: 'Relaxieren', d: 'Succinylcholin 1–2 mg/kg i.v. (i.m. 4 mg/kg, wenn kein Zugang); alternativ Rocuronium' },
  { t: 'Bradykardie, SpO₂ < 60 %', d: 'Atropin 20 µg/kg; Intubation, bei Kreislaufstillstand Reanimation mit Adrenalin 10 µg/kg' },
]

const W = 680
const BOX_H = 46
const GAP = 14
const H = 20 + STEPS.length * (BOX_H + GAP)

export default function PdLaryngospasm(props: FigureProps) {
  return (
    <Figure title="Stufentherapie des Laryngospasmus beim Kind" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Stufenschema zur Behandlung des Laryngospasmus">
        <defs>
          <marker id="pd-ls-arrow" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="var(--fig-line)" />
          </marker>
        </defs>
        {STEPS.map((s, i) => {
          const y = 10 + i * (BOX_H + GAP)
          const severe = i >= 4
          return (
            <g key={s.t}>
              <rect x={10} y={y} width={W - 20} height={BOX_H} rx={8} fill={severe ? 'var(--fig-muscle)' : 'var(--fig-fill)'} stroke={i === 0 ? 'var(--fig-cond)' : 'var(--fig-line)'} strokeWidth={i === 0 ? 2 : 1.2} />
              <circle cx={34} cy={y + BOX_H / 2} r={13} fill={severe ? 'var(--fig-art)' : 'var(--fig-ven)'} />
              <text x={34} y={y + BOX_H / 2 + 4} textAnchor="middle" className="fig-label" style={{ fill: 'var(--surface)' }}>
                {i + 1}
              </text>
              <text x={58} y={y + 19} className="fig-label">
                {s.t}
              </text>
              <text x={58} y={y + 36} className="fig-note">
                {s.d}
              </text>
              {i < STEPS.length - 1 && <line x1={34} x2={34} y1={y + BOX_H} y2={y + BOX_H + GAP - 1} stroke="var(--fig-line)" strokeWidth="1.4" markerEnd="url(#pd-ls-arrow)" />}
            </g>
          )
        })}
      </svg>
    </Figure>
  )
}
