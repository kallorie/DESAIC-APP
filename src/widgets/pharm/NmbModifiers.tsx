import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { de } from './lib/pkScale'
import { NMB_MODIFIERS, clinicalDuration, drugById } from './models/relaxanzien'

/**
 * Was die Wirkung verlängert, und welche Substanz davon unberührt bleibt:
 * Die Hofmann-Elimination ist der Grund, warum Cisatracurium beim
 * Organversagen die sichere Wahl ist.
 */

const W = 690
const H = 320
const P = { l: 150, r: 40, t: 48 }
const ROW = 40
const MAX_MIN = 120

const SHOWN = ['rocuronium', 'vecuronium', 'cisatracurium'].map(drugById)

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

export default function NmbModifiers(props: FigureProps) {
  const [id, setId] = useState('niere')
  const modifier = NMB_MODIFIERS.find((m) => m.id === id)!
  const organUnabhaengig = (drugId: string) => drugId === 'cisatracurium' || drugId === 'atracurium'
  const applies = (drugId: string) => !(organUnabhaengig(drugId) && (id === 'niere' || id === 'leber'))

  const scale = (min: number) => (Math.min(min, MAX_MIN) / MAX_MIN) * (W - P.l - P.r)

  return (
    <Figure title="Was die Blockade verlängert" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Wirkdauer bei ${modifier.label}`}>
        <text x={P.l} y={26} className="fig-label">
          Klinische Wirkdauer bei {modifier.label}
        </text>
        {SHOWN.map((drug, i) => {
          const y = P.t + i * ROW
          const normal = clinicalDuration(drug)
          const slowed = applies(drug.id) ? clinicalDuration(drug, drug.intubation, modifier.slow) : normal
          return (
            <g key={drug.id}>
              <text x={P.l - 12} y={y + 16} textAnchor="end" className="fig-note">
                {drug.name}
              </text>
              <rect x={P.l} y={y} width={scale(slowed)} height={22} rx={3} fill="var(--fig-art)" opacity={0.3} />
              <rect x={P.l} y={y} width={scale(normal)} height={22} rx={3} fill="var(--fig-ven)" />
              <text x={P.l + scale(Math.max(slowed, normal)) + 10} y={y + 16} className="fig-value">
                {de(normal, 0)} → {de(slowed, 0)} min
              </text>
            </g>
          )
        })}

        <g transform={`translate(${P.l} ${P.t + SHOWN.length * ROW + 24})`}>
          <rect x={0} y={-10} width={14} height={12} fill="var(--fig-ven)" />
          <text x={20} className="fig-note">
            normal
          </text>
          <rect x={110} y={-10} width={14} height={12} fill="var(--fig-art)" opacity={0.3} />
          <text x={130} className="fig-note">
            unter dem genannten Einfluss
          </text>
        </g>

        <text x={P.l} y={H - 52} className="fig-label">
          betrifft: {modifier.affects}
        </text>
        {wrap(modifier.reason, 92).map((line, i) => (
          <text key={line} x={P.l} y={H - 30 + i * 18} className="fig-note">
            {line}
          </text>
        ))}
      </svg>

      <div className="controls">
        <div className="segmented">
          {NMB_MODIFIERS.map((m) => (
            <button key={m.id} type="button" className={m.id === id ? 'is-active' : ''} onClick={() => setId(m.id)}>
              {m.label}
            </button>
          ))}
        </div>
        <p className="fig-note">
          Cisatracurium und Atracurium zerfallen durch die Hofmann-Elimination unabhängig von Leber und Niere; bei Hypothermie
          und Azidose verlangsamt sich allerdings auch dieser Zerfall.
        </p>
      </div>
    </Figure>
  )
}
