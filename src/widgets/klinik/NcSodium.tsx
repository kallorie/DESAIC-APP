import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { SODIUM_THERAPY, sodiumDx, type SodiumInput } from './models/neuro'

/**
 * Natriumstörungen nach neurochirurgischen Eingriffen: Diabetes insipidus,
 * SIADH und zerebrales Salzverlustsyndrom unterscheiden sich vor allem in
 * Urinmenge, Urinnatrium und Volumenstatus.
 */

const VOLUME: { id: SodiumInput['volume']; label: string }[] = [
  { id: 'hypo', label: 'hypovoläm' },
  { id: 'normo', label: 'normovoläm' },
  { id: 'hyper', label: 'eher hypervoläm' },
]

const CARDS = [
  { dx: 'Diabetes insipidus', na: 'Na⁺ ↑', urine: 'Urin ↑↑, verdünnt', vol: 'eher Volumenmangel' },
  { dx: 'SIADH', na: 'Na⁺ ↓', urine: 'Urin ↓, konzentriert, Na⁺ hoch', vol: 'normo- bis hypervoläm' },
  { dx: 'Zerebrales Salzverlustsyndrom', na: 'Na⁺ ↓', urine: 'Urin ↑, Na⁺ sehr hoch', vol: 'hypovoläm' },
]

export default function NcSodium(props: FigureProps) {
  const [na, setNa] = useState(128)
  const [urine, setUrine] = useState(0.7)
  const [urineNa, setUrineNa] = useState(60)
  const [volume, setVolume] = useState<SodiumInput['volume']>('normo')
  const dx = sodiumDx({ na, urine, urineNa, volume })
  return (
    <Figure title="Natriumstörungen in der Neurochirurgie" interactive {...props}>
      <div className="chips row">
        {VOLUME.map((x) => (
          <button key={x.id} type="button" className={`chip ${x.id === volume ? 'on' : ''}`} onClick={() => setVolume(x.id)}>
            {x.label}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 720 170" className="chart" role="img" aria-label={`Zuordnung: ${dx}`}>
        {CARDS.map((c, i) => {
          const on = c.dx === dx
          const x = 14 + i * 236
          return (
            <g key={c.dx}>
              <rect
                x={x}
                y={10}
                width={222}
                height={120}
                rx={8}
                fill={on ? 'color-mix(in srgb, var(--brand) 14%, var(--surface))' : 'var(--surface)'}
                stroke={on ? 'var(--brand)' : 'var(--fig-line)'}
                strokeWidth={on ? 2.5 : 1}
              />
              <text x={x + 12} y={36} className="fig-label">
                {c.dx === 'Zerebrales Salzverlustsyndrom' ? 'Salzverlust (CSW)' : c.dx}
              </text>
              <text x={x + 12} y={64} className="fig-note">
                {c.na}
              </text>
              <text x={x + 12} y={86} className="fig-note">
                {c.urine}
              </text>
              <text x={x + 12} y={108} className="fig-note">
                {c.vol}
              </text>
            </g>
          )
        })}
        <text x={14} y={158} className="fig-label" style={{ fill: dx === 'unklar' ? 'var(--muted)' : 'var(--brand)' }}>
          Zuordnung: {dx}
        </text>
      </svg>
      <div className="controls">
        <Slider label="Serumnatrium" min={115} max={160} step={1} value={na} onChange={setNa} format={(v) => `${v} mmol/l`} />
        <Slider
          label="Urinmenge"
          min={0.3}
          max={6}
          step={0.1}
          value={urine}
          onChange={setUrine}
          format={(v) => `${v.toFixed(1).replace('.', ',')} ml/kg/h`}
        />
        <Slider label="Urinnatrium" min={5} max={150} step={5} value={urineNa} onChange={setUrineNa} format={(v) => `${v} mmol/l`} />
        <p className="muted small">
          <strong>Therapie:</strong> {SODIUM_THERAPY[dx]}
        </p>
      </div>
    </Figure>
  )
}
