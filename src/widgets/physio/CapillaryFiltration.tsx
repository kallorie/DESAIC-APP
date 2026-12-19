import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { de } from './lib/scale'
import { STARLING_DEFAULTS, starlingFlow } from './models/cardio'

/**
 * Revidierte Starling-Gleichung: Die Glykokalyx trennt das Plasma von einem
 * nahezu eiweißfreien Spalt. Deshalb filtriert die Kapillare auf ganzer
 * Länge, und der Rückfluss läuft über die Lymphe.
 */

const W = 720
const H = 360
const BAR_X = 90
const BAR_W = 420

export default function CapillaryFiltration(props: FigureProps) {
  const [pc, setPc] = useState(STARLING_DEFAULTS.pc)
  const [pic, setPic] = useState(STARLING_DEFAULTS.pic)
  const [pig, setPig] = useState(STARLING_DEFAULTS.pig)
  const [sigma, setSigma] = useState(STARLING_DEFAULTS.sigma)

  const r = starlingFlow({ ...STARLING_DEFAULTS, pc, pic, pig, sigma })

  const scale = (v: number) => (v / 40) * BAR_W
  const rows = [
    { label: 'nach außen: Pc − Pi', value: r.deltaP, tone: 'var(--fig-art)' },
    { label: 'nach innen: σ(πc − πg)', value: r.deltaPi, tone: 'var(--fig-ven)' },
  ]

  return (
    <Figure title="Flüssigkeitsaustausch an der Kapillare" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Netto-Filtrationsdruck ${de(r.net, 1)} mmHg`}>
        {[0, 10, 20, 30, 40].map((t) => (
          <g key={t}>
            <line className="grid" x1={BAR_X + scale(t)} x2={BAR_X + scale(t)} y1={40} y2={160} />
            <text className="tick" x={BAR_X + scale(t)} y={182} textAnchor="middle">
              {t}
            </text>
          </g>
        ))}
        <text className="axis-label" x={BAR_X + BAR_W / 2} y={206} textAnchor="middle">
          Druck in mmHg
        </text>

        {rows.map((row, i) => (
          <g key={row.label}>
            <rect x={BAR_X} y={56 + i * 54} width={Math.max(0, scale(row.value))} height={30} fill={row.tone} opacity={0.75} />
            <text className="fig-label" x={BAR_X} y={48 + i * 54}>
              {row.label}
            </text>
            <text className="fig-value" x={BAR_X + Math.max(0, scale(row.value)) + 10} y={77 + i * 54}>
              {de(row.value, 1)} mmHg
            </text>
          </g>
        ))}

        <text className="fig-value" x={BAR_X} y={246} style={{ fontSize: 16 }}>
          Netto-Filtrationsdruck {de(r.net, 1)} mmHg
        </text>
        <text className="fig-value" x={BAR_X} y={272} style={{ fill: r.flow >= 0 ? 'var(--fig-art)' : 'var(--fig-ven)' }}>
          {r.flow >= 0 ? 'Filtration' : 'Rückresorption'} {de(Math.abs(r.flow) * 1000, 0)} µl/min je Kf-Einheit
        </text>
        <text className="fig-note" x={BAR_X} y={300}>
          Im stationären Zustand bleibt ein kleiner Filtrationsüberschuss; er fließt über die Lymphe ab.
        </text>
        <text className="fig-note" x={BAR_X} y={320}>
          Eine Rückresorption gibt es dauerhaft nur in Niere und Darmzotten.
        </text>
      </svg>
      <div className="controls">
        <Slider label="Kapillardruck Pc" value={pc} min={8} max={40} step={1} unit=" mmHg" onChange={setPc} />
        <Slider label="onkotischer Druck des Plasmas πc" value={pic} min={10} max={32} step={1} unit=" mmHg" onChange={setPic} />
        <Slider label="onkotischer Druck unter der Glykokalyx πg" value={pig} min={0} max={24} step={1} unit=" mmHg" onChange={setPig} />
        <Slider label="Reflexionskoeffizient σ" value={sigma} min={0.3} max={1} step={0.05} format={(v) => de(v, 2)} onChange={setSigma} />
        <p className="muted small">
          Ein Kapillarleck senkt σ: Albumin tritt ins Interstitium über, der onkotische Gegendruck wird unwirksam, und auch eine
          Albumininfusion hält die Flüssigkeit nicht mehr im Gefäß. Ein hoher Wert für πg entspricht einer abgebauten Glykokalyx, nach
          der die Rückhaltung ebenfalls versagt.
        </p>
      </div>
    </Figure>
  )
}
