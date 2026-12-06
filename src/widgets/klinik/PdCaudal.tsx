import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Kaudalanästhesie: schematischer Sagittalschnitt des Kreuzbeins mit
 * Hiatus sacralis, Lig. sacrococcygeum und Ende des Duralsacks, daneben die
 * Volumenregel nach Armitage für Ropivacain 0,2 %.
 */

const W = 800
const H = 360

export default function PdCaudal(props: FigureProps) {
  // Kreuzbein als gebogenes Band von oben (S1) nach unten (Steißbein)
  const segs = [0, 1, 2, 3, 4]
  return (
    <Figure title="Anatomie und Dosierung der Kaudalanästhesie" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Sagittalschnitt des Kreuzbeins mit Hiatus sacralis und Volumenregel nach Armitage">
        <defs>
          <marker id="pd-cd-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="var(--fig-art)" />
          </marker>
        </defs>
        {/* Sakralwirbel */}
        {segs.map((i) => {
          const x = 110 + i * 26
          const y = 50 + i * 52
          return (
            <g key={i}>
              <rect x={x} y={y} width={70} height={44} rx={6} fill="var(--fig-tissue)" stroke="var(--fig-line)" strokeWidth="1.2" transform={`rotate(${12 + i * 6} ${x + 35} ${y + 22})`} />
              <text x={x - 30} y={y + 26} className="fig-note">
                S{i + 1}
              </text>
            </g>
          )
        })}
        {/* Steißbein */}
        <rect x={252} y={318} width={46} height={22} rx={6} fill="var(--fig-tissue)" stroke="var(--fig-line)" transform="rotate(40 275 329)" />
        <text x={300} y={352} className="fig-note">
          Steißbein
        </text>
        {/* Sakralkanal (Periduralraum) */}
        <path d="M196 40 C214 120 240 200 262 270" fill="none" stroke="var(--fig-ven)" strokeWidth="10" opacity="0.35" />
        {/* Duralsack */}
        <path d="M200 40 C210 90 220 130 228 160" fill="none" stroke="var(--fig-ven)" strokeWidth="6" />
        <line x1={232} y1={160} x2={360} y2={130} stroke="var(--fig-line)" strokeWidth="1" />
        <text x={364} y={126} className="fig-label">
          Ende des Duralsacks
        </text>
        <text x={364} y={142} className="fig-note">
          Neugeborenes S3–S4, Erwachsener S1–S2
        </text>
        {/* Hiatus sacralis */}
        <ellipse cx={262} cy={276} rx={9} ry={14} fill="var(--fig-fill)" stroke="var(--fig-cond)" strokeWidth="2" />
        <line x1={272} y1={276} x2={360} y2={232} stroke="var(--fig-line)" strokeWidth="1" />
        <text x={364} y={228} className="fig-label">
          Hiatus sacralis
        </text>
        <text x={364} y={244} className="fig-note">
          zwischen den Cornua sacralia, gedeckt vom Lig. sacrococcygeum
        </text>
        {/* Nadel */}
        <line x1={340} y1={330} x2={268} y2={282} stroke="var(--fig-art)" strokeWidth="2.6" markerEnd="url(#pd-cd-arrow)" />
        <text x={364} y={300} className="fig-label">
          Punktion
        </text>
        <text x={364} y={316} className="fig-note">
          zunächst steil, nach dem Widerstandsverlust flacher, nicht vorschieben
        </text>
        {/* Armitage */}
        <g transform="translate(512 20)">
          <rect x={0} y={0} width={272} height={92} rx={8} fill="var(--fig-fill)" stroke="var(--fig-line)" />
          <text x={12} y={20} className="fig-label">
            Volumen nach Armitage
          </text>
          <text x={12} y={40} className="fig-note">
            0,5 ml/kg: sakral (Zirkumzision, Hypospadie)
          </text>
          <text x={12} y={56} className="fig-note">
            1,0 ml/kg: lumbal (Leiste, Orchidopexie)
          </text>
          <text x={12} y={72} className="fig-note">
            1,25 ml/kg: unterer Thorax (Nabel)
          </text>
        </g>
      </svg>
    </Figure>
  )
}
