import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import { LVAD_ANAESTHESIA, MECHANICAL_SUPPORTS } from './models/cs'

const W = 720
const ROW = 26

const SCALES: { key: 'unloading' | 'rvSupport' | 'oxygenation'; label: string }[] = [
  { key: 'unloading', label: 'Entlastung des linken Ventrikels' },
  { key: 'rvSupport', label: 'Unterstützung des rechten Ventrikels' },
  { key: 'oxygenation', label: 'Beitrag zur Oxygenierung' },
]

/** Vier Verfahren der mechanischen Kreislaufunterstützung im Vergleich. */
export default function CsMechanicalSupport(props: FigureProps) {
  const [key, setKey] = useState(MECHANICAL_SUPPORTS[2].key)
  const s = MECHANICAL_SUPPORTS.find((x) => x.key === key)!
  const X0 = 280
  const BAR = 400

  return (
    <Figure title="Mechanische Kreislaufunterstützung" interactive {...props}>
      <svg viewBox={`0 0 ${W} 280`} className="chart" role="img" aria-label={`${s.name}: ${s.flow}`}>
        <text x={16} y={22} className="fig-label">
          {s.name}
        </text>
        <text x={16} y={42} className="fig-note">
          {s.principle}
        </text>
        <text x={16} y={64} className="fig-value" style={{ fontSize: 14 }}>
          {s.flow}
        </text>

        {SCALES.map((sc, i) => {
          const v = s[sc.key]
          const y = 92 + i * ROW
          return (
            <g key={sc.key}>
              <text x={16} y={y + 13} className="fig-note">
                {sc.label}
              </text>
              <rect x={X0} y={y} width={BAR} height={16} rx={4} fill="var(--fig-fill)" />
              <rect x={X0} y={y} width={Math.max(2, v * BAR)} height={16} rx={4} fill="var(--fig-ven)" />
            </g>
          )
        })}

        <g transform="translate(16 182)">
          <rect width={688} height={40} rx={6} fill="var(--fig-cond)" opacity={0.16} />
          <text x={14} y={17} className="fig-label" style={{ fontSize: 12 }}>
            Voraussetzung
          </text>
          <text x={14} y={33} className="fig-note">
            {s.requirement}
          </text>
        </g>
        <g transform="translate(16 230)">
          <rect width={688} height={40} rx={6} fill="var(--bad)" opacity={0.14} />
          <text x={14} y={17} className="fig-label" style={{ fontSize: 12 }}>
            Typische Gefahren
          </text>
          <text x={14} y={33} className="fig-note">
            {s.risk}
          </text>
        </g>
      </svg>

      <div className="controls">
        <div className="segmented">
          {MECHANICAL_SUPPORTS.map((x) => (
            <button key={x.key} type="button" className={key === x.key ? 'on' : ''} onClick={() => setKey(x.key)}>
              {x.name.replace('Linksventrikuläres Unterstützungssystem', 'LVAD').replace('Mikroaxialpumpe (Impella)', 'Impella').replace('Intraaortale Ballonpumpe', 'IABP')}
            </button>
          ))}
        </div>
        <p className="fig-note">
          Die Balken geben die Größenordnung wieder, nicht gemessene Werte.
        </p>
        <ul className="muted small">
          {LVAD_ANAESTHESIA.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      </div>
    </Figure>
  )
}
