import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { CLAMP_EFFECTS, type ClampLevel } from './models/cs'

/**
 * Hämodynamik der Aortenklemmung: Je höher die Klemme, desto stärker steigen
 * Nachlast und Füllung und desto häufiger treten Ischämiezeichen auf.
 */

const W = 760
const H = 352
const LEVELS: { k: ClampLevel; label: string; y: number }[] = [
  { k: 'supracoeliakal', label: 'supracoeliakal', y: 78 },
  { k: 'suprarenal', label: 'suprarenal, infracoeliakal', y: 152 },
  { k: 'infrarenal', label: 'infrarenal', y: 222 },
]
const METRICS: { k: keyof (typeof CLAMP_EFFECTS)['infrarenal']; label: string }[] = [
  { k: 'map', label: 'MAP' },
  { k: 'pcwp', label: 'PCWP' },
  { k: 'edArea', label: 'enddiast. Fläche' },
  { k: 'ef', label: 'Ejektionsfraktion' },
  { k: 'wallMotion', label: 'neue Wandbewegungsstör.*' },
]

export default function CsAorticClamp(props: FigureProps) {
  const [level, setLevel] = useState<ClampLevel>('infrarenal')
  const e = CLAMP_EFFECTS[level]
  const ly = LEVELS.find((l) => l.k === level)!.y
  const bx0 = 380
  const zero = 500
  const scale = 1.4 // px pro Prozent
  return (
    <Figure title="Hämodynamische Folgen der Aortenklemmung" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Aortenklemmung ${level}: MAP plus ${e.map} Prozent, Ejektionsfraktion ${e.ef} Prozent`}>
        {/* Aorta */}
        <path d="M120 20 L120 280 L90 318 M120 280 L150 318" fill="none" stroke="var(--fig-art)" strokeWidth="18" strokeLinecap="round" opacity="0.5" />
        {[
          { y: 100, l: 'Truncus coeliacus' },
          { y: 124, l: 'A. mesenterica sup.' },
          { y: 176, l: 'Aa. renales' },
        ].map((b) => (
          <g key={b.l}>
            <line x1="128" x2="188" y1={b.y} y2={b.y} stroke="var(--fig-art)" strokeWidth="5" opacity="0.45" />
            {b.l === 'Aa. renales' && <line x1="112" x2="52" y1={b.y} y2={b.y} stroke="var(--fig-art)" strokeWidth="5" opacity="0.45" />}
            <text x="194" y={b.y + 4} className="fig-note">{b.l}</text>
          </g>
        ))}
        <rect x="96" y={ly - 5} width="48" height="10" rx="3" fill="var(--fig-line)" />
        <rect x="108" y={ly + 6} width="24" height={290 - ly} fill="var(--fig-ven)" opacity="0.18" />
        <text x="20" y="300" className="fig-note">blau: minderperfundiert</text>

        {/* Balken */}
        <text x={bx0} y="22" className="fig-label">Änderung gegenüber vor dem Klemmen [%]</text>
        <line x1={zero} x2={zero} y1="34" y2="270" className="fig-line" />
        {METRICS.map((m, i) => {
          const v = e[m.k]
          const y = 46 + i * 44
          const w = Math.abs(v) * scale
          return (
            <g key={m.k}>
              <text x={zero - 120} y={y + 4} className="fig-label">{m.label}</text>
              <rect x={v >= 0 ? zero : zero - w} y={y + 10} width={Math.max(w, 1)} height="18" fill={v >= 0 ? 'var(--fig-art)' : 'var(--fig-ven)'} opacity="0.8" />
              <text x={v >= 0 ? zero + w + 6 : zero - w - 6} y={y + 23} textAnchor={v >= 0 ? 'start' : 'end'} className="fig-value">
                {v > 0 ? '+' : ''}{v}
              </text>
            </g>
          )
        })}
        <text x={bx0 - 60} y="300" className="fig-note">* Anteil der Patienten mit neuen Wandbewegungsstörungen im TEE</text>
        <text x={bx0 - 60} y="316" className="fig-note">Werte gerundet nach Roizen et al. 1984 (Aortenrekonstruktion),</text>
        <text x={bx0 - 60} y="332" className="fig-note">Morgan &amp; Mikhail, Kap. 22</text>
      </svg>
      <div className="segmented">
        {LEVELS.map((l) => (
          <button key={l.k} className={l.k === level ? 'is-active' : ''} onClick={() => setLevel(l.k)}>
            {l.label}
          </button>
        ))}
      </div>
    </Figure>
  )
}
