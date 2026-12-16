import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Querschnitt der rechten Halsseite in Höhe des Ringknorpels, wie er im
 * Ultraschall bei der Punktion der V. jugularis interna erscheint.
 */

export default function AnatNeckVessels(props: FigureProps) {
  return (
    <Figure title="Rechte Halsseite im Querschnitt: Lage der V. jugularis interna" {...props}>
      <svg viewBox="0 0 640 320" className="chart" role="img" aria-label="Querschnitt der rechten Halsseite mit Gefäßen">
        {/* Haut */}
        <path d="M30,40 C200,30 440,30 610,40" fill="none" stroke="var(--fig-line)" strokeWidth={1.4} />
        <text x={612} y={36} className="fig-note">
          Haut
        </text>
        {/* M. sternocleidomastoideus */}
        <ellipse cx={330} cy={78} rx={130} ry={26} fill="var(--fig-muscle)" stroke="var(--fig-line)" />
        <text x={330} y={82} textAnchor="middle" className="fig-label">
          M. sternocleidomastoideus
        </text>
        {/* V. jugularis interna */}
        <ellipse cx={360} cy={150} rx={46} ry={32} fill="color-mix(in srgb, var(--fig-ven) 35%, var(--surface))" stroke="var(--fig-ven)" strokeWidth={2} />
        <text x={360} y={146} textAnchor="middle" className="fig-label">
          V. jugularis
        </text>
        <text x={360} y={160} textAnchor="middle" className="fig-label">
          interna
        </text>
        <text x={420} y={118} className="fig-note">
          komprimierbar, atemvariabel, größer in Kopftieflage
        </text>
        {/* A. carotis communis */}
        <circle cx={278} cy={170} r={22} fill="color-mix(in srgb, var(--fig-art) 30%, var(--surface))" stroke="var(--fig-art)" strokeWidth={2.4} />
        <text x={278} y={174} textAnchor="middle" className="fig-label">
          ACC
        </text>
        <text x={150} y={152} className="fig-note" textAnchor="end">
          pulsatil, nicht komprimierbar,
        </text>
        <text x={150} y={166} className="fig-note" textAnchor="end">
          medial und tiefer
        </text>
        <line x1={152} y1={160} x2={254} y2={168} className="fig-dash" />
        {/* N. vagus */}
        <circle cx={318} cy={196} r={6} fill="var(--fig-cond)" stroke="var(--fig-line)" />
        <text x={330} y={214} className="fig-note">
          N. vagus
        </text>
        {/* Schilddrüse und Trachea */}
        <path d="M120,150 C150,140 210,150 230,190 C220,220 160,230 120,215 Z" fill="var(--fig-tissue)" stroke="var(--fig-line)" />
        <text x={150} y={205} className="fig-note">
          Schilddrüse
        </text>
        <circle cx={70} cy={210} r={36} fill="var(--fig-fill)" stroke="var(--fig-line)" />
        <text x={70} y={214} textAnchor="middle" className="fig-note">
          Trachea
        </text>
        {/* Wirbelkörper und Pleurakuppel */}
        <rect x={230} y={248} width={120} height={46} rx={14} fill="var(--fig-tissue)" stroke="var(--fig-line)" />
        <text x={290} y={276} textAnchor="middle" className="fig-note">
          Wirbelkörper
        </text>
        <path d="M430,300 C460,250 540,240 600,270" fill="none" stroke="var(--fig-line)" strokeDasharray="4 3" />
        <text x={600} y={262} textAnchor="end" className="fig-note">
          Pleurakuppel (weiter kaudal)
        </text>
        {/* Nadel */}
        <line x1={520} y1={20} x2={392} y2={142} stroke="var(--fig-line)" strokeWidth={2.5} />
        <text x={526} y={18} className="fig-note">
          Nadel in plane
        </text>
        {/* Schallkopf */}
        <rect x={250} y={8} width={200} height={14} rx={4} fill="var(--fig-fill)" stroke="var(--fig-line)" />
        <text x={350} y={19} textAnchor="middle" className="fig-note">
          Linearschallkopf
        </text>
      </svg>
    </Figure>
  )
}
