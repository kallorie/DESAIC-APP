import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { PULMONARY_VASODILATORS, RV_MEASURES, rightHeart } from './models/vasodilatatoren'
import { de } from './lib/pkScale'

const W = 720
const H = 300

/**
 * Pulmonale Vasodilatatoren: inhalativ wirkt nur dort, wo Ventilation
 * ankommt, systemisch überall – mit Folgen für Shunt und Blutdruck.
 */
export default function PulmonaryVasodilators(props: FigureProps) {
  const [key, setKey] = useState<string | null>(null)
  const [mpap, setMpap] = useState(45)
  const [map, setMap] = useState(75)
  const drug = PULMONARY_VASODILATORS.find((d) => d.key === key) ?? null
  const base = rightHeart({ mpap, map, drug: null, shunt: 0.2 })
  const r = rightHeart({ mpap, map, drug, shunt: 0.2 })
  const colour = r.band === 'kritisch' ? 'var(--bad)' : r.band === 'grenzwertig' ? 'var(--fig-cond)' : 'var(--brand)'

  const X0 = 70
  const BAR = 420
  const x = (v: number) => X0 + (Math.min(v, 120) / 120) * BAR

  const rows = [
    { label: 'Mitteldruck arteriell', before: base.map, now: r.map, tone: 'var(--fig-art)' },
    { label: 'Mitteldruck pulmonal', before: base.mpap, now: r.mpap, tone: 'var(--fig-ven)' },
  ]

  return (
    <Figure title="Pulmonale Vasodilatatoren und das rechte Herz" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Treibender Druck ${de(r.gradient, 0)} mmHg, ${r.band}`}>
        <text x={16} y={22} className="fig-label">
          {drug ? drug.name : 'ohne Vasodilatator'}
        </text>
        {rows.map((row, i) => {
          const y = 48 + i * 52
          return (
            <g key={row.label}>
              <text x={16} y={y + 14} className="fig-note">
                {row.label}
              </text>
              <rect x={X0} y={y} width={x(row.before) - X0} height={10} rx={3} fill={row.tone} opacity={0.25} />
              <rect x={X0} y={y + 14} width={x(row.now) - X0} height={14} rx={3} fill={row.tone} />
              <text x={x(row.now) + 8} y={y + 26} className="fig-value" style={{ fontSize: 13 }}>
                {de(row.now, 0)} mmHg
              </text>
            </g>
          )
        })}
        <text x={16} y={168} className="fig-note">
          hell: Ausgangswert · kräftig: unter der gewählten Substanz
        </text>

        <g transform="translate(16 186)">
          <rect width={340} height={56} rx={6} fill={colour} opacity={0.16} />
          <text x={14} y={24} className="fig-label" style={{ fontSize: 12.5 }}>
            Treibender Druck für die rechte Koronarperfusion
          </text>
          <text x={14} y={44} className="fig-value" style={{ fontSize: 16, fill: colour }}>
            {de(r.gradient, 0)} mmHg – {r.band}
          </text>
        </g>
        <g transform="translate(372 186)">
          <rect width={332} height={56} rx={6} fill="var(--fig-ven)" opacity={0.14} />
          <text x={14} y={24} className="fig-label" style={{ fontSize: 12.5 }}>
            Shunt durch nicht belüftete Abschnitte
          </text>
          <text x={14} y={44} className="fig-value" style={{ fontSize: 16 }}>
            {de(r.shunt * 100, 0)} % (Ausgang 20 %)
          </text>
        </g>
        <text x={16} y={266} className="fig-note">
          {drug ? drug.note : 'Inhalativ wirkt nur in belüfteten Abschnitten und senkt den systemischen Druck nicht; systemisch dilatiert auch die Gefäße nicht belüfteter Abschnitte.'}
        </text>
        <text x={16} y={286} className="fig-note">
          {drug ? `Dosis: ${drug.dose}` : ''}
        </text>
      </svg>

      <div className="controls">
        <div className="chips row">
          <button type="button" className={`chip ${key === null ? 'on' : ''}`} onClick={() => setKey(null)}>
            ohne
          </button>
          {PULMONARY_VASODILATORS.map((d) => (
            <button key={d.key} type="button" className={`chip ${key === d.key ? 'on' : ''}`} onClick={() => setKey(d.key)}>
              {d.name.replace(' inhalativ', '').replace(' systemisch', '').replace(' oral', '')}
              {d.route === 'inhalativ' ? ' (inh.)' : ''}
            </button>
          ))}
        </div>
        <Slider label="Pulmonaler Mitteldruck" value={mpap} min={20} max={70} step={1} unit="mmHg" onChange={setMpap} />
        <Slider label="Arterieller Mitteldruck" value={map} min={50} max={110} step={1} unit="mmHg" onChange={setMap} />
        <ul className="muted small">
          {RV_MEASURES.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      </div>
    </Figure>
  )
}
