import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Die drei Säulen des Patient Blood Management mit typischen Maßnahmen.
 */

const W = 680
const H = 380

const PILLARS = [
  {
    title: '1  Anämie',
    sub: 'eigenes Blutvolumen optimieren',
    color: 'var(--fig-art)',
    items: ['Hb-Screening 3–4 Wochen', 'vor elektiven Eingriffen', 'Eisenmangel abklären', 'i.v. Eisen, ggf. EPO', 'Elektiveingriff verschieben,', 'bis Anämie behandelt'],
  },
  {
    title: '2  Blutverlust',
    sub: 'Verluste minimieren',
    color: 'var(--fig-cond)',
    items: ['Blutsparende OP-Technik', 'Maschinelle Autotransfusion', 'Tranexamsäure', 'Normothermie, Ca²⁺, pH', 'Gerinnung nach VET', 'weniger diagnostisches Blut'],
  },
  {
    title: '3  Transfusion',
    sub: 'Anämietoleranz nutzen',
    color: 'var(--fig-ven)',
    items: ['Restriktive Trigger', 'physiologische Trigger', 'Einzel-EK, dann Kontrolle', 'O₂-Angebot optimieren', '(FiO₂, HZV, Normovolämie)', 'Indikation dokumentieren'],
  },
]

export default function FlPbmPillars(props: FigureProps) {
  const colW = 180
  const gap = 30
  const x0 = (W - 3 * colW - 2 * gap) / 2
  const top = 104
  return (
    <Figure title="Drei Säulen des Patient Blood Management" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Drei Säulen des Patient Blood Management">
        <path d={`M${x0 - 14} 86 L${W / 2} 20 L${W - x0 + 14} 86 Z`} fill="var(--fig-fill)" stroke="var(--fig-line)" strokeWidth="1.4" />
        <text x={W / 2} y={66} textAnchor="middle" className="fig-label">
          Patient Blood Management
        </text>
        {PILLARS.map((p, i) => {
          const x = x0 + i * (colW + gap)
          return (
            <g key={p.title}>
              <rect x={x} y={top} width={colW} height={220} fill="var(--surface)" stroke="var(--fig-line)" strokeWidth="1.2" />
              <rect x={x} y={top} width={colW} height={8} fill={p.color} />
              <text x={x + 12} y={top + 32} className="fig-label">
                {p.title}
              </text>
              <text x={x + 12} y={top + 50} className="fig-note">
                {p.sub}
              </text>
              {p.items.map((it, j) => (
                <text key={it} x={x + 12} y={top + 82 + j * 22} className="fig-note">
                  {it.startsWith('(') || it.startsWith('bis') ? '  ' : '• '}
                  {it}
                </text>
              ))}
            </g>
          )
        })}
        <rect x={x0 - 14} y={top + 232} width={W - 2 * x0 + 28} height={26} fill="var(--fig-fill)" stroke="var(--fig-line)" strokeWidth="1.2" />
        <text x={W / 2} y={top + 250} textAnchor="middle" className="fig-label">
          interdisziplinär: Hausarzt, Chirurgie, Anästhesie, Labor, Transfusionsmedizin
        </text>
      </svg>
    </Figure>
  )
}
