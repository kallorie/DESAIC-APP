import Figure, { type FigureProps } from '../../components/Figure'
import { CRISIS } from './models/vegetativ'

/**
 * Bei fortbestehender Schwäche unter Cholinesterasehemmer-Therapie der
 * Myasthenia gravis grenzen die muskarinergen Begleitzeichen die cholinerge Krise
 * (Überdosierung) von der myasthenischen Krise (Unterdosierung) ab. Miosis,
 * Hypersalivation und Bradykardie sprechen für ein Zuviel an Acetylcholin.
 */

const W = 720
const H = 300
const COL_W = (W - 48) / 2

const PANELS = [
  { key: 'cholinerg', titel: 'Cholinerge Krise', accent: 'var(--bad)', data: CRISIS.cholinerg },
  { key: 'myasthen', titel: 'Myasthenische Krise', accent: 'var(--fig-ven)', data: CRISIS.myasthen },
] as const

function wrap(text: string, max: number): string[] {
  const words = text.split(' ')
  const lines: string[] = []
  let line = ''
  for (const w of words) {
    if ((line + ' ' + w).trim().length > max) {
      if (line) lines.push(line.trim())
      line = w
    } else {
      line = (line + ' ' + w).trim()
    }
  }
  if (line) lines.push(line.trim())
  return lines
}

export default function CholinergicCrisis(props: FigureProps) {
  return (
    <Figure title="Cholinerge und myasthenische Krise" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Abgrenzung cholinerge versus myasthenische Krise">
        {PANELS.map((p, i) => {
          const x = 16 + i * (COL_W + 16)
          const ursache = wrap(p.data.ursache, 38)
          const zeichen = wrap(p.data.zeichen, 38)
          return (
            <g key={p.key}>
              <rect x={x} y={16} width={COL_W} height={H - 40} rx={10} fill="var(--surface)" stroke={p.accent} strokeWidth={1.4} />
              <rect x={x} y={16} width={COL_W} height={34} rx={10} fill={p.accent} opacity={0.14} />
              <text x={x + 16} y={38} className="fig-value" style={{ fill: p.accent, fontSize: 14 }}>
                {p.titel}
              </text>
              <text x={x + 16} y={74} className="fig-value" style={{ fill: 'var(--text)', fontSize: 11.5 }}>
                Ursache
              </text>
              {ursache.map((l, j) => (
                <text key={j} x={x + 16} y={92 + j * 16} className="fig-note" style={{ fontSize: 11 }}>
                  {l}
                </text>
              ))}
              <text x={x + 16} y={92 + ursache.length * 16 + 14} className="fig-value" style={{ fill: 'var(--text)', fontSize: 11.5 }}>
                Zeichen
              </text>
              {zeichen.map((l, j) => (
                <text key={j} x={x + 16} y={92 + ursache.length * 16 + 32 + j * 16} className="fig-note" style={{ fontSize: 11 }}>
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
