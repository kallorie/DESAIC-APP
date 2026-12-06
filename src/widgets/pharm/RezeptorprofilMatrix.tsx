import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Rezeptorprofile der gebräuchlichen Vasopressoren und Inotropika als
 * Matrix: Zeilen sind Substanzen, Spalten Rezeptoren, die Punktgröße
 * entspricht der Wirkstärke.
 */

const W = 700
const H = 400

const COLS = [
  { label: 'α₁', color: 'var(--fig-art)' },
  { label: 'α₂', color: 'var(--fig-art)' },
  { label: 'β₁', color: 'var(--fig-cond)' },
  { label: 'β₂', color: 'var(--fig-ven)' },
  { label: 'DA₁', color: 'var(--violet)' },
  { label: 'V₁', color: 'var(--fig-muscle)' },
]

/** Wirkstärke 0 bis 3; „i“ steht für überwiegend indirekte Wirkung. */
const ROWS: { name: string; values: (number | 'i')[]; hint: string }[] = [
  { name: 'Noradrenalin', values: [3, 2, 2, 0, 0, 0], hint: 'Mittel der Wahl bei Vasoplegie' },
  { name: 'Adrenalin', values: [3, 2, 3, 3, 0, 0], hint: 'Anaphylaxie, Reanimation' },
  { name: 'Dobutamin', values: [1, 0, 3, 2, 0, 0], hint: 'Inotropikum bei Normovolämie' },
  { name: 'Dopamin', values: [2, 1, 2, 1, 2, 0], hint: 'dosisabhängig DA₁ → β → α' },
  { name: 'Isoprenalin', values: [0, 0, 3, 3, 0, 0], hint: 'Bradykardie, AV-Block' },
  { name: 'Phenylephrin', values: [3, 1, 0, 0, 0, 0], hint: 'Hypotonie unter Spinalanästhesie' },
  { name: 'Ephedrin', values: ['i', 'i', 'i', 'i', 0, 0], hint: 'setzt Noradrenalin frei, Tachyphylaxie' },
  { name: 'Cafedrin/Theodrenalin', values: ['i', 0, 2, 1, 0, 0], hint: 'venöse Konstriktion, Geburtshilfe' },
  { name: 'Vasopressin', values: [0, 0, 0, 0, 0, 3], hint: '0,01–0,04 IE/min bei Vasoplegie' },
]

export default function RezeptorprofilMatrix(props: FigureProps) {
  const left = 170
  const top = 50
  const colW = 46
  const rowH = 34
  const r = (v: number) => 3 + (v / 3) * 9

  return (
    <Figure title="Rezeptorprofile der Vasopressoren und Inotropika" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Matrix der Rezeptorwirkstärken von Vasopressoren und Inotropika">
        {COLS.map((c, i) => (
          <text key={c.label} x={left + i * colW} y={top - 14} textAnchor="middle" className="fig-label" style={{ fill: c.color }}>
            {c.label}
          </text>
        ))}
        {ROWS.map((row, j) => {
          const y = top + j * rowH
          return (
            <g key={row.name}>
              <text x="0" y={y + 4} className="fig-label">
                {row.name}
              </text>
              <line x1={left - colW / 2} x2={left + (COLS.length - 0.5) * colW} y1={y + rowH / 2 - 3} y2={y + rowH / 2 - 3} className="grid" />
              {row.values.map((v, i) => {
                const x = left + i * colW
                if (v === 'i')
                  return (
                    <text key={i} x={x} y={y + 5} textAnchor="middle" className="fig-note">
                      (i)
                    </text>
                  )
                if (v === 0)
                  return (
                    <text key={i} x={x} y={y + 5} textAnchor="middle" className="fig-note">
                      –
                    </text>
                  )
                return <circle key={i} cx={x} cy={y} r={r(v)} fill={COLS[i].color} opacity="0.85" />
              })}
              <text x={left + COLS.length * colW - 8} y={y + 4} className="fig-note">
                {row.hint}
              </text>
            </g>
          )
        })}
        <text x="0" y={H - 10} className="fig-note">
          Punktgröße: Wirkstärke 1 bis 3 · (i) indirekt über Freisetzung von Noradrenalin · – keine klinisch relevante Wirkung
        </text>
      </svg>
    </Figure>
  )
}
