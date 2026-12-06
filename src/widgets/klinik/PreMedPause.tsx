import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Präoperative Pausen der Dauermedikation in Tagen vor dem Eingriff (nach
 * DGAI/DGCH/DGIM 2024). Spannweiten sind hell, der Regelwert kräftig
 * dargestellt. Rechts die Substanzen, die fortgeführt werden.
 */

const W = 800
const H = 430
const PAD = { l: 214, r: 235, t: 30, b: 40 }
const MAX = 8

type Row = { name: string; from: number; to: number; note: string; group: 'kreislauf' | 'stoffwechsel' | 'gerinnung' | 'psyche' }
const ROWS: Row[] = [
  { name: 'ACE-Hemmer / ARB (Hypertonie)', from: 0.5, to: 0.5, note: 'OP-Morgen', group: 'kreislauf' },
  { name: 'Diuretika', from: 0.5, to: 0.5, note: 'OP-Tag (kann)', group: 'kreislauf' },
  { name: 'Sulfonylharnstoffe, Glinide', from: 0.5, to: 0.5, note: 'OP-Tag', group: 'stoffwechsel' },
  { name: 'GLP-1-RA, täglich', from: 0.5, to: 0.5, note: 'OP-Tag', group: 'stoffwechsel' },
  { name: 'GLP-1-RA, wöchentlich', from: 7, to: 7, note: '1 Woche', group: 'stoffwechsel' },
  { name: 'Metformin (Hochrisiko-OP)', from: 2, to: 2, note: '48 h', group: 'stoffwechsel' },
  { name: 'SGLT-2-Hemmer', from: 1, to: 3, note: '24–72 h', group: 'stoffwechsel' },
  { name: 'Lithium', from: 3, to: 3, note: '72 h', group: 'psyche' },
  { name: 'ASS (hohes Blutungsrisiko)', from: 7, to: 7, note: '7 d', group: 'gerinnung' },
  { name: 'Ticagrelor', from: 3, to: 5, note: '3–5 d', group: 'gerinnung' },
  { name: 'Clopidogrel', from: 5, to: 5, note: '5 d', group: 'gerinnung' },
  { name: 'Prasugrel', from: 7, to: 7, note: '7 d', group: 'gerinnung' },
  { name: 'DOAK', from: 1, to: 4, note: '24–96 h', group: 'gerinnung' },
  { name: 'Phenprocoumon (INR < 1,5)', from: 5, to: 8, note: '5–8 d', group: 'gerinnung' },
]
const COLOR: Record<Row['group'], string> = {
  kreislauf: 'var(--fig-ven)',
  stoffwechsel: 'var(--fig-cond)',
  gerinnung: 'var(--fig-art)',
  psyche: 'var(--fig-line)',
}
const CONTINUE = ['Betablocker', 'Calciumantagonisten', 'Statine', 'Antikonvulsiva', 'L-Dopa, Parkinsonmittel', 'Kortikosteroide', 'Opioide, Buprenorphin', 'Substitution (Methadon)', 'SSRI, Neuroleptika', 'DPP-4-Hemmer, Glitazone', 'Basalinsulin (ggf. ↓)']

export default function PreMedPause(props: FigureProps) {
  const pw = W - PAD.l - PAD.r
  const rh = (H - PAD.t - PAD.b) / ROWS.length
  const x = (d: number) => PAD.l + (d / MAX) * pw
  return (
    <Figure title="Präoperative Pausen der Dauermedikation" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Balken der präoperativen Medikamentenpausen in Tagen">
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((d) => (
          <g key={d}>
            <line x1={x(d)} x2={x(d)} y1={PAD.t - 6} y2={H - PAD.b} className="grid" />
            <text x={x(d)} y={H - PAD.b + 16} textAnchor="middle" className="tick">
              {d}
            </text>
          </g>
        ))}
        <text x={PAD.l + pw / 2} y={H - 6} textAnchor="middle" className="axis-label">
          letzte Einnahme vor der Operation [Tage]
        </text>
        <text x={PAD.l} y={PAD.t - 12} className="fig-note">
          Operation
        </text>
        {ROWS.map((r, i) => {
          const y = PAD.t + i * rh + rh / 2
          return (
            <g key={r.name}>
              <text x={PAD.l - 8} y={y + 4} textAnchor="end" className="fig-label">
                {r.name}
              </text>
              {r.to > r.from && <rect x={x(0)} y={y - 7} width={x(r.to) - x(0)} height={14} rx="3" fill={COLOR[r.group]} opacity="0.3" />}
              <rect x={x(0)} y={y - 7} width={x(r.from) - x(0)} height={14} rx="3" fill={COLOR[r.group]} opacity="0.85" />
              <text x={x(r.to) + 6} y={y + 4} className="fig-note">
                {r.note}
              </text>
            </g>
          )
        })}
        <rect x={W - PAD.r + 56} y={PAD.t - 6} width={PAD.r - 66} height={H - PAD.t - PAD.b + 6} rx="8" fill="var(--fig-fill)" stroke="var(--border)" />
        <text x={W - PAD.r + 68} y={PAD.t + 14} className="fig-label">
          fortführen
        </text>
        {CONTINUE.map((c, i) => (
          <text key={c} x={W - PAD.r + 68} y={PAD.t + 38 + i * 27} className="fig-note">
            {c}
          </text>
        ))}
      </svg>
    </Figure>
  )
}
