import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Wirkung auf das Zentralnervensystem: Entkopplung von Stoffwechsel und
 * Durchblutung über der Dosis, mit den EEG-Stufen als Band darunter.
 */

const W = 640
const H = 430
const PAD = { l: 60, r: 150, t: 24, b: 170 }
const MAC_MAX = 2

const de = (v: number, d = 0) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

/** Relativer zerebraler Sauerstoffverbrauch über der Dosis. */
const cmro2 = (mac: number) => Math.max(0.3, 1 - 0.3 * mac)
/** Relative Hirndurchblutung: Vasodilatation überwiegt ab etwa 1 MAC. */
const cbf = (mac: number) => 1 + 0.45 * Math.max(0, mac - 0.5) ** 1.3 - 0.1 * mac

const STUFEN: { von: number; bis: number; text: string; farbe: string }[] = [
  { von: 0, bis: 0.4, text: 'Amplitude und Frequenz nehmen zu', farbe: 'var(--fig-tissue)' },
  { von: 0.4, bis: 1, text: 'Verlagerung nach frontal, Bewusstlosigkeit', farbe: 'var(--fig-cond)' },
  { von: 1, bis: 1.5, text: 'Frequenzen fallen, δ-Wellen', farbe: 'var(--fig-ven)' },
  { von: 1.5, bis: 2, text: 'Burst-Suppression bis isoelektrisch', farbe: 'var(--fig-art)' },
]

export default function VolatileZns(props: FigureProps) {
  const x = (mac: number) => PAD.l + (mac / MAC_MAX) * (W - PAD.l - PAD.r)
  const y = (rel: number) => H - PAD.b - ((rel - 0.3) / (1.9 - 0.3)) * (H - PAD.t - PAD.b)

  const pfad = (f: (m: number) => number) => {
    let d = ''
    for (let m = 0; m <= MAC_MAX; m += 0.05) d += `${m === 0 ? 'M' : 'L'}${x(m).toFixed(1)},${y(f(m)).toFixed(1)}`
    return d
  }

  return (
    <Figure title="Stoffwechsel, Durchblutung und EEG" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Zerebraler Sauerstoffverbrauch und Hirndurchblutung über der Dosis, darunter die EEG-Stufen">
        {[0.5, 1, 1.5].map((r) => (
          <g key={r}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(r)} y2={y(r)} className="grid" />
            <text x={PAD.l - 8} y={y(r) + 4} textAnchor="end" className="tick">
              {de(r * 100)} %
            </text>
          </g>
        ))}
        {[0, 0.5, 1, 1.5, 2].map((m) => (
          <g key={m}>
            <line x1={x(m)} x2={x(m)} y1={PAD.t} y2={H - PAD.b} className="grid" />
            <text x={x(m)} y={H - PAD.b + 16} textAnchor="middle" className="tick">
              {m.toLocaleString('de-DE')}
            </text>
          </g>
        ))}
        <text x={PAD.l + (W - PAD.l - PAD.r) / 2} y={H - PAD.b + 36} textAnchor="middle" className="axis-label">
          Dosis [MAC]
        </text>

        <path d={pfad(cbf)} className="fig-art" />
        <path d={pfad(cmro2)} className="fig-ven" />
        <text x={W - PAD.r + 8} y={y(cbf(MAC_MAX)) + 4} className="fig-label" style={{ fill: 'var(--fig-art)' }}>
          Hirndurchblutung
        </text>
        <text x={W - PAD.r + 8} y={y(cbf(MAC_MAX)) + 18} className="fig-note">
          Vasodilatation, ICP-Anstieg
        </text>
        <text x={W - PAD.r + 8} y={y(cmro2(MAC_MAX)) + 4} className="fig-label" style={{ fill: 'var(--fig-ven)' }}>
          O₂-Verbrauch
        </text>
        <text x={W - PAD.r + 8} y={y(cmro2(MAC_MAX)) + 18} className="fig-note">
          Stoffwechsel sinkt
        </text>

        {/* Band der EEG-Stufen */}
        {STUFEN.map((s) => (
          <g key={s.von}>
            <rect x={x(s.von)} y={H - PAD.b + 52} width={x(s.bis) - x(s.von)} height={22} fill={s.farbe} opacity={0.75} />
            <text x={(x(s.von) + x(s.bis)) / 2} y={H - PAD.b + 67} textAnchor="middle" className="fig-note">
              {s.von.toLocaleString('de-DE')}–{s.bis.toLocaleString('de-DE')}
            </text>
          </g>
        ))}
        <text x={W - PAD.r + 8} y={H - PAD.b + 67} className="fig-note">
          EEG
        </text>
        {STUFEN.map((s, i) => (
          <text key={`t${s.von}`} x={PAD.l} y={H - PAD.b + 96 + i * 15} className="fig-note">
            {s.von.toLocaleString('de-DE')}–{s.bis.toLocaleString('de-DE')} MAC: {s.text}
          </text>
        ))}
      </svg>
    </Figure>
  )
}
