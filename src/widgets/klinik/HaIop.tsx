import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { IOP_FACTORS, intraocularPressure } from './models/hnoauge'

/**
 * Einflüsse auf den Augeninnendruck während der Narkose.
 * Die Größenordnungen sind illustrativ.
 */

const W = 720
const MAX = 60
const x = (p: number) => 20 + (Math.min(p, MAX) / MAX) * (W - 40)

export default function HaIop(props: FigureProps) {
  const [active, setActive] = useState<string[]>(['laryngoskopie'])
  const [open, setOpen] = useState(false)
  const iop = intraocularPressure(15, active)
  const toggle = (id: string) => setActive(active.includes(id) ? active.filter((a) => a !== id) : [...active, id])
  const color = iop > 30 ? 'var(--bad)' : iop > 21 ? 'var(--fig-cond)' : 'var(--brand)'
  return (
    <Figure title="Augeninnendruck in der Narkose" interactive {...props}>
      <div className="chips row">
        {IOP_FACTORS.map((f) => (
          <button key={f.id} type="button" className={`chip ${active.includes(f.id) ? 'on' : ''}`} onClick={() => toggle(f.id)}>
            {f.delta > 0 ? '↑ ' : '↓ '}
            {f.label}
          </button>
        ))}
      </div>
      <div className="chips row">
        <button type="button" className={`chip ${open ? 'on' : ''}`} onClick={() => setOpen(!open)}>
          offene Augenverletzung
        </button>
      </div>
      <svg viewBox={`0 0 ${W} 170`} className="chart" role="img" aria-label={`Augeninnendruck etwa ${iop} mmHg`}>
        <rect x={x(10)} y={30} width={x(21) - x(10)} height={26} rx={4} fill="var(--brand)" opacity={0.2} />
        <text x={(x(10) + x(21)) / 2} y={48} textAnchor="middle" className="fig-note" style={{ fontSize: 10.5 }}>
          normal 10–21
        </text>
        <rect x={20} y={30} width={W - 40} height={26} rx={4} fill="none" stroke="var(--fig-grid)" />
        <path d={`M ${x(iop)} 28 l -7 -11 h 14 z`} fill="var(--text)" />
        {[0, 10, 21, 30, 40, 50, 60].map((t) => (
          <text key={t} x={x(t)} y={74} textAnchor="middle" className="fig-note" style={{ fontSize: 10.5 }}>
            {t}
          </text>
        ))}
        <text x={W - 20} y={90} textAnchor="end" className="fig-note" style={{ fontSize: 10.5 }}>
          mmHg
        </text>
        <text x={20} y={118} className="fig-value" style={{ fontSize: 17, fill: color }}>
          etwa {iop} mmHg
        </text>
        <text x={20} y={146} className="fig-label" style={{ fill: open && iop > 21 ? 'var(--bad)' : 'var(--text)' }}>
          {open
            ? iop > 21
              ? 'Offene Verletzung: Drucksteigerung kann Glaskörper und Linse herauspressen'
              : 'Offene Verletzung: tiefe Narkose, vollständige Relaxierung, kein Husten'
            : 'Geschlossenes Auge: Druckspitzen meist folgenlos, beim Glaukom vermeiden'}
        </text>
      </svg>
      <div className="controls">
        <p className="muted small">
          Der Augeninnendruck hängt vom Kammerwasser, dem choroidalen Blutvolumen und äußerem Druck ab. Venöse Stauung durch Husten, Pressen
          und Kopftieflage wirkt am stärksten. Succinylcholin erhöht ihn kurzzeitig um wenige mmHg; Rocuronium in hoher Dosis mit Sugammadex
          ist die übliche Alternative bei offener Verletzung.
        </p>
      </div>
    </Figure>
  )
}
