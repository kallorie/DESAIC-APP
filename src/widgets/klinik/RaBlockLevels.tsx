import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { segmentName } from './ra'

/**
 * Differenzialblockade: Die Sympathikusblockade reicht bei der
 * Spinalanästhesie zwei bis vier Segmente über die sensible Grenze, die
 * motorische Blockade bleibt ein bis vier Segmente darunter.
 */

const W = 640
const H = 380
const TOP = 34
const ROW = 12
/** C3 (−5) bis S5 (22). */
const FIRST = -5
const LAST = 22
const y = (s: number) => TOP + (s - FIRST) * ROW

type Kind = 'spinal' | 'epidural'

export default function RaBlockLevels(props: FigureProps) {
  const [sensory, setSensory] = useState(6)
  const [kind, setKind] = useState<Kind>('spinal')

  const symp = Math.max(FIRST, sensory - (kind === 'spinal' ? 3 : 1))
  const motor = Math.min(LAST, sensory + (kind === 'spinal' ? 3 : 5))
  const sympEnd = 14 // präganglionäre Fasern bis L2

  const cols = [
    { x: 220, label: 'sympathisch', from: symp, to: Math.min(sympEnd, LAST), color: 'var(--fig-art)' },
    { x: 300, label: 'sensibel', from: sensory, to: LAST, color: 'var(--fig-cond)' },
    { x: 380, label: 'motorisch', from: motor, to: LAST, color: 'var(--fig-ven)' },
  ]

  const effects: string[] = []
  if (symp <= 4) effects.push('Nn. accelerantes (Th1–Th4) blockiert: Bradykardie, fehlende Gegenregulation')
  if (symp <= 5) effects.push('Splanchnikusgebiet (Th5–L1) vollständig blockiert: venöses Pooling, deutliche Hypotonie')
  else if (symp <= 10) effects.push('Splanchnikusgebiet teilweise blockiert: Vasodilatation, moderate Hypotonie')
  if (sensory <= 0) effects.push('Hohe Blockade: Dyspnoe durch Ausfall der Interkostalmuskulatur, Parästhesien der Hände')
  if (sensory <= -2) effects.push('Annäherung an C3–C5: Zwerchfellparese droht (totale Spinalanästhesie)')
  if (effects.length === 0) effects.push('Geringe hämodynamische Wirkung; kompensatorische Vasokonstriktion oberhalb der Blockade')

  return (
    <Figure title="Differenzialblockade" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Sensible Blockade bis ${segmentName(sensory)}, Sympathikus bis ${segmentName(symp)}, Motorik bis ${segmentName(motor)}`}>
        {Array.from({ length: LAST - FIRST + 1 }, (_, i) => i + FIRST).map((s) => (
          <g key={s}>
            <line x1={150} x2={440} y1={y(s) + ROW / 2} y2={y(s) + ROW / 2} stroke="var(--border)" strokeWidth="0.6" />
            {(s % 2 === 0 || s === FIRST) && (
              <text x={212} y={y(s) + 4} textAnchor="end" className="tick" style={{ fontSize: 10 }}>
                {segmentName(s)}
              </text>
            )}
          </g>
        ))}
        {/* Herzsympathikus und Splanchnikus markieren */}
        <rect x={150} y={y(1) - ROW / 2} width={14} height={ROW * 4} fill="var(--fig-art)" opacity="0.35" />
        <rect x={164} y={y(5) - ROW / 2} width={10} height={ROW * 9} fill="var(--fig-art)" opacity="0.18" />
        <text x={146} y={y(2) + 6} textAnchor="end" className="fig-note">
          Herz Th1–4
        </text>
        <text x={146} y={y(9)} textAnchor="end" className="fig-note">
          Splanchnikus Th5–L1
        </text>
        <text x={146} y={y(-4) + 4} textAnchor="end" className="fig-note">
          N. phrenicus C3–5
        </text>

        {cols.map((c) => (
          <g key={c.label}>
            <text x={c.x + 20} y={TOP - 14} textAnchor="middle" className="fig-label">
              {c.label}
            </text>
            {c.from <= c.to && (
              <rect x={c.x} y={y(c.from) - ROW / 2} width={40} height={(c.to - c.from + 1) * ROW} fill={c.color} opacity="0.6" />
            )}
            <text x={c.x + 46} y={y(c.from) + 4} className="fig-value">
              {segmentName(c.from)}
            </text>
          </g>
        ))}
        <text x={220 + 20} y={y(sympEnd) + 22} textAnchor="middle" className="fig-note">
          bis L2
        </text>
        {(() => {
          let cy = TOP + 6
          return effects.map((e) => {
            const lines = wrap(e, 24)
            const y0 = cy
            cy += lines.length * 13 + 12
            return (
              <text key={e} x={496} y={y0} className="fig-note" style={{ fontSize: 10.5 }}>
                {lines.map((line, j) => (
                  <tspan key={j} x={496} dy={j === 0 ? 0 : 13}>
                    {line}
                  </tspan>
                ))}
              </text>
            )
          })
        })()}
      </svg>
      <div className="controls">
        <Slider label="Sensible Blockadegrenze" value={-sensory} min={-14} max={2} step={1} format={(v) => segmentName(-v)} onChange={(v) => setSensory(-v)} />
        <div className="row">
          <button className={`btn small ${kind === 'spinal' ? '' : 'secondary'}`} onClick={() => setKind('spinal')}>
            Spinalanästhesie
          </button>
          <button className={`btn small ${kind === 'epidural' ? '' : 'secondary'}`} onClick={() => setKind('epidural')}>
            Epiduralanästhesie
          </button>
        </div>
      </div>
    </Figure>
  )
}

function wrap(text: string, max: number) {
  const out: string[] = []
  let line = ''
  for (const w of text.split(' ')) {
    if ((line + ' ' + w).trim().length > max && line) {
      out.push(line)
      line = w
    } else line = (line + ' ' + w).trim()
  }
  if (line) out.push(line)
  return out
}
