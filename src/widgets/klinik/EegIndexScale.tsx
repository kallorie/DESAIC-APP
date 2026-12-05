import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Skalen prozessierter EEG-Indizes (BIS, Narcotrend, PSI) mit Zielbereich für die
 * Allgemeinanästhesie und typischen Fehlerquellen.
 */

const W = 680
const H = 330
const L = 110
const R = 24
const PW = W - L - R

const x = (v: number) => L + ((100 - v) / 100) * PW

const BIS_ZONES = [
  { from: 100, to: 80, label: 'wach', fill: 'var(--fig-fill)' },
  { from: 80, to: 60, label: 'Sedierung', fill: 'color-mix(in srgb, var(--fig-ven) 25%, var(--fig-fill))' },
  { from: 60, to: 40, label: 'Allgemeinanästhesie', fill: 'color-mix(in srgb, var(--fig-ven) 60%, var(--fig-fill))' },
  { from: 40, to: 20, label: 'tiefe Hypnose', fill: 'color-mix(in srgb, var(--fig-art) 45%, var(--fig-fill))' },
  { from: 20, to: 0, label: 'Burst Suppression', fill: 'color-mix(in srgb, var(--fig-art) 80%, var(--fig-fill))' },
]

const NARCOTREND = [
  { from: 100, to: 95, label: 'A' },
  { from: 94, to: 80, label: 'B' },
  { from: 79, to: 65, label: 'C' },
  { from: 64, to: 37, label: 'D' },
  { from: 36, to: 13, label: 'E' },
  { from: 12, to: 0, label: 'F' },
]

export default function EegIndexScale(props: FigureProps) {
  return (
    <Figure title="Prozessierte EEG-Indizes" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Skalen von BIS, Narcotrend und PSI mit Fehlerquellen">
        {/* BIS */}
        <text x={8} y={50} className="fig-label">
          BIS
        </text>
        {BIS_ZONES.map((z) => (
          <g key={z.label}>
            <rect x={x(z.from)} y={30} width={x(z.to) - x(z.from)} height={34} style={{ fill: z.fill }} stroke="var(--surface)" />
            <text x={(x(z.from) + x(z.to)) / 2} y={51} textAnchor="middle" className="fig-note" style={{ fill: 'var(--text)' }}>
              {z.label}
            </text>
          </g>
        ))}
        {[100, 80, 60, 40, 20, 0].map((v) => (
          <text key={v} x={x(v)} y={24} textAnchor="middle" className="tick">
            {v}
          </text>
        ))}
        <rect x={x(60)} y={27} width={x(40) - x(60)} height={40} fill="none" stroke="var(--fig-art)" strokeWidth="2" />

        {/* Narcotrend */}
        <text x={8} y={98} className="fig-label">
          Narcotrend
        </text>
        {NARCOTREND.map((n) => (
          <g key={n.label}>
            <rect x={x(n.from)} y={80} width={x(n.to) - x(n.from)} height={26} fill="var(--fig-fill)" stroke="var(--fig-line)" strokeWidth="0.6" />
            <text x={(x(n.from) + x(n.to)) / 2} y={97} textAnchor="middle" className="fig-label">
              {n.label}
            </text>
          </g>
        ))}
        <text x={x(64)} y={120} className="fig-note">
          Empfohlen für die Allgemeinanästhesie: Stadium D bis frühes E
        </text>

        {/* PSI */}
        <text x={8} y={150} className="fig-label">
          PSI (SedLine)
        </text>
        <rect x={x(100)} y={134} width={PW} height={24} fill="var(--fig-fill)" stroke="var(--fig-line)" strokeWidth="0.6" />
        <rect x={x(50)} y={134} width={x(25) - x(50)} height={24} fill="color-mix(in srgb, var(--fig-ven) 60%, var(--fig-fill))" />
        <text x={(x(50) + x(25)) / 2} y={150} textAnchor="middle" className="fig-note" style={{ fill: 'var(--text)' }}>
          25–50
        </text>

        {/* Fehlerquellen */}
        <text x={8} y={196} className="fig-label">
          Fehlerquellen
        </text>
        <g>
          <rect x={L} y={182} width={PW / 2 - 8} height={130} rx="6" fill="none" stroke="var(--fig-art)" />
          <text x={L + 10} y={200} className="fig-label" style={{ fill: 'var(--fig-art)' }}>
            Index falsch hoch
          </text>
          {['EMG-Aktivität (Mimik, Shivering)', 'Ketamin, Lachgas (Beta-Gamma)', 'Elektrische Störquellen, Schrittmacher', 'Arousal durch Nozizeption', 'Kinder unter 1 Jahr: Algorithmus unpassend'].map(
            (t, i) => (
              <text key={t} x={L + 12} y={220 + i * 18} className="fig-note" style={{ fill: 'var(--text)' }}>
                · {t}
              </text>
            ),
          )}
        </g>
        <g>
          <rect x={L + PW / 2 + 8} y={182} width={PW / 2 - 8} height={130} rx="6" fill="none" stroke="var(--fig-ven)" />
          <text x={L + PW / 2 + 18} y={200} className="fig-label" style={{ fill: 'var(--fig-ven)' }}>
            Index falsch niedrig
          </text>
          {['Dexmedetomidin, hohe Opioiddosen', 'Hypothermie, Hypoglykämie', 'Zerebrale Minderperfusion, Hypoxämie', 'Hohes Alter, Demenz', 'Muskelrelaxierung bei wacher Person'].map((t, i) => (
            <text key={t} x={L + PW / 2 + 20} y={220 + i * 18} className="fig-note" style={{ fill: 'var(--text)' }}>
              · {t}
            </text>
          ))}
        </g>
      </svg>
    </Figure>
  )
}
