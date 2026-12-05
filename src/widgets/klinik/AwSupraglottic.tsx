import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Lage einer Larynxmaske der zweiten Generation im Sagittalschnitt: Cuff im
 * Hypopharynx, Spitze im oberen Ösophagussphinkter, Öffnung vor dem
 * Kehlkopfeingang, Drainagekanal in den Ösophagus.
 */

const W = 680
const H = 400

export default function AwSupraglottic(props: FigureProps) {
  return (
    <Figure title="Larynxmaske der zweiten Generation in situ" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Schema der Lage einer Larynxmaske mit Drainagekanal">
        <defs>
          <marker id="aw-sga-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
            <path d="M0,0 L7,3.5 L0,7 Z" fill="var(--fig-ven)" />
          </marker>
        </defs>
        <g transform="translate(60 0)">
          {/* Weichteile */}
          <path d="M40 40 L330 40 L350 70 L350 390 L200 390 L200 290 C185 262 150 250 120 246 L70 240 C50 232 40 210 44 190 L40 100 Z" fill="var(--fig-tissue)" stroke="var(--fig-line)" strokeWidth="1.4" />
          {/* Mundhöhle, Zunge */}
          <path d="M50 100 L230 100 C250 106 262 124 266 146 L250 150 L60 160 Z" fill="var(--fig-fill)" stroke="var(--fig-line)" strokeWidth="0.8" />
          <path d="M64 166 C110 150 210 150 244 166 C258 184 258 214 252 232 L236 240 C200 232 140 230 90 228 C72 216 64 190 64 166 Z" fill="var(--fig-muscle)" stroke="var(--fig-line)" strokeWidth="1.2" />
          {/* Pharynx */}
          <path d="M278 70 L318 70 L318 320 L282 320 L270 250 L266 150 Z" fill="var(--fig-fill)" stroke="var(--fig-line)" strokeWidth="1" />
          {/* Larynx, Trachea */}
          <path d="M228 272 L270 272 L270 390 L228 390 Z" fill="var(--fig-fill)" stroke="var(--fig-line)" strokeWidth="1" />
          <path d="M228 304 L244 308 M270 304 L254 308" stroke="var(--fig-art)" strokeWidth="3" strokeLinecap="round" />
          {/* Epiglottis */}
          <path d="M256 256 C258 236 266 222 276 214 C274 232 270 248 264 262 Z" fill="var(--fig-cond)" stroke="var(--fig-line)" strokeWidth="1" />
          {/* Ösophagus */}
          <path d="M284 320 L318 320 L318 390 L284 390 Z" fill="var(--fig-muscle)" stroke="var(--fig-line)" strokeWidth="1" />

          {/* Larynxmaske: Schaft durch Mund, Cuff im Hypopharynx */}
          <path d="M-30 112 L210 112 C250 112 276 130 282 170 L290 240" fill="none" stroke="var(--fig-ven)" strokeWidth="14" strokeLinecap="round" opacity="0.55" />
          <path d="M-30 112 L210 112 C250 112 276 130 282 170 L290 240" fill="none" stroke="var(--fig-ven)" strokeWidth="2" />
          <path d="M268 232 C262 260 270 300 296 322 C312 308 314 270 306 236 C296 222 276 220 268 232 Z" fill="var(--fig-ven)" opacity="0.35" stroke="var(--fig-ven)" strokeWidth="2" />
          {/* Drainagekanal bis zur Spitze */}
          <path d="M-30 106 L210 106 C254 106 282 126 290 168 L300 250 L300 318" fill="none" stroke="var(--fig-line)" strokeWidth="1.2" strokeDasharray="5 3" />
          <path d="M300 330 L300 372" stroke="var(--fig-ven)" strokeWidth="1.6" markerEnd="url(#aw-sga-arrow)" />
          {/* Beatmungsöffnung zur Glottis */}
          <path d="M270 276 L252 292" stroke="var(--fig-ven)" strokeWidth="1.6" markerEnd="url(#aw-sga-arrow)" />
          {/* Beißschutz */}
          <rect x={10} y={100} width={30} height={20} fill="var(--surface)" stroke="var(--fig-line)" strokeWidth="1" />
        </g>
        {/* Beschriftung */}
        <g className="fig-label">
          <line x1={85} y1={122} x2={85} y2={150} className="fig-line" strokeWidth="0.8" />
          <text x={85} y={164} textAnchor="middle" className="fig-label">
            Beißschutz
          </text>
          <line x1={366} y1={236} x2={440} y2={200} className="fig-line" strokeWidth="0.8" />
          <text x={444} y={204} className="fig-label">
            Cuff im Hypopharynx
          </text>
          <line x1={316} y1={290} x2={440} y2={250} className="fig-line" strokeWidth="0.8" />
          <text x={444} y={254} className="fig-label">
            Öffnung vor dem Kehlkopfeingang
          </text>
          <line x1={360} y1={318} x2={440} y2={300} className="fig-line" strokeWidth="0.8" />
          <text x={444} y={304} className="fig-label">
            Spitze im oberen Ösophagussphinkter
          </text>
          <line x1={360} y1={360} x2={440} y2={350} className="fig-line" strokeWidth="0.8" />
          <text x={444} y={354} className="fig-label">
            Drainagekanal: Magensonde, Ablauf
          </text>
          <line x1={326} y1={226} x2={440} y2={150} className="fig-line" strokeWidth="0.8" />
          <text x={444} y={154} className="fig-label">
            Epiglottis
          </text>
          <text x={300} y={380} textAnchor="middle" className="fig-note">
            Trachea
          </text>
        </g>
      </svg>
    </Figure>
  )
}
