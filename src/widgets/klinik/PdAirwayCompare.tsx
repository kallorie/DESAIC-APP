import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Atemweg des Säuglings und des Erwachsenen im schematischen Sagittalschnitt.
 * Links der Säugling mit hoch stehendem Kehlkopf (C3–C4), großer Zunge und
 * trichterförmigem Larynx, rechts der Erwachsene mit Kehlkopf auf Höhe C5–C6
 * und eher zylindrischem Larynx. Wirbelkörper als Höhenmaßstab.
 */

const W = 700
const H = 400

function Panel({ x0, infant }: { x0: number; infant: boolean }) {
  // Wirbelsäule: sechs Wirbelkörper C1–C6
  const vTop = 70
  const vH = 40
  const vx = x0 + 230
  const glottisLevel = infant ? 3.3 : 5.4 // Wirbelhöhe der Glottis
  const gy = vTop + glottisLevel * vH
  const tongueR = infant ? 58 : 46
  return (
    <g>
      <text x={x0 + 140} y={30} textAnchor="middle" className="fig-label">
        {infant ? 'Säugling' : 'Erwachsener'}
      </text>
      {/* Wirbelkörper */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={i}>
          <rect x={vx} y={vTop + i * vH + 3} width={30} height={vH - 6} rx={5} fill="var(--fig-tissue)" stroke="var(--fig-line)" strokeWidth="1" />
          <text x={vx + 40} y={vTop + i * vH + vH / 2 + 4} className="fig-note">
            C{i + 1}
          </text>
        </g>
      ))}
      {/* Rachenhinterwand */}
      <line x1={vx - 6} y1={vTop} x2={vx - 6} y2={vTop + 6 * vH + 20} stroke="var(--fig-line)" strokeWidth="1.4" />
      {/* Gaumen */}
      <path d={`M${x0 + 30} ${vTop + 20} L${vx - 30} ${vTop + 26}`} stroke="var(--fig-line)" strokeWidth="2" />
      <text x={x0 + 34} y={vTop + 14} className="fig-note">
        Gaumen
      </text>
      {/* Zunge */}
      <ellipse
        cx={x0 + 150}
        cy={vTop + 30 + tongueR * 0.85}
        rx={tongueR * 1.25}
        ry={tongueR * 0.85}
        fill="var(--fig-muscle)"
        stroke="var(--fig-line)"
        strokeWidth="1.2"
      />
      <text x={x0 + 120} y={vTop + 36 + tongueR * 0.85} className="fig-label">
        Zunge
      </text>
      {/* Epiglottis */}
      <path
        d={infant ? `M${vx - 36} ${gy - 70} C${vx - 52} ${gy - 52} ${vx - 52} ${gy - 30} ${vx - 40} ${gy - 12}` : `M${vx - 46} ${gy - 62} C${vx - 54} ${gy - 46} ${vx - 52} ${gy - 28} ${vx - 44} ${gy - 12}`}
        fill="none"
        stroke="var(--fig-cond)"
        strokeWidth={infant ? 5 : 4}
        strokeLinecap="round"
      />
      <text x={infant ? x0 + 10 : vx - 120} y={infant ? gy + 24 : gy - 70} className="fig-note">
        {infant ? 'Epiglottis: lang, Ω-förmig' : 'Epiglottis: flach, breit'}
      </text>
      {/* Larynx und Trachea */}
      {infant ? (
        <path
          d={`M${vx - 46} ${gy - 6} L${vx - 14} ${gy - 6} L${vx - 22} ${gy + 36} L${vx - 38} ${gy + 36} Z`}
          fill="var(--fig-fill)"
          stroke="var(--fig-line)"
          strokeWidth="1.4"
        />
      ) : (
        <path
          d={`M${vx - 46} ${gy - 6} L${vx - 14} ${gy - 6} L${vx - 16} ${gy + 34} L${vx - 44} ${gy + 34} Z`}
          fill="var(--fig-fill)"
          stroke="var(--fig-line)"
          strokeWidth="1.4"
        />
      )}
      <line x1={vx - 50} x2={vx - 10} y1={gy} y2={gy} stroke="var(--fig-art)" strokeWidth="2.4" />
      <line x1={vx - 10} x2={vx} y1={gy} y2={gy} className="fig-dash" />
      <text x={x0 + 12} y={gy + 4} className="fig-value">
        Glottis {infant ? 'C3–C4' : 'C5–C6'}
      </text>
      <text x={x0 + 12} y={gy + 54} className="fig-note">
        {infant ? 'engste Stelle funktionell: Ringknorpel' : 'engste Stelle: Glottis'}
      </text>
      <text x={x0 + 12} y={gy + 68} className="fig-note">
        {infant ? 'Larynx trichterförmig' : 'Larynx eher zylindrisch'}
      </text>
    </g>
  )
}

export default function PdAirwayCompare(props: FigureProps) {
  return (
    <Figure title="Atemweg des Säuglings und des Erwachsenen" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Schematischer Vergleich des Atemwegs von Säugling und Erwachsenem">
        <Panel x0={10} infant />
        <line x1={W / 2} x2={W / 2} y1={20} y2={H - 20} stroke="var(--border)" />
        <Panel x0={W / 2 + 10} infant={false} />
      </svg>
    </Figure>
  )
}
