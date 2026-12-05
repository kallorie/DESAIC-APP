import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Primary Survey im Schockraum nach dem cABCDE-Schema mit den typischen
 * Befunden und Sofortmaßnahmen je Schritt.
 */

const W = 690
const H = 330

const COLS: { k: string; title: string; color: string; items: string[] }[] = [
  { k: '<c>', title: 'kritische Blutung', color: 'var(--fig-art)', items: ['Kompression', 'Tourniquet', 'Beckengurt', 'Hämostyptika'] },
  { k: 'A', title: 'Atemweg', color: 'var(--fig-ven)', items: ['Verlegung?', 'HWS-Schutz', 'Intubation', 'Koniotomie'] },
  { k: 'B', title: 'Belüftung', color: 'var(--fig-ven)', items: ['Spannungs-', 'pneumothorax', 'Hämatothorax', 'Entlastung'] },
  { k: 'C', title: 'Kreislauf', color: 'var(--fig-art)', items: ['Schockzeichen', 'eFAST, Becken', 'Zugänge, Blut', 'TXA'] },
  { k: 'D', title: 'Neurologie', color: 'var(--fig-cond)', items: ['GCS', 'Pupillen', 'Glukose', 'Seitenzeichen'] },
  { k: 'E', title: 'Exposure', color: 'var(--fig-cond)', items: ['Entkleiden', 'Wärmeerhalt', 'Rückenbefund', 'Umgebung'] },
]

export default function TrPrimarySurvey(props: FigureProps) {
  const colW = (W - 20) / COLS.length
  return (
    <Figure title="Primary Survey nach cABCDE" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Schema c A B C D E mit Maßnahmen">
        <defs>
          <marker id="tr-ps-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="var(--fig-line)" />
          </marker>
        </defs>
        {COLS.map((c, i) => {
          const cx = 10 + i * colW + colW / 2
          return (
            <g key={c.k}>
              <circle cx={cx} cy={52} r={30} fill={c.color} fillOpacity={0.18} stroke={c.color} strokeWidth="2" />
              <text x={cx} y={60} textAnchor="middle" style={{ fontSize: c.k.length > 1 ? 18 : 24, fontWeight: 700, fill: 'var(--text)' }}>
                {c.k}
              </text>
              {i < COLS.length - 1 && (
                <line x1={cx + 33} x2={cx + colW - 35} y1={52} y2={52} className="fig-line" markerEnd="url(#tr-ps-arrow)" />
              )}
              <text x={cx} y={106} textAnchor="middle" className="fig-label">
                {c.title}
              </text>
              <rect x={cx - colW / 2 + 6} y={118} width={colW - 12} height={120} rx={5} fill="var(--fig-fill)" stroke="var(--border)" />
              {c.items.map((it, j) => (
                <text key={it} x={cx} y={142 + j * 26} textAnchor="middle" className="fig-note">
                  {it}
                </text>
              ))}
            </g>
          )
        })}
        <rect x={10} y={258} width={W - 20} height={30} rx={5} fill="none" stroke="var(--fig-line)" strokeDasharray="4 4" />
        <text x={W / 2} y={278} textAnchor="middle" className="fig-note">
          Treat first what kills first: Schritt abschließen, nach jeder Intervention Reevaluation ab c/A.
        </text>
        <text x={W / 2} y={312} textAnchor="middle" className="fig-note">
          Frühes Ganzkörper-CT bei Transportfähigkeit, sonst Notoperation direkt aus dem Schockraum.
        </text>
      </svg>
    </Figure>
  )
}
