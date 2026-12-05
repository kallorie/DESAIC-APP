import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Schema der extrakorporalen Zirkulation: venöse Drainage aus dem rechten
 * Vorhof, Reservoir, Pumpe, Oxygenator mit Wärmetauscher, arterieller Filter
 * und Rückgabe in die Aorta ascendens; dazu Kardioplegie, Sauger und Vent.
 */

const W = 720
const H = 390

function Box({ x, y, w, h, title, sub }: { x: number; y: number; w: number; h: number; title: string; sub?: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="6" fill="var(--fig-fill)" stroke="var(--fig-line)" strokeWidth="1.4" />
      <text x={x + w / 2} y={y + (sub ? h / 2 - 3 : h / 2 + 4)} textAnchor="middle" className="fig-label">
        {title}
      </text>
      {sub && (
        <text x={x + w / 2} y={y + h / 2 + 12} textAnchor="middle" className="fig-note">
          {sub}
        </text>
      )}
    </g>
  )
}

export default function CsBypassCircuit(props: FigureProps) {
  return (
    <Figure title="Extrakorporale Zirkulation" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Schema der Herz-Lungen-Maschine mit venöser Drainage, Reservoir, Pumpe, Oxygenator, Filter und arterieller Kanüle">
        <defs>
          <marker id="cs-a-art" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="var(--fig-art)" />
          </marker>
          <marker id="cs-a-ven" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="var(--fig-ven)" />
          </marker>
          <marker id="cs-a-cond" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="var(--fig-cond)" />
          </marker>
        </defs>

        {/* Herz schematisch */}
        <path d="M70 150 C40 110 70 70 110 90 C130 60 190 70 185 120 C182 170 140 210 115 250 C95 215 85 180 70 150 Z" fill="var(--fig-muscle)" stroke="var(--fig-line)" strokeWidth="1.6" />
        <text x="125" y="160" textAnchor="middle" className="fig-label">Herz</text>
        {/* Aorta ascendens */}
        <path d="M150 85 C150 40 210 30 235 60" fill="none" stroke="var(--fig-art)" strokeWidth="9" opacity="0.55" />
        <text x="200" y="28" textAnchor="middle" className="fig-note">Aorta ascendens</text>
        {/* Aortenklemme */}
        <line x1="170" y1="42" x2="188" y2="72" stroke="var(--fig-line)" strokeWidth="3" />
        <text x="140" y="44" textAnchor="end" className="fig-note">Aortenklemme</text>
        {/* rechter Vorhof */}
        <circle cx="80" cy="200" r="16" fill="var(--fig-fill)" stroke="var(--fig-ven)" strokeWidth="2" />
        <text x="80" y="236" textAnchor="middle" className="fig-note">rechter Vorhof</text>

        {/* venöse Linie */}
        <path d="M80 216 L80 340 L290 340" fill="none" stroke="var(--fig-ven)" strokeWidth="3" markerEnd="url(#cs-a-ven)" />
        <text x="185" y="332" textAnchor="middle" className="fig-note">venöse Drainage (Schwerkraft oder Sog)</text>

        <Box x={292} y={300} w={120} h={70} title="Reservoir" sub="venös, Kardiotomie" />
        {/* zur Pumpe */}
        <path d="M412 340 L470 340" fill="none" stroke="var(--fig-ven)" strokeWidth="3" markerEnd="url(#cs-a-ven)" />
        <circle cx="510" cy="340" r="36" fill="var(--fig-fill)" stroke="var(--fig-line)" strokeWidth="1.4" />
        <text x="510" y="337" textAnchor="middle" className="fig-label">Pumpe</text>
        <text x="510" y="352" textAnchor="middle" className="fig-note">Rolle/Zentrifugal</text>
        <path d="M546 340 L600 340 L600 288" fill="none" stroke="var(--fig-ven)" strokeWidth="3" markerEnd="url(#cs-a-ven)" />

        <Box x={545} y={196} w={160} h={88} title="Oxygenator" sub="Membran + Wärmetauscher" />
        {/* Gaszufuhr */}
        <path d="M705 240 L716 240" stroke="var(--fig-line)" strokeWidth="1.4" />
        <text x="625" y="186" textAnchor="middle" className="fig-note">Frischgas O₂/Luft, ggf. Volatile</text>

        <path d="M600 196 L600 150" fill="none" stroke="var(--fig-art)" strokeWidth="3" markerEnd="url(#cs-a-art)" />
        <Box x={550} y={96} w={100} h={50} title="Filter" sub="arteriell, 40 µm" />
        <path d="M550 120 L260 120 L240 70" fill="none" stroke="var(--fig-art)" strokeWidth="3" markerEnd="url(#cs-a-art)" />
        <text x="405" y="112" textAnchor="middle" className="fig-note">arterielle Linie zur Aortenkanüle (Fluss 2,2–2,5 l/min/m²)</text>

        {/* Kardioplegie */}
        <path d="M450 300 L450 200 L215 200 L162 98" fill="none" stroke="var(--fig-cond)" strokeWidth="2.4" strokeDasharray="7 4" markerEnd="url(#cs-a-cond)" />
        <text x="330" y="193" textAnchor="middle" className="fig-note">Kardioplegie in die Aortenwurzel (antegrad)</text>

        {/* Sauger / Vent */}
        <path d="M185 160 C250 170 300 240 330 298" fill="none" stroke="var(--fig-ven)" strokeWidth="2" strokeDasharray="4 4" markerEnd="url(#cs-a-ven)" />
        <text x="262" y="250" textAnchor="middle" className="fig-note">Sauger und Vent</text>
      </svg>
    </Figure>
  )
}
