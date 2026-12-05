import Figure, { type FigureProps } from '../../components/Figure'

/** Prinzip der Jet-Ventilation: supraglottisch und infraglottisch, mit passivem Abstrom über die offene Glottis. */

const W = 680
const H = 300

function Airway({ x, title, infra }: { x: number; title: string; infra: boolean }) {
  // Pharynx, Larynx, Trachea als Schlauch
  const glottisY = 120
  return (
    <g>
      <text x={x + 110} y={22} textAnchor="middle" className="fig-label">
        {title}
      </text>
      <path
        d={`M${x + 60} 40 L${x + 60} ${glottisY - 8} L${x + 80} ${glottisY} L${x + 80} 280 M${x + 160} 40 L${x + 160} ${glottisY - 8} L${x + 140} ${glottisY} L${x + 140} 280`}
        fill="none"
        stroke="var(--fig-line)"
        strokeWidth={2}
      />
      <rect x={x + 80} y={glottisY} width={60} height={160} fill="var(--fig-tissue)" opacity={0.35} />
      {/* Stimmlippen */}
      <line x1={x + 80} y1={glottisY} x2={x + 102} y2={glottisY + 6} stroke="var(--fig-muscle)" strokeWidth={5} strokeLinecap="round" />
      <line x1={x + 140} y1={glottisY} x2={x + 118} y2={glottisY + 6} stroke="var(--fig-muscle)" strokeWidth={5} strokeLinecap="round" />
      <text x={x + 168} y={glottisY + 6} className="fig-note">
        Glottis
      </text>
      {/* Katheter */}
      {infra ? (
        <line x1={x + 96} y1={30} x2={x + 96} y2={210} stroke="var(--fig-cond)" strokeWidth={4} />
      ) : (
        <line x1={x + 96} y1={30} x2={x + 96} y2={glottisY - 20} stroke="var(--fig-cond)" strokeWidth={4} />
      )}
      {/* Jetstrahl */}
      <g stroke="var(--fig-art)" strokeWidth={2.2} markerEnd="url(#sp-jet-arrow)">
        <line x1={x + 96} y1={infra ? 214 : glottisY - 16} x2={x + 96} y2={infra ? 262 : glottisY + 60} />
        {!infra && <line x1={x + 120} y1={glottisY - 40} x2={x + 104} y2={glottisY - 18} strokeDasharray="3 3" />}
      </g>
      {/* Abstrom */}
      <g stroke="var(--fig-ven)" strokeWidth={2.2} markerEnd="url(#sp-jet-arrow-ven)">
        <line x1={x + 126} y1={240} x2={x + 126} y2={70} />
      </g>
      <text x={x + 6} y={infra ? 236 : glottisY - 28} className="fig-note" style={{ fill: 'var(--fig-art)' }}>
        Jet
      </text>
      {!infra && (
        <text x={x + 124} y={glottisY - 44} className="fig-note">
          Mitriss (Venturi)
        </text>
      )}
      <text x={x + 168} y={200} className="fig-note" style={{ fill: 'var(--fig-ven)' }}>
        passiver Abstrom
      </text>
      <text x={x + 168} y={214} className="fig-note" style={{ fill: 'var(--fig-ven)' }}>
        über offene Glottis
      </text>
    </g>
  )
}

export default function SpJetVentilation(props: FigureProps) {
  return (
    <Figure title="Jet-Ventilation" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Supraglottische und infraglottische Jet-Ventilation mit passivem Abstrom">
        <defs>
          <marker id="sp-jet-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="var(--fig-art)" />
          </marker>
          <marker id="sp-jet-arrow-ven" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="var(--fig-ven)" />
          </marker>
        </defs>
        <Airway x={20} title="supraglottisch" infra={false} />
        <Airway x={360} title="infraglottisch (transglottisch)" infra />
      </svg>
    </Figure>
  )
}
