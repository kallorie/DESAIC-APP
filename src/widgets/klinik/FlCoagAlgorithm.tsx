import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Stufenschema der viskoelastisch gesteuerten Gerinnungstherapie bei
 * relevanter Blutung. Vereinfachte, gerätunabhängige Darstellung.
 */

const W = 680
const H = 532
const QX = 30
const QW = 330
const TX = 420
const TW = 230
const BH = 46
const STEP = 70

const STEPS: { q: string; q2?: string; t: string; t2?: string }[] = [
  { q: 'Lyse > 15 % oder Trauma < 3 h?', t: 'Tranexamsäure', t2: '1 g (15–20 mg/kg)' },
  { q: 'FIBTEM A10 < 12 mm', q2: '(ClotPro FIB A10 < 10 mm)', t: 'Fibrinogenkonzentrat', t2: '25–50 mg/kg' },
  { q: 'EXTEM A10 < 40 mm', q2: 'bei normalem FIBTEM', t: 'Thrombozytenkonzentrat', t2: '1 Apherese-TK' },
  { q: 'EXTEM CT > 80 s', q2: 'bei normalem FIBTEM', t: 'PPSB 25 IE/kg', t2: 'oder Plasma 20–30 ml/kg' },
  { q: 'INTEM CT verlängert,', q2: 'HEPTEM CT normal', t: 'Protamin', t2: 'nach Heparinrest' },
]

export default function FlCoagAlgorithm(props: FigureProps) {
  const top = 112
  return (
    <Figure title="Stufenschema der VET-gesteuerten Gerinnungstherapie" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Algorithmus: Basisbedingungen, Fibrinolyse, Fibrinogen, Thrombozyten, Faktoren, Heparin">
        <defs>
          <marker id="fl-alg-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="var(--fig-line)" />
          </marker>
        </defs>

        {/* Basisbedingungen */}
        <rect x={QX} y={16} width={W - 2 * QX} height={64} rx={6} fill="var(--fig-fill)" stroke="var(--fig-cond)" strokeWidth="2" />
        <text x={W / 2} y={38} textAnchor="middle" className="fig-label">
          Basisbedingungen herstellen und laufend sichern
        </text>
        <text x={W / 2} y={58} textAnchor="middle" className="fig-note">
          Körpertemperatur &gt; 35 °C · pH &gt; 7,2 · ionisiertes Ca²⁺ &gt; 1,15 mmol/l · Hb 7–9 g/dl · chirurgische Blutstillung
        </text>
        <line x1={QX + QW / 2} x2={QX + QW / 2} y1={80} y2={top - 2} className="fig-line" markerEnd="url(#fl-alg-arrow)" />

        {STEPS.map((s, i) => {
          const y = top + i * STEP
          return (
            <g key={s.q}>
              <rect x={QX} y={y} width={QW} height={BH} rx={6} fill="var(--surface)" stroke="var(--fig-line)" strokeWidth="1.3" />
              <text x={QX + QW / 2} y={s.q2 ? y + 20 : y + 28} textAnchor="middle" className="fig-label">
                {s.q}
              </text>
              {s.q2 && (
                <text x={QX + QW / 2} y={y + 36} textAnchor="middle" className="fig-note">
                  {s.q2}
                </text>
              )}
              <line x1={QX + QW} x2={TX - 2} y1={y + BH / 2} y2={y + BH / 2} className="fig-line" markerEnd="url(#fl-alg-arrow)" />
              <text x={(QX + QW + TX) / 2} y={y + BH / 2 - 6} textAnchor="middle" className="fig-note">
                ja
              </text>
              <rect x={TX} y={y} width={TW} height={BH} rx={6} fill="var(--fig-art)" fillOpacity={0.12} stroke="var(--fig-art)" strokeWidth="1.3" />
              <text x={TX + TW / 2} y={y + 20} textAnchor="middle" className="fig-label">
                {s.t}
              </text>
              <text x={TX + TW / 2} y={y + 36} textAnchor="middle" className="fig-note">
                {s.t2}
              </text>
              {i < STEPS.length - 1 && (
                <g>
                  <line x1={QX + QW / 2} x2={QX + QW / 2} y1={y + BH} y2={y + STEP - 2} className="fig-line" markerEnd="url(#fl-alg-arrow)" />
                  <text x={QX + QW / 2 + 8} y={y + BH + 16} className="fig-note">
                    nein
                  </text>
                </g>
              )}
            </g>
          )
        })}

        {/* Reevaluation */}
        {(() => {
          const y = top + STEPS.length * STEP + 4
          return (
            <g>
              <line x1={QX + QW / 2} x2={QX + QW / 2} y1={y - STEP + BH + 4} y2={y - 2} className="fig-line" markerEnd="url(#fl-alg-arrow)" />
              <rect x={QX} y={y} width={W - 2 * QX} height={52} rx={6} fill="var(--fig-fill)" stroke="var(--fig-line)" strokeWidth="1.3" />
              <text x={W / 2} y={y + 22} textAnchor="middle" className="fig-label">
                Nach jeder Maßnahme erneut messen
              </text>
              <text x={W / 2} y={y + 40} textAnchor="middle" className="fig-note">
                persistierende Blutung: Faktor XIII, Desmopressin bei Thrombozytenhemmung, rFVIIa nur als Ultima Ratio
              </text>
            </g>
          )
        })()}
      </svg>
    </Figure>
  )
}
