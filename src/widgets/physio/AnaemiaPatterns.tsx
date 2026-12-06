import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { ANAEMIA_PATTERNS } from './models/haemostase'

/**
 * Die Differenzialdiagnose der Anämie läuft über drei Größen: Zellgröße,
 * Eisenstatus und Retikulozyten. Die Matrix zeigt sie nebeneinander.
 */

const W = 700
const ROW = 46
const P = { l: 182, t: 76 }
const COLS = [
  { id: 'mcv', label: 'MCV', x: 330 },
  { id: 'ferritin', label: 'Ferritin', x: 424 },
  { id: 'tsat', label: 'Transferrinsättigung', x: 524 },
  { id: 'retis', label: 'Retikulozyten', x: 632 },
]
const H = P.t + ANAEMIA_PATTERNS.length * ROW + 74

const TONE: Record<string, string> = {
  mikrozytär: 'var(--fig-art)',
  normozytär: 'var(--fig-line)',
  makrozytär: 'var(--violet)',
}

/** Text auf Zeilen umbrechen, ohne Wörter zu zerschneiden. */
function wrap(text: string, max: number): string[] {
  const lines: string[] = []
  let line = ''
  for (const word of text.split(' ')) {
    if (line && (line + ' ' + word).length > max) {
      lines.push(line)
      line = word
    } else {
      line = line ? line + ' ' + word : word
    }
  }
  if (line) lines.push(line)
  return lines
}

export default function AnaemiaPatterns(props: FigureProps) {
  const [sel, setSel] = useState('eisenmangel')
  const current = ANAEMIA_PATTERNS.find((p) => p.id === sel)!

  return (
    <Figure title="Anämieformen im Labormuster" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Labormuster der häufigen Anämieformen">
        <text x={16} y={26} className="fig-label">
          Labormuster der häufigen Anämieformen
        </text>
        <text x={16} y={46} className="fig-note">
          Die Farbe der ersten Spalte steht für die Zellgröße.
        </text>
        {COLS.map((c) => (
          <text key={c.id} x={c.x} y={P.t - 14} textAnchor="middle" className="fig-label">
            {c.label}
          </text>
        ))}
        {ANAEMIA_PATTERNS.map((p, i) => {
          const y = P.t + i * ROW
          const active = p.id === sel
          const values: Record<string, string> = {
            mcv: p.mcv,
            ferritin: p.ferritin,
            tsat: p.transferrinSaturation,
            retis: p.retikulozyten,
          }
          return (
            <g key={p.id} onClick={() => setSel(p.id)} style={{ cursor: 'pointer' }}>
              <rect
                x={14}
                y={y}
                width={W - 28}
                height={ROW - 6}
                rx={4}
                fill={active ? 'var(--brand-soft)' : 'var(--fig-fill)'}
                stroke={active ? 'var(--brand)' : 'var(--fig-line)'}
                strokeWidth={active ? 1.3 : 0.6}
              />
              <rect x={14} y={y} width={5} height={ROW - 6} rx={2} style={{ fill: TONE[p.mcv] }} />
              <text x={30} y={y + 25} className="fig-label">
                {p.label}
              </text>
              {COLS.map((c) => (
                <text key={c.id} x={c.x} y={y + 25} textAnchor="middle" className="fig-note">
                  {values[c.id]}
                </text>
              ))}
            </g>
          )
        })}
        {wrap(current.hinweis, 104).map((line, i) => (
          <text key={line} x={16} y={H - 44 + i * 16} className="fig-note">
            {i === 0 ? `${current.label}: ${line}` : line}
          </text>
        ))}
      </svg>

      <div className="controls">
        <div className="segmented">
          {ANAEMIA_PATTERNS.map((p) => (
            <button key={p.id} type="button" className={p.id === sel ? 'is-active' : ''} onClick={() => setSel(p.id)}>
              {p.label}
            </button>
          ))}
        </div>
        <p className="fig-note">
          Der Eisenmangel ist die einzige Form, die sich präoperativ in wenigen Wochen beheben lässt, und zugleich die
          häufigste. Bei einer Entzündung ist das Ferritin als Akutphaseprotein unbrauchbar; dann entscheidet die
          Transferrinsättigung.
        </p>
      </div>
    </Figure>
  )
}
