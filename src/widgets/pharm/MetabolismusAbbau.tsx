import Figure, { type FigureProps } from '../../components/Figure'
import { AGENTS } from './models/inhalation'

/**
 * Metabolismus und Abbauwege: Anteil der Biotransformation je Substanz, dazu die
 * Produkte aus Leber und Atemkalk mit ihrem Zielorgan.
 */

const W = 760
const H = 400
const PAD = { l: 92, t: 50 }
const BAR_W = 130
const SPALTE_LEBER = 300
const SPALTE_KALK = 560

interface Zeile {
  key: string
  leber: string
  kalk: string
  ziel: string
}

const ZEILEN: Zeile[] = [
  { key: 'hal', leber: 'Trifluoressigsäure, Bromid', kalk: 'BCDFE', ziel: 'Leber (Halothanhepatitis)' },
  { key: 'sevo', leber: 'Hexafluorisopropanol, Fluorid', kalk: 'Compound A', ziel: 'Niere (im Tierversuch)' },
  { key: 'iso', leber: 'Trifluoressigsäure, Fluorid', kalk: 'Kohlenmonoxid', ziel: 'Leber (Einzelfälle)' },
  { key: 'des', leber: 'Spuren Trifluoressigsäure', kalk: 'Kohlenmonoxid, am stärksten', ziel: 'CO-Intoxikation' },
  { key: 'n2o', leber: 'kein relevanter Abbau', kalk: 'keine Reaktion', ziel: 'Vitamin B₁₂, Knochenmark' },
]

const de = (v: number, d = 1) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

export default function MetabolismusAbbau(props: FigureProps) {
  const rowH = (H - PAD.t - 60) / ZEILEN.length
  const breite = (prozent: number) => Math.max(2, (Math.log10(prozent * 1000 + 1) / Math.log10(30001)) * BAR_W)

  return (
    <Figure title="Biotransformation und Abbau im Atemkalk" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Metabolisierungsraten der Inhalationsanästhetika und ihre Abbauprodukte">
        <text x={PAD.l} y={PAD.t - 26} className="fig-label">
          metabolisierter Anteil
        </text>
        <text x={SPALTE_LEBER} y={PAD.t - 26} className="fig-label">
          Produkte in der Leber
        </text>
        <text x={SPALTE_KALK} y={PAD.t - 26} className="fig-label">
          Produkte im Atemkalk
        </text>

        {ZEILEN.map((z, i) => {
          const a = AGENTS.find((x) => x.key === z.key)!
          const y = PAD.t + i * rowH + rowH / 2
          const w = breite(a.metabolisierung)
          return (
            <g key={z.key}>
              <text x={PAD.l - 10} y={y + 4} textAnchor="end" className="fig-label">
                {a.name}
              </text>
              <rect x={PAD.l} y={y - 10} width={w} height={20} rx={3} fill="var(--fig-art)" opacity={0.8} />
              <text x={PAD.l + w + 6} y={y + 4} className="fig-value">
                {a.metabolisierung < 0.01 ? de(a.metabolisierung, 3) : a.metabolisierung < 0.1 ? `< ${de(0.1, 1)}` : de(a.metabolisierung, a.metabolisierung < 1 ? 1 : 0)} %
              </text>
              <text x={SPALTE_LEBER} y={y} className="fig-note">
                {z.leber}
              </text>
              <text x={SPALTE_LEBER} y={y + 14} className="fig-note">
                Risiko: {z.ziel}
              </text>
              <text x={SPALTE_KALK} y={y + 4} className="fig-note">
                {z.kalk}
              </text>
            </g>
          )
        })}

        <line x1={28} x2={W - 20} y1={H - 54} y2={H - 54} className="grid" />
        <text x={28} y={H - 34} className="fig-note">
          Logarithmische Balkenachse. Kohlenmonoxid entsteht nur aus ausgetrocknetem Atemkalk, Compound A vor allem bei niedrigem Frischgasfluss.
        </text>
        <text x={28} y={H - 18} className="fig-note">
          Warnzeichen am Gerät: träger Anstieg der endtidalen Konzentration, Erwärmung und Verfärbung des Absorbers.
        </text>
      </svg>
    </Figure>
  )
}
