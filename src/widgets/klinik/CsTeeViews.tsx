import Figure, { type FigureProps } from '../../components/Figure'

/**
 * TEE: Sondenpositionen im Ösophagus und Magen mit den zugehörigen
 * Standardschnitten; rechts die transgastrale kurze Achse mit den
 * Versorgungsgebieten der Koronararterien.
 */

const W = 720
const H = 380

function arcPath(cx: number, cy: number, r1: number, r2: number, a0: number, a1: number) {
  const p = (r: number, a: number) => `${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`
  const large = a1 - a0 > Math.PI ? 1 : 0
  return `M${p(r2, a0)} A${r2},${r2} 0 ${large} 1 ${p(r2, a1)} L${p(r1, a1)} A${r1},${r1} 0 ${large} 0 ${p(r1, a0)} Z`
}

export default function CsTeeViews(props: FigureProps) {
  const deg = (d: number) => (d * Math.PI) / 180
  // Kurze Achse: Bildorientierung wie im TEE (inferior oben); Gebiete vereinfacht
  const segs = [
    { a0: -150, a1: -30, label: 'inferior', terr: 'RCA', fill: 'var(--fig-ven)' },
    { a0: -30, a1: 60, label: 'lateral', terr: 'RCX', fill: 'var(--fig-cond)' },
    { a0: 60, a1: 150, label: 'anterior', terr: 'RIVA', fill: 'var(--fig-art)' },
    { a0: 150, a1: 210, label: 'septal', terr: 'RIVA', fill: 'var(--fig-art)' },
  ]
  return (
    <Figure title="Transösophageale Echokardiographie" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Sondenpositionen der TEE und transgastrale kurze Achse mit koronaren Versorgungsgebieten">
        <g transform="translate(70 0)">
        {/* Ösophagus und Magen */}
        <path d="M120 20 L120 250 C120 300 150 320 200 320 L280 320" fill="none" stroke="var(--fig-tissue)" strokeWidth="26" strokeLinecap="round" />
        <path d="M120 20 L120 250 C120 300 150 320 200 320 L280 320" fill="none" stroke="var(--fig-line)" strokeWidth="1" strokeDasharray="3 3" />
        {/* Herz ventral */}
        <ellipse cx="210" cy="190" rx="62" ry="78" fill="var(--fig-muscle)" stroke="var(--fig-line)" strokeWidth="1.4" />
        <text x="210" y="194" textAnchor="middle" className="fig-label">Herz</text>
        <path d="M170 60 C190 30 240 30 250 70" fill="none" stroke="var(--fig-art)" strokeWidth="8" opacity="0.5" />
        <text x="255" y="44" className="fig-note">Aortenbogen</text>

        {[
          { y: 70, k: 'UE', t: 'oberer Ösophagus' },
          { y: 180, k: 'ME', t: 'mittlerer Ösophagus' },
          { y: 300, k: 'TG', t: 'transgastral' },
        ].map((p) => (
          <g key={p.k}>
            <circle cx={p.y === 300 ? 175 : 120} cy={p.y === 300 ? 316 : p.y} r="9" fill="var(--fig-line)" />
            <text x={p.y === 300 ? 175 : 120} y={(p.y === 300 ? 316 : p.y) + 4} textAnchor="middle" className="fig-note" style={{ fill: 'var(--surface)' }}>{p.k}</text>
            <text x={p.y === 300 ? 175 : 104} y={p.y === 300 ? 350 : p.y + 4} textAnchor={p.y === 300 ? 'middle' : 'end'} className="fig-label">{p.t}</text>
          </g>
        ))}
        </g>

        {/* kurze Achse */}
        <text x="560" y="28" textAnchor="middle" className="fig-label">transgastrale kurze Achse (mittpapillär)</text>
        {segs.map((s) => (
          <path key={s.label} d={arcPath(560, 190, 70, 120, deg(s.a0), deg(s.a1))} fill={s.fill} opacity="0.4" stroke="var(--fig-line)" strokeWidth="1" />
        ))}
        {segs.map((s) => {
          const a = deg((s.a0 + s.a1) / 2)
          return (
            <g key={`l-${s.label}`}>
              <text x={560 + 95 * Math.cos(a)} y={190 + 95 * Math.sin(a) - 2} textAnchor="middle" className="fig-label">{s.label}</text>
              <text x={560 + 95 * Math.cos(a)} y={190 + 95 * Math.sin(a) + 12} textAnchor="middle" className="fig-note">{s.terr}</text>
            </g>
          )
        })}
        <circle cx="560" cy="190" r="70" fill="var(--surface)" stroke="var(--fig-line)" strokeWidth="1" />
        <text x="560" y="186" textAnchor="middle" className="fig-note">LV-Kavum</text>
        <text x="560" y="201" textAnchor="middle" className="fig-note">alle drei Koronargebiete</text>
        <text x="560" y="340" textAnchor="middle" className="fig-note">Bildschirm oben = Sonde = inferiore Wand; Verteilung vereinfacht</text>
      </svg>
    </Figure>
  )
}
