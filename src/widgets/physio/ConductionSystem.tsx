import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Schematischer Frontalschnitt des Herzens mit Reizbildungs- und
 * Erregungsleitungssystem. Rot: arterialisiertes Blut (linkes Herz),
 * blau: gemischtvenöses Blut (rechtes Herz), gelb: Erregungsleitung.
 */

const W = 560
const H = 420

/** Beschriftungen; die Hinweislinie läuft von (x, y) zum Textanker (lx, ly). */
const NODES = [
  { label: 'Sinusknoten', sub: '60–100/min', x: 214, y: 88, lx: 18, ly: 62, anchor: 'start' as const, side: -1 },
  { label: 'AV-Knoten', sub: '40–60/min', x: 268, y: 192, lx: 414, ly: 172, anchor: 'start' as const, side: 1 },
  { label: 'His-Bündel', sub: 'Verzögerung 0,04 s', x: 276, y: 226, lx: 414, ly: 228, anchor: 'start' as const, side: 1 },
]

export default function ConductionSystem(props: FigureProps) {
  return (
    <Figure title="Reizbildung und Erregungsleitung" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Schema des Herzens mit Sinusknoten, AV-Knoten, His-Bündel, Tawara-Schenkeln und Purkinje-Fasern">
        {/* Herzkontur */}
        <path
          d="M150 70 C150 36 250 24 300 44 C352 24 410 44 408 92 C408 150 398 186 384 214 C366 268 338 340 272 372 C206 342 170 276 152 214 C138 180 150 110 150 70 Z"
          fill="var(--fig-muscle)"
          stroke="var(--fig-line)"
          strokeWidth="1.6"
        />

        {/* Vorhöfe */}
        <path d="M168 86 C168 60 232 52 258 70 L258 150 C214 154 180 132 168 86 Z" fill="var(--fig-ven)" opacity="0.5" />
        <path d="M300 64 C340 50 392 66 392 96 C390 130 352 152 304 150 Z" fill="var(--fig-art)" opacity="0.42" />
        <text x="200" y="110" className="fig-label" textAnchor="middle">
          RA
        </text>
        <text x="348" y="110" className="fig-label" textAnchor="middle">
          LA
        </text>

        {/* Klappenebene */}
        <path d="M166 160 C220 176 330 176 392 156" fill="none" stroke="var(--fig-line)" strokeWidth="1.4" strokeDasharray="5 4" />

        {/* Ventrikel */}
        <path d="M176 172 C214 186 248 188 262 184 L266 350 C214 322 190 258 176 172 Z" fill="var(--fig-ven)" opacity="0.35" />
        <path d="M286 184 C330 186 366 176 386 166 C378 238 338 320 282 356 Z" fill="var(--fig-art)" opacity="0.32" />
        <text x="214" y="250" className="fig-label" textAnchor="middle">
          RV
        </text>
        <text x="332" y="250" className="fig-label" textAnchor="middle">
          LV
        </text>
        {/* Septum */}
        <path d="M260 180 L276 352 L292 180 Z" fill="var(--fig-muscle)" stroke="var(--fig-line)" strokeWidth="1.2" />

        {/* Erregungsleitung */}
        <g stroke="var(--fig-cond)" fill="none" strokeLinecap="round">
          {/* Internodale Bahnen vom Sinus- zum AV-Knoten */}
          <path d="M214 88 C230 122 250 160 268 192" strokeWidth="3.2" />
          <path d="M214 88 C238 112 254 150 268 192" strokeWidth="1.6" opacity="0.7" />
          {/* His-Bündel im Septum */}
          <path d="M268 192 L276 226" strokeWidth="4.2" />
          {/* Tawara-Schenkel beidseits des Septums */}
          <path d="M276 226 C268 262 262 300 258 330" strokeWidth="3.2" />
          <path d="M276 226 C286 262 290 300 292 332" strokeWidth="3.2" />
          {/* Purkinje-Fasern, innen an der Kammerwand aufsteigend */}
          <path d="M258 330 C244 338 226 320 216 288 M258 330 C250 338 242 338 236 330 M292 332 C308 338 326 318 338 286 M292 332 C300 340 308 340 314 332" strokeWidth="1.6" />
        </g>
        <circle cx="214" cy="88" r="9" fill="var(--fig-cond)" stroke="var(--fig-line)" strokeWidth="1.2" />
        <circle cx="268" cy="192" r="8" fill="var(--fig-cond)" stroke="var(--fig-line)" strokeWidth="1.2" />

        {/* Beschriftungen mit Hinweislinien */}
        {NODES.map((n) => (
          <g key={n.label}>
            <line x1={n.x + n.side * 10} x2={n.side > 0 ? n.lx - 6 : n.lx + 108} y1={n.y} y2={n.ly} stroke="var(--fig-line)" strokeWidth="1" />
            <text x={n.lx} y={n.ly + 4} className="fig-label">
              {n.label}
            </text>
            <text x={n.lx} y={n.ly + 18} className="fig-note">
              {n.sub}
            </text>
          </g>
        ))}
        <line x1="258" x2="146" y1="300" y2="318" stroke="var(--fig-line)" strokeWidth="1" />
        <text x="18" y="316" className="fig-label">
          rechter Schenkel
        </text>
        <line x1="292" x2="408" y1="300" y2="294" stroke="var(--fig-line)" strokeWidth="1" />
        <text x="414" y="292" className="fig-label">
          linker Schenkel
        </text>
        <text x="414" y="306" className="fig-note">
          anterior und posterior
        </text>
        <line x1="334" x2="404" y1="292" y2="356" stroke="var(--fig-line)" strokeWidth="1" />
        <text x="408" y="358" className="fig-label">
          Purkinje-Fasern
        </text>
        <text x="408" y="372" className="fig-note">
          20–40/min
        </text>
      </svg>
    </Figure>
  )
}
