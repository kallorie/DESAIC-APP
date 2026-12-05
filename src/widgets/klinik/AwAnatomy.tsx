import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Sagittalschnitt durch den oberen Atemweg, schematisch: Nasen- und Mundhöhle,
 * Pharynx, Kehlkopf mit Epiglottis, Stimmlippen und Knorpeln, Trachea und
 * dorsal davon der Ösophagus. Ventral liegt links.
 */

const W = 720
const H = 440

function Lead({ x1, y1, x2, y2, text, anchor = 'start' }: { x1: number; y1: number; x2: number; y2: number; text: string; anchor?: 'start' | 'end' }) {
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} className="fig-line" strokeWidth="0.8" />
      <circle cx={x1} cy={y1} r="2" fill="var(--fig-line)" />
      <text x={anchor === 'start' ? x2 + 4 : x2 - 4} y={y2 + 4} textAnchor={anchor} className="fig-label">
        {text}
      </text>
    </g>
  )
}

export default function AwAnatomy(props: FigureProps) {
  return (
    <Figure title="Oberer Atemweg im Sagittalschnitt" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Schematischer Sagittalschnitt durch Nase, Mund, Pharynx, Larynx, Trachea und Ösophagus">
        <g transform="translate(70 0)">
        {/* Weichteile von Gesicht und Hals */}
        <path
          d="M70 40 L340 40 L360 70 L360 420 L215 420 L215 300 C200 270 170 255 150 250 L90 245 C70 240 62 220 66 200 L60 150 L66 110 L58 80 Z"
          fill="var(--fig-tissue)"
          stroke="var(--fig-line)"
          strokeWidth="1.4"
        />
        {/* Nasenhöhle */}
        <path d="M74 62 L300 62 C318 62 326 72 326 90 L326 100 L240 100 L74 96 Z" fill="var(--fig-fill)" stroke="var(--fig-line)" strokeWidth="1" />
        {/* Harter und weicher Gaumen */}
        <path d="M80 104 L235 106" stroke="var(--fig-line)" strokeWidth="5" strokeLinecap="round" />
        <path d="M235 106 C255 110 268 122 272 146" stroke="var(--fig-muscle)" strokeWidth="8" fill="none" strokeLinecap="round" />
        {/* Mundhöhle */}
        <path d="M76 118 L232 118 C246 124 256 136 260 150 L250 160 L90 168 C80 160 76 140 76 118 Z" fill="var(--fig-fill)" stroke="var(--fig-line)" strokeWidth="0.8" />
        {/* Zunge */}
        <path
          d="M92 170 C140 150 220 150 252 168 C268 182 270 212 264 238 L250 246 C232 240 200 236 170 236 L110 232 C96 222 90 196 92 170 Z"
          fill="var(--fig-muscle)"
          stroke="var(--fig-line)"
          strokeWidth="1.2"
        />
        {/* Pharynx (Nasopharynx bis Hypopharynx) */}
        <path d="M300 100 L332 100 L332 330 L300 330 L300 300 L286 300 L282 260 L276 160 L300 100 Z" fill="var(--fig-fill)" stroke="var(--fig-line)" strokeWidth="1" />
        <path d="M276 150 L272 248 L282 262" fill="none" stroke="var(--fig-line)" strokeWidth="0.8" />
        {/* Epiglottis */}
        <path d="M270 262 C274 240 284 222 296 214 C292 232 288 250 282 268 Z" fill="var(--fig-cond)" stroke="var(--fig-line)" strokeWidth="1" />
        {/* Vallecula markiert */}
        <circle cx="266" cy="252" r="3" fill="var(--fig-art)" />
        {/* Larynx und Trachea */}
        <path d="M244 280 L286 280 L286 420 L244 420 Z" fill="var(--fig-fill)" stroke="var(--fig-line)" strokeWidth="1" />
        {/* Stimmlippen */}
        <path d="M244 312 L262 316 M286 312 L268 316" stroke="var(--fig-art)" strokeWidth="3" strokeLinecap="round" />
        {/* Ösophagus, kollabiert */}
        <path d="M300 330 L332 330 L332 420 L300 420 Z" fill="var(--fig-muscle)" stroke="var(--fig-line)" strokeWidth="1" />
        <line x1="316" y1="334" x2="316" y2="418" stroke="var(--fig-line)" strokeWidth="0.8" />
        {/* Zungenbein, Schildknorpel, Membran, Ringknorpel */}
        <rect x="222" y="244" width="16" height="8" rx="3" fill="var(--surface)" stroke="var(--fig-line)" strokeWidth="1.2" />
        <path d="M232 270 L244 270 L244 326 L228 326 C224 304 226 286 232 270 Z" fill="var(--surface)" stroke="var(--fig-line)" strokeWidth="1.4" />
        <rect x="232" y="326" width="12" height="14" fill="var(--fig-art)" opacity="0.85" />
        <path d="M232 340 L244 340 L244 362 L232 362 Z" fill="var(--surface)" stroke="var(--fig-line)" strokeWidth="1.4" />
        <path d="M286 336 L296 336 L296 366 L286 366 Z" fill="var(--surface)" stroke="var(--fig-line)" strokeWidth="1.2" />
        {[378, 396, 414].map((y) => (
          <path key={y} d={`M236 ${y} L244 ${y} L244 ${y + 9} L236 ${y + 9} Z`} fill="var(--surface)" stroke="var(--fig-line)" strokeWidth="1" />
        ))}

        {/* Beschriftung dorsal (rechts) */}
        <Lead x1={316} y1={80} x2={420} y2={70} text="Nasopharynx" />
        <Lead x1={266} y1={134} x2={420} y2={118} text="weicher Gaumen" />
        <Lead x1={304} y1={190} x2={420} y2={166} text="Oropharynx" />
        <Lead x1={290} y1={230} x2={420} y2={214} text="Epiglottis" />
        <Lead x1={266} y1={252} x2={420} y2={240} text="Vallecula" />
        <Lead x1={316} y1={300} x2={420} y2={268} text="Hypopharynx" />
        <Lead x1={276} y1={315} x2={420} y2={300} text="Stimmlippen (Glottis)" />
        <Lead x1={292} y1={352} x2={420} y2={338} text="Ringknorpelplatte" />
        <Lead x1={318} y1={380} x2={420} y2={376} text="Ösophagus" />
        <Lead x1={270} y1={404} x2={420} y2={410} text="Trachea" />

        {/* Beschriftung ventral (links) */}
        <Lead x1={226} y1={250} x2={120} y2={272} text="Zungenbein" anchor="end" />
        <Lead x1={230} y1={300} x2={120} y2={304} text="Schildknorpel" anchor="end" />
        <Lead x1={232} y1={333} x2={120} y2={336} text="Lig. cricothyroideum" anchor="end" />
        <Lead x1={232} y1={352} x2={120} y2={366} text="Ringknorpel" anchor="end" />
        <Lead x1={236} y1={400} x2={120} y2={400} text="Trachealspangen" anchor="end" />
        <text x={150} y={84} className="fig-note">
          Nasenhöhle
        </text>
        <text x={150} y={142} className="fig-note">
          Mundhöhle
        </text>
        <text x={150} y={206} className="fig-label">
          Zunge
        </text>
        </g>
      </svg>
    </Figure>
  )
}
