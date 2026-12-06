import Figure, { type FigureProps } from '../../components/Figure'

/** Perioperative Arzneimittelauswahl beim alten Patienten, dreistufig gruppiert. */

const COLS: { title: string; color: string; items: string[] }[] = [
  {
    title: 'möglichst vermeiden',
    color: 'var(--fig-art)',
    items: ['lang wirksame Benzodiazepine', 'zentral anticholinerge Substanzen', '(Scopolamin, Promethazin, Atropin)', 'Pethidin', 'lang wirksame Relaxanzien', 'Burst-Suppression-tiefe Narkose'],
  },
  {
    title: 'Dosis anpassen',
    color: 'var(--fig-cond)',
    items: ['Propofol, Etomidat: Einleitung −30 bis −50 %', 'Opioide: titrieren, Kumulation', 'Volatile: MAC −6 % je Jahrzehnt', 'renal eliminierte Pharmaka nach GFR', 'Lokalanästhetika neuraxial', 'Gabapentinoide'],
  },
  {
    title: 'bevorzugen',
    color: 'var(--fig-ven)',
    items: ['Regionalanästhesie, wo möglich', 'multimodale Analgesie mit Paracetamol', 'kurz wirksame Substanzen', '(Remifentanil, Sevo-/Desfluran)', 'EEG-gesteuerte Narkosetiefe', 'Dauermedikation prüfen,', '(nicht pauschal absetzen)'],
  },
]

const W = 906
const H = 300
const CW = 292

export default function GerMedication(props: FigureProps) {
  return (
    <Figure title="Arzneimittelauswahl beim alten Patienten" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Perioperative Arzneimittelauswahl: vermeiden, Dosis anpassen, bevorzugen">
        {COLS.map((c, i) => {
          const x = 8 + i * (CW + 7)
          return (
            <g key={c.title}>
              <rect x={x} y={8} width={CW} height={H - 16} rx={8} fill="var(--fig-fill)" stroke={c.color} strokeWidth={1.6} />
              <rect x={x} y={8} width={CW} height={34} rx={8} fill={c.color} opacity={0.9} />
              <text x={x + CW / 2} y={30} textAnchor="middle" className="fig-label" style={{ fill: 'var(--surface)' }}>
                {c.title}
              </text>
              {c.items.map((t, j) => (
                <text key={t} x={x + 12} y={66 + j * 33} className="fig-note" style={{ fill: 'var(--text)', fontSize: 11.5 }}>
                  {t.startsWith('(') ? '   ' + t : '• ' + t}
                </text>
              ))}
            </g>
          )
        })}
      </svg>
    </Figure>
  )
}
