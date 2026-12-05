import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Narkoseeinleitung beim Schwerverletzten als Ablauf in vier Phasen mit den
 * jeweils kritischen Punkten.
 */

const W = 690
const H = 340

const PHASES: { title: string; color: string; items: string[] }[] = [
  { title: 'Vorbereitung', color: 'var(--fig-cond)', items: ['Checkliste, Rollen', 'Videolaryngoskop', 'Plan B/C, Koniotomie-Set', 'Zugänge, Blut bereit', 'Vasopressor aufgezogen'] },
  { title: 'Präoxygenierung', color: 'var(--fig-ven)', items: ['FiO₂ 1,0, dicht', 'Oberkörper hoch,', 'wenn möglich', 'apnoeische', 'Oxygenierung (HFNO)'] },
  { title: 'Einleitung', color: 'var(--fig-art)', items: ['Ketamin 0,5–1 mg/kg', 'oder Etomidat', 'Dosis reduziert', 'Rocuronium 1–1,2 mg/kg', 'MILS statt HWS-Kragen'] },
  { title: 'Nach Intubation', color: 'var(--fig-art)', items: ['Kapnographie', 'Hypotonie erwarten', 'Normokapnie', 'Lungenprotektion', 'Re-Evaluation cABCDE'] },
]

export default function TrInductionFlow(props: FigureProps) {
  const colW = (W - 30) / PHASES.length
  return (
    <Figure title="Narkoseeinleitung beim Schwerverletzten" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Vorbereitung, Präoxygenierung, Einleitung, nach Intubation">
        {PHASES.map((p, i) => {
          const x = 15 + i * colW
          const last = i === PHASES.length - 1
          const tip = last ? 0 : 14
          return (
            <g key={p.title}>
              <path
                d={`M${x} 20 H${x + colW - tip} L${x + colW} 42 L${x + colW - tip} 64 H${x} ${i === 0 ? '' : `L${x + 14} 42`} Z`}
                fill={p.color}
                fillOpacity={0.2}
                stroke={p.color}
                strokeWidth="1.6"
              />
              <text x={x + colW / 2 + 4} y={47} textAnchor="middle" className="fig-label">
                {p.title}
              </text>
              <rect x={x + 6} y={78} width={colW - 12} height={160} rx={5} fill="var(--fig-fill)" stroke="var(--border)" />
              {p.items.map((it, j) => (
                <text key={it} x={x + 16} y={104 + j * 28} className="fig-note">
                  {it}
                </text>
              ))}
            </g>
          )
        })}
        <rect x={15} y={256} width={W - 30} height={66} rx={5} fill="none" stroke="var(--fig-art)" strokeDasharray="4 4" />
        <text x={W / 2} y={278} textAnchor="middle" className="fig-label">
          Hypovolämie verkleinert das zentrale Verteilungsvolumen
        </text>
        <text x={W / 2} y={296} textAnchor="middle" className="fig-note">
          Gleiche Dosis führt zu höheren Spitzenkonzentrationen im Gehirn und zum Wegfall des Sympathikotonus:
        </text>
        <text x={W / 2} y={312} textAnchor="middle" className="fig-note">
          Hypnotikadosis deutlich senken, Kreislauf parallel stützen, Relaxans voll dosieren.
        </text>
      </svg>
    </Figure>
  )
}
