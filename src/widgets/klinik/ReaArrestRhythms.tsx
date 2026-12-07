import Figure, { type FigureProps } from '../../components/Figure'
import { rhythmSample } from './models/rea'

/**
 * Die vier Rhythmen des Kreislaufstillstands: Kammerflimmern und pulslose
 * ventrikuläre Tachykardie sind defibrillierbar, Asystolie und pulslose
 * elektrische Aktivität nicht.
 */

const W = 720
const SW = 330
const SH = 90
const SECS = 4

const STRIPS = [
  { k: 'vf' as const, name: 'Kammerflimmern (VF)', group: 'defibrillierbar', color: 'var(--fig-art)', x: 16, y: 40 },
  { k: 'vt' as const, name: 'pulslose ventrikuläre Tachykardie (pVT)', group: 'defibrillierbar', color: 'var(--fig-art)', x: 374, y: 40 },
  { k: 'asystolie' as const, name: 'Asystolie', group: 'nicht defibrillierbar', color: 'var(--fig-ven)', x: 16, y: 204 },
  {
    k: 'pea' as const,
    name: 'pulslose elektrische Aktivität (PEA)',
    group: 'nicht defibrillierbar',
    color: 'var(--fig-ven)',
    x: 374,
    y: 204,
  },
]

function strip(k: (typeof STRIPS)[number]['k'], x0: number, y0: number) {
  const mid = y0 + SH / 2
  return Array.from({ length: 401 }, (_, i) => {
    const t = (i / 400) * SECS
    return `${i ? 'L' : 'M'}${(x0 + (t / SECS) * SW).toFixed(1)},${(mid - rhythmSample(k, t) * 34).toFixed(1)}`
  }).join('')
}

export default function ReaArrestRhythms(props: FigureProps) {
  return (
    <Figure title="Rhythmen des Kreislaufstillstands" {...props}>
      <svg viewBox={`0 0 ${W} 336`} className="chart" role="img" aria-label="Kammerflimmern, pulslose VT, Asystolie und PEA">
        <text x={16} y={22} className="fig-value" style={{ fill: 'var(--fig-art)', fontSize: 12 }}>
          defibrillierbar
        </text>
        <text x={16} y={188} className="fig-value" style={{ fill: 'var(--fig-ven)', fontSize: 12 }}>
          nicht defibrillierbar
        </text>
        {STRIPS.map((s) => (
          <g key={s.k}>
            <rect x={s.x} y={s.y} width={SW} height={SH} rx={4} fill="var(--fig-fill)" stroke="var(--fig-line)" strokeWidth={0.5} />
            <path d={strip(s.k, s.x, s.y)} fill="none" stroke={s.color} strokeWidth={1.6} />
            <text x={s.x} y={s.y + SH + 16} className="fig-note" style={{ fontSize: 11 }}>
              {s.name}
            </text>
          </g>
        ))}
        <text x={16} y={328} className="fig-note" style={{ fontSize: 10.5, fontStyle: 'italic' }}>
          schematisch, je 4 s; bei PEA fehlt trotz organisierter Erregung ein tastbarer Puls
        </text>
      </svg>
    </Figure>
  )
}
