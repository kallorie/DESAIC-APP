import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Erregungsleitung in markhaltigen und marklosen Fasern: saltatorische
 * Fortleitung von Schnürring zu Schnürring gegenüber kontinuierlicher
 * Fortleitung.
 */

const W = 640
const H = 320

/** Lage der Schnürringe auf der Achse. */
const NODES = [210, 300, 390, 480]
/** Myelinsegmente zwischen den Schnürringen. */
const SEGMENTS: [number, number][] = [
  [150, 202],
  [218, 292],
  [308, 382],
  [398, 472],
  [488, 570],
]

export default function SaltatoryConduction(props: FigureProps) {
  const axonY = 96
  const bareY = 236
  return (
    <Figure title="Saltatorische und kontinuierliche Erregungsleitung" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Markhaltige Faser mit Schnürringen im Vergleich zur marklosen Faser">
        <defs>
          <marker id="sc-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="var(--fig-art)" />
          </marker>
        </defs>

        {/* Markhaltige Faser */}
        <text x="16" y="36" className="fig-label">
          markhaltige Faser
        </text>
        <text x="16" y="52" className="fig-note">
          Aα, 12–20 µm, 70–120 m/s
        </text>

        {/* Erregungssprünge */}
        {NODES.slice(0, 3).map((x, i) => (
          <path key={x} d={`M${x} ${axonY - 30} q 45 -30 ${NODES[i + 1] - x} 0`} fill="none" stroke="var(--fig-art)" strokeWidth="2.2" markerEnd="url(#sc-arrow)" />
        ))}

        {/* Axon */}
        <rect x="140" y={axonY - 8} width={440} height="16" rx="8" fill="var(--fig-tissue)" stroke="var(--fig-line)" strokeWidth="1.2" />
        {/* Myelinsegmente */}
        {SEGMENTS.map(([x0, x1]) => (
          <rect key={x0} x={x0} y={axonY - 22} width={x1 - x0} height="44" rx="18" fill="var(--fig-muscle)" stroke="var(--fig-line)" strokeWidth="1.4" />
        ))}
        {/* Schnürringe hervorheben */}
        {NODES.map((x) => (
          <rect key={`n${x}`} x={x - 6} y={axonY - 9} width="12" height="18" fill="var(--fig-art)" opacity="0.25" />
        ))}

        <line x1="210" x2="210" y1={axonY + 24} y2={axonY + 44} stroke="var(--fig-line)" strokeWidth="1" />
        <text x="210" y={axonY + 58} textAnchor="middle" className="fig-label">
          Schnürring
        </text>
        <text x="210" y={axonY + 72} textAnchor="middle" className="fig-note">
          hohe Dichte an Na⁺-Kanälen
        </text>
        <line x1="420" x2="420" y1={axonY + 24} y2={axonY + 44} stroke="var(--fig-line)" strokeWidth="1" />
        <text x="430" y={axonY + 58} textAnchor="middle" className="fig-label">
          Myelinscheide
        </text>
        <text x="430" y={axonY + 72} textAnchor="middle" className="fig-note">
          hoher Widerstand, geringe Kapazität
        </text>

        {/* Marklose Faser */}
        <text x="16" y={bareY - 56} className="fig-label">
          marklose Faser
        </text>
        <text x="16" y={bareY - 40} className="fig-note">
          C, 0,4–1,2 µm, 0,5–2 m/s
        </text>
        {Array.from({ length: 15 }, (_, i) => 150 + i * 29).map((x) => (
          <path key={`c${x}`} d={`M${x} ${bareY - 24} q 11 -11 22 0`} fill="none" stroke="var(--fig-art)" strokeWidth="1.6" markerEnd="url(#sc-arrow)" />
        ))}
        <rect x="140" y={bareY - 10} width={440} height="20" rx="10" fill="var(--fig-tissue)" stroke="var(--fig-line)" strokeWidth="1.2" />
        <text x={W / 2} y={bareY + 44} textAnchor="middle" className="fig-note">
          Jeder Membranabschnitt muss einzeln umgeladen werden: langsam, aber mit geringem Platzbedarf.
        </text>
      </svg>
    </Figure>
  )
}
