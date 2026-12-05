import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Skalpell-Bougie-Tubus-Technik der Notfallkoniotomie in vier Schritten,
 * schematischer Sagittalschnitt durch Schildknorpel, Membrana cricothyroidea,
 * Ringknorpel und Trachea. Ventral liegt links.
 */

const W = 720
const H = 290
const PW = 172

const STEPS = [
  { n: '1', title: 'Identifizieren', lines: ['Kopf überstrecken,', 'Membran tasten'] },
  { n: '2', title: 'Inzidieren', lines: ['Querschnitt, Klinge', 'um 90° drehen'] },
  { n: '3', title: 'Bougie', lines: ['entlang der Klinge', 'in die Trachea'] },
  { n: '4', title: 'Tubus', lines: ['6,0 mm mit Cuff,', 'blocken, Kapnographie'] },
]

function Larynx({ x }: { x: number }) {
  return (
    <g>
      {/* Haut und Weichteil */}
      <path d={`M${x + 20} 40 C${x + 30} 120 ${x + 30} 180 ${x + 26} 240`} fill="none" stroke="var(--fig-line)" strokeWidth="1.2" />
      <rect x={x + 30} y={40} width={130} height={200} fill="var(--fig-tissue)" opacity="0.5" />
      {/* Schildknorpel */}
      <path d={`M${x + 40} 50 L${x + 70} 50 L${x + 70} 118 L${x + 46} 118 Z`} fill="var(--surface)" stroke="var(--fig-line)" strokeWidth="1.4" />
      {/* Membran */}
      <rect x={x + 44} y={118} width={8} height={22} fill="var(--fig-art)" opacity="0.85" />
      {/* Ringknorpel */}
      <path d={`M${x + 44} 140 L${x + 66} 140 L${x + 66} 160 L${x + 44} 160 Z`} fill="var(--surface)" stroke="var(--fig-line)" strokeWidth="1.4" />
      <path d={`M${x + 112} 120 L${x + 130} 120 L${x + 130} 164 L${x + 112} 164 Z`} fill="var(--surface)" stroke="var(--fig-line)" strokeWidth="1.2" />
      {/* Luftweg */}
      <path d={`M${x + 70} 60 L${x + 112} 60 L${x + 112} 240 L${x + 56} 240 L${x + 56} 160`} fill="var(--fig-fill)" stroke="var(--fig-line)" strokeWidth="0.8" />
      {[176, 200, 224].map((y) => (
        <rect key={y} x={x + 48} y={y} width={8} height={12} fill="var(--surface)" stroke="var(--fig-line)" strokeWidth="1" />
      ))}
    </g>
  )
}

export default function AwCico(props: FigureProps) {
  return (
    <Figure title="Notfallkoniotomie in Skalpell-Bougie-Tubus-Technik" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Vier Schritte der Notfallkoniotomie: Identifizieren, Inzidieren, Bougie einführen, Tubus vorschieben">
        {STEPS.map((s, i) => {
          const x = 8 + i * (PW + 6)
          return (
            <g key={s.n}>
              <rect x={x} y={4} width={PW} height={H - 8} fill="none" stroke="var(--border)" rx={6} />
              <text x={x + 10} y={24} className="fig-label">
                {s.n}. {s.title}
              </text>
              <Larynx x={x} />
              {i === 0 && (
                <g>
                  {/* Finger tastet die Membran */}
                  <ellipse cx={x + 22} cy={129} rx={16} ry={9} fill="var(--fig-muscle)" stroke="var(--fig-line)" strokeWidth="1" />
                  <path d={`M${x + 6} 129 L${x + 2} 129`} stroke="var(--fig-line)" strokeWidth="1" />
                </g>
              )}
              {i === 1 && (
                <g>
                  {/* Skalpell, Klinge in der Membran */}
                  <path d={`M${x + 16} 118 L${x + 40} 126 L${x + 60} 129 L${x + 40} 132 Z`} fill="var(--surface)" stroke="var(--fig-line)" strokeWidth="1.2" />
                  <rect x={x + 2} y={110} width={16} height={8} transform={`rotate(18 ${x + 10} 114)`} fill="var(--fig-line)" />
                </g>
              )}
              {i === 2 && (
                <g>
                  <path d={`M${x + 4} 122 L${x + 50} 129 C${x + 80} 134 ${x + 92} 170 ${x + 90} 236`} fill="none" stroke="var(--fig-cond)" strokeWidth="4" strokeLinecap="round" />
                </g>
              )}
              {i === 3 && (
                <g>
                  <path d={`M${x + 4} 122 L${x + 50} 129 C${x + 80} 134 ${x + 92} 170 ${x + 90} 236`} fill="none" stroke="var(--fig-ven)" strokeWidth="10" opacity="0.5" strokeLinecap="round" />
                  <ellipse cx={x + 90} cy={200} rx={14} ry={8} fill="var(--fig-ven)" opacity="0.5" stroke="var(--fig-ven)" />
                  <path d={`M${x + 4} 122 L${x + 50} 129 C${x + 80} 134 ${x + 92} 170 ${x + 90} 236`} fill="none" stroke="var(--fig-cond)" strokeWidth="2" strokeDasharray="4 3" />
                </g>
              )}
              {s.lines.map((l, j) => (
                <text key={j} x={x + 10} y={258 + j * 13} className="fig-note">
                  {l}
                </text>
              ))}
            </g>
          )
        })}
      </svg>
    </Figure>
  )
}
