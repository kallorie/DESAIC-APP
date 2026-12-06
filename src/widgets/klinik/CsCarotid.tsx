import Figure, { type FigureProps } from '../../components/Figure'

/**
 * Karotisendarteriektomie: Klemmphase und die Verfahren, mit denen eine
 * zerebrale Minderperfusion erkannt wird, im Vergleich von Regional- und
 * Allgemeinanästhesie.
 */

const W = 700
const H = 340

export default function CsCarotid(props: FigureProps) {
  return (
    <Figure title="Karotisendarteriektomie: Klemmphase und Neuromonitoring" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Schema der Karotisgabel mit Klemmen und Überwachungsverfahren der Hirnperfusion">
        {/* A. carotis communis und Gabel */}
        <path d="M120 320 L120 190 C120 160 100 140 80 100 L60 30" fill="none" stroke="var(--fig-art)" strokeWidth="16" strokeLinecap="round" opacity="0.5" />
        <path d="M120 190 C130 160 150 140 170 100 L190 30" fill="none" stroke="var(--fig-art)" strokeWidth="13" strokeLinecap="round" opacity="0.4" />
        <ellipse cx="104" cy="150" rx="9" ry="22" fill="var(--fig-cond)" opacity="0.8" />
        <text x="96" y="188" textAnchor="end" className="fig-note">Plaque</text>
        <text x="50" y="22" textAnchor="middle" className="fig-note">A. carotis interna</text>
        <text x="200" y="22" textAnchor="middle" className="fig-note">A. carotis externa</text>
        <text x="130" y="336" textAnchor="middle" className="fig-note">A. carotis communis</text>
        {[ [102, 250], [68, 66], [178, 66] ].map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width="36" height="7" rx="2" fill="var(--fig-line)" />
        ))}
        <path d="M80 120 C60 140 60 220 108 262" fill="none" stroke="var(--fig-ven)" strokeWidth="2.2" strokeDasharray="6 4" />
        <text x="30" y="230" className="fig-note">Shunt</text>
        <text x="30" y="244" className="fig-note">(bei Bedarf)</text>

        {/* Tabelle der Überwachung */}
        <text x="260" y="40" className="fig-label">Erkennen der zerebralen Minderperfusion</text>
        {[
          ['Wachpatient (Regionalanästhesie)', 'Sprache, Bewusstsein, Handkraft kontralateral; Goldstandard'],
          ['EEG / SSEP', 'Amplitudenverlust ≥ 50 % → Shunt'],
          ['NIRS (rSO₂)', 'Abfall > 20 % vom Ausgangswert als Warnsignal'],
          ['Stumpfdruck', 'Rückstaudruck der A. carotis interna, < 40–50 mmHg kritisch'],
          ['transkranielle Dopplersonographie', 'Flussgeschwindigkeit der A. cerebri media, Emboliesignale'],
        ].map(([a, b], i) => (
          <g key={a}>
            <text x="260" y={70 + i * 42} className="fig-label">{a}</text>
            <text x="260" y={86 + i * 42} className="fig-note">{b}</text>
          </g>
        ))}
        <text x="260" y="292" className="fig-note">Während der Klemmphase MAP normal bis 20 % über Ausgangswert halten;</text>
        <text x="260" y="308" className="fig-note">nach Freigabe Hyperperfusionssyndrom durch strikte Blutdruckkontrolle vermeiden.</text>
      </svg>
    </Figure>
  )
}
