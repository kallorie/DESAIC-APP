import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { de } from './lib/scale'
import { EXTRACTION_DRUGS } from './models/leber'

/**
 * Die hepatische Extraktionsrate ordnet Medikamente in zwei Gruppen. Hoch
 * extrahierte Stoffe sind flusslimitiert und reagieren auf Herzzeitvolumen und
 * First-Pass-Effekt; niedrig extrahierte sind kapazitätslimitiert und
 * reagieren auf Enzyminduktion, Hemmung und Proteinbindung.
 */

const W = 700
const H = 340
const BAR_X = 150
const BAR_W = 420
const ROW_H = 26
const TOP = 70

function color(typ: string) {
  return typ === 'hoch' ? 'var(--fig-art)' : typ === 'niedrig' ? 'var(--fig-ven)' : 'var(--warn)'
}

export default function HepaticDrugs(props: FigureProps) {
  const [sel, setSel] = useState<number | null>(null)

  return (
    <Figure title="Medikamente nach hepatischer Extraktionsrate" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Extraktionsraten verschiedener Medikamente">
        <text x={16} y={26} className="fig-label">
          Extraktionsrate und was die Clearance bestimmt
        </text>

        {/* Schwellenlinien */}
        {[0.3, 0.7].map((v) => (
          <g key={v}>
            <line x1={BAR_X + BAR_W * v} y1={TOP - 14} x2={BAR_X + BAR_W * v} y2={TOP + EXTRACTION_DRUGS.length * ROW_H} stroke="var(--fig-line)" strokeWidth={0.8} strokeDasharray="4 4" />
            <text x={BAR_X + BAR_W * v} y={TOP - 20} textAnchor="middle" className="tick">
              {de(v, 1)}
            </text>
          </g>
        ))}
        <text x={BAR_X} y={TOP - 20} className="tick">
          0
        </text>
        <text x={BAR_X + BAR_W} y={TOP - 20} textAnchor="end" className="tick">
          1
        </text>

        {EXTRACTION_DRUGS.map((d, i) => {
          const y = TOP + i * ROW_H
          const on = sel === i
          return (
            <g key={d.name} onClick={() => setSel(on ? null : i)} style={{ cursor: 'pointer' }}>
              <rect x={16} y={y - ROW_H / 2} width={W - 32} height={ROW_H} fill={on ? 'var(--brand-soft)' : 'transparent'} rx={4} />
              <text x={BAR_X - 10} y={y + 4} textAnchor="end" className="fig-value">
                {d.name}
              </text>
              <line x1={BAR_X} y1={y} x2={BAR_X + BAR_W * d.e} y2={y} stroke={color(d.typ)} strokeWidth={on ? 7 : 5} strokeLinecap="round" opacity={0.85} />
              <circle cx={BAR_X + BAR_W * d.e} cy={y} r={on ? 6 : 4.5} style={{ fill: color(d.typ) }} />
              <text x={BAR_X + BAR_W * d.e + 12} y={y + 4} className="fig-note">
                {de(d.e, 2)}
              </text>
            </g>
          )
        })}

        {/* Spaltenköpfe für die drei Bereiche */}
        <text x={BAR_X + BAR_W * 0.15} y={TOP + EXTRACTION_DRUGS.length * ROW_H + 22} textAnchor="middle" className="fig-note" style={{ fill: 'var(--fig-ven)' }}>
          niedrig · Kapazität
        </text>
        <text x={BAR_X + BAR_W * 0.5} y={TOP + EXTRACTION_DRUGS.length * ROW_H + 22} textAnchor="middle" className="fig-note" style={{ fill: 'var(--warn)' }}>
          intermediär
        </text>
        <text x={BAR_X + BAR_W * 0.85} y={TOP + EXTRACTION_DRUGS.length * ROW_H + 22} textAnchor="middle" className="fig-note" style={{ fill: 'var(--fig-art)' }}>
          hoch · Fluss
        </text>
      </svg>

      <div className="controls">
        <p className="fig-note">
          {sel === null
            ? 'Ein Antippen hebt ein Medikament hervor. Hoch extrahierte Stoffe wie Propofol unterliegen einem starken First-Pass-Effekt; ihre Clearance fällt, wenn das Herzzeitvolumen sinkt.'
            : `${EXTRACTION_DRUGS[sel].name}: Extraktionsrate ${de(EXTRACTION_DRUGS[sel].e, 2)} (${EXTRACTION_DRUGS[sel].typ}). ${
                EXTRACTION_DRUGS[sel].typ === 'hoch'
                  ? 'Flusslimitiert: abhängig von Leberdurchblutung und Herzzeitvolumen, hoher First-Pass-Effekt.'
                  : EXTRACTION_DRUGS[sel].typ === 'niedrig'
                    ? 'Kapazitätslimitiert: abhängig von Enzymaktivität und freiem Anteil, empfindlich für Induktion und Hemmung.'
                    : 'Intermediär: sowohl Fluss als auch Enzymkapazität beeinflussen die Clearance.'
              }`}
        </p>
      </div>
    </Figure>
  )
}
