import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Verteilung in die Kompartimente: Anteil am Herzzeitvolumen gegen Anteil an der
 * Körpermasse, mit der Zeit bis zur halben Aufsättigung.
 */

const W = 660
const H = 320
const PAD = { l: 120, r: 160, t: 46, b: 44 }

interface Komp {
  name: string
  hzv: number
  masse: number
  zeit: string
  farbe: string
}

const KOMPARTIMENTE: Komp[] = [
  { name: 'gefäßreiche Organe', hzv: 75, masse: 10, zeit: 'Minuten', farbe: 'var(--fig-art)' },
  { name: 'Muskulatur, Haut', hzv: 18, masse: 50, zeit: 'bis zu 4 h', farbe: 'var(--fig-muscle)' },
  { name: 'Fettgewebe', hzv: 5, masse: 20, zeit: 'Stunden bis Tage', farbe: 'var(--fig-cond)' },
  { name: 'gefäßarme Gewebe', hzv: 2, masse: 20, zeit: 'kaum Aufnahme', farbe: 'var(--fig-tissue)' },
]

export default function GewebeKompartimente(props: FigureProps) {
  const plotW = W - PAD.l - PAD.r
  const rowH = (H - PAD.t - PAD.b) / KOMPARTIMENTE.length
  const breite = (prozent: number) => (prozent / 100) * (plotW / 2 - 12)

  return (
    <Figure title="Kompartimente der Verteilung" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Anteil der Gewebe am Herzzeitvolumen und an der Körpermasse">
        <text x={PAD.l + plotW / 4} y={PAD.t - 18} textAnchor="middle" className="fig-label">
          Anteil am Herzzeitvolumen
        </text>
        <text x={PAD.l + (3 * plotW) / 4} y={PAD.t - 18} textAnchor="middle" className="fig-label">
          Anteil an der Körpermasse
        </text>
        <line x1={PAD.l + plotW / 2} x2={PAD.l + plotW / 2} y1={PAD.t - 8} y2={H - PAD.b} className="grid" />

        {KOMPARTIMENTE.map((k, i) => {
          const y = PAD.t + i * rowH + rowH / 2
          const mitteL = PAD.l + plotW / 2 - 12
          const mitteR = PAD.l + plotW / 2 + 12
          return (
            <g key={k.name}>
              <text x={PAD.l - 12} y={y + 4} textAnchor="end" className="fig-label">
                {k.name}
              </text>
              <rect x={mitteL - breite(k.hzv)} y={y - 12} width={breite(k.hzv)} height={24} rx={3} fill={k.farbe} opacity={0.85} />
              <text x={mitteL - breite(k.hzv) - 6} y={y + 4} textAnchor="end" className="fig-value">
                {k.hzv} %
              </text>
              <rect x={mitteR} y={y - 12} width={breite(k.masse)} height={24} rx={3} fill={k.farbe} opacity={0.4} stroke={k.farbe} strokeWidth="1.2" />
              <text x={mitteR + breite(k.masse) + 6} y={y} className="fig-value">
                {k.masse} %
              </text>
              <text x={mitteR + breite(k.masse) + 6} y={y + 15} className="fig-note">
                halbe Aufsättigung: {k.zeit}
              </text>
            </g>
          )
        })}

        <text x={PAD.l - 12} y={H - 16} textAnchor="start" className="fig-note">
          Die gefäßreichen Organe bestimmen die Narkosetiefe, Muskel und Fett bestimmen das Aufwachen nach langer Narkose.
        </text>
      </svg>
    </Figure>
  )
}
