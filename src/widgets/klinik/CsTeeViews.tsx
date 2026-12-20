import Figure, { type FigureProps } from '../../components/Figure'
import AnatomyImage, { AnatomyLegend, type AnatomyMark } from '../../components/AnatomyImage'
import img from '../../assets/anatomie/tee-positionen.webp'

/**
 * TEE: Sondenpositionen im Ösophagus und Magen mit den zugehörigen
 * Standardschnitten; rechts die transgastrale kurze Achse mit den
 * Versorgungsgebieten der Koronararterien.
 */

const PROBE: AnatomyMark[] = [
  { n: 'UE', x: 51, y: 28, label: 'oberer Ösophagus' },
  { n: 'ME', x: 61, y: 55, label: 'mittlerer Ösophagus, direkt hinter dem linken Vorhof' },
  { n: 'TG', x: 41, y: 77, label: 'transgastral, Sondenspitze zum linken Ventrikel abgewinkelt' },
]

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
      <AnatomyImage
        src={img}
        alt="Sagittalschnitt durch Hals, Thorax und Oberbauch mit TEE-Sonde im oberen und mittleren Ösophagus und transgastral"
        width={1052}
        height={1670}
        maxHeight={520}
        marks={PROBE}
        aside={
          <>
            <AnatomyLegend marks={PROBE} />
      <svg viewBox="420 10 290 345" className="chart" role="img" aria-label="Transgastrale kurze Achse mit koronaren Versorgungsgebieten" style={{ marginTop: '1rem' }}>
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
        <text x="560" y="340" textAnchor="middle" className="fig-note">oben = Sonde = inferiore Wand; vereinfacht</text>
      </svg>
          </>
        }
      />
    </Figure>
  )
}
