import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { FIRE_STEPS, RIGID_MODES, airwayFireRisk } from './models/thorax'

/**
 * Brandrisiko im Atemweg bei Laser und Elektrokauter: Sauerstoff und Lachgas
 * als Brandförderer, das Instrument als Zündquelle, der Tubus als Brennstoff.
 */

export default function ThAirwayFire(props: FigureProps) {
  const [fio2, setFio2] = useState(0.4)
  const [n2o, setN2o] = useState(false)
  const [ignition, setIgnition] = useState(true)
  const [laserTube, setLaserTube] = useState(false)
  const r = airwayFireRisk(fio2, n2o, ignition, laserTube)
  const colour = r.band === 'hoch' ? 'var(--bad)' : r.band === 'erhöht' ? 'var(--fig-cond)' : 'var(--brand)'

  return (
    <Figure title="Brandrisiko im Atemweg" interactive {...props}>
      <svg viewBox="0 0 720 220" className="chart" role="img" aria-label={`Brandrisiko ${r.band} bei FiO₂ ${fio2.toFixed(2).replace('.', ',')}`}>
        <text x={16} y={24} className="fig-label">
          Branddreieck im Atemweg
        </text>
        {[
          { t: 'Brandförderer', d: `Sauerstoff ${Math.round(fio2 * 100)} %${n2o ? ' und Lachgas' : ''}`, on: fio2 > 0.3 || n2o },
          { t: 'Zündquelle', d: ignition ? 'Laser oder Elektrokauter aktiv' : 'keine aktive Zündquelle', on: ignition },
          { t: 'Brennstoff', d: laserTube ? 'laserfester Tubus' : 'üblicher Tubus, Watte, Gewebe', on: !laserTube },
        ].map((c, i) => (
          <g key={c.t} transform={`translate(${16 + i * 232} 40)`}>
            <rect width={220} height={66} rx={8} fill={c.on ? colour : 'var(--fig-ven)'} opacity={c.on ? 0.22 : 0.1} />
            <text x={12} y={26} className="fig-label" style={{ fontSize: 12.5 }}>
              {c.t}
            </text>
            <text x={12} y={48} className="fig-note">
              {c.d}
            </text>
          </g>
        ))}
        <text x={16} y={140} className="fig-value" style={{ fontSize: 18, fill: colour }}>
          Risiko: {r.band}
        </text>
        <text x={16} y={166} className="fig-note">
          {r.advice}
        </text>
        <text x={16} y={198} className="fig-note">
          Im Brandfall: {FIRE_STEPS.map((s, i) => `${i + 1}. ${s.split(' ').slice(0, 4).join(' ')}`).join(' · ')}
        </text>
      </svg>

      <div className="controls">
        <Slider
          label="Inspiratorischer Sauerstoffanteil"
          value={fio2}
          min={0.21}
          max={1}
          step={0.01}
          format={(v) => v.toFixed(2).replace('.', ',')}
          onChange={setFio2}
        />
        <div className="chips row">
          <button type="button" className={`chip ${n2o ? 'on' : ''}`} onClick={() => setN2o(!n2o)}>
            Lachgas
          </button>
          <button type="button" className={`chip ${ignition ? 'on' : ''}`} onClick={() => setIgnition(!ignition)}>
            Laser oder Kauter aktiv
          </button>
          <button type="button" className={`chip ${laserTube ? 'on' : ''}`} onClick={() => setLaserTube(!laserTube)}>
            laserfester Tubus
          </button>
        </div>
        <ul className="muted small">
          {FIRE_STEPS.map((s, i) => (
            <li key={s}>
              {i + 1}. {s}
            </li>
          ))}
        </ul>
        <p className="fig-note">
          Beatmungsformen bei starrer Bronchoskopie: {RIGID_MODES.map((m) => m.label).join(' · ')}
        </p>
      </div>
    </Figure>
  )
}
