import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { hypothermicArrestAdvice, PAED_SPECIAL_ARREST } from './models/neugeborene'

const W = 720
const ROW = 30

/** Kreislaufstillstand beim Kind unter besonderen Umständen. */
export default function NeoSpecialArrest(props: FigureProps) {
  const [id, setId] = useState('ertrinken')
  const [temp, setTemp] = useState(28)
  const c = PAED_SPECIAL_ARREST.find((x) => x.id === id) ?? PAED_SPECIAL_ARREST[0]
  const hypo = hypothermicArrestAdvice(temp)
  const H = 44 + PAED_SPECIAL_ARREST.length * ROW

  return (
    <Figure title="Kinderreanimation unter besonderen Umständen" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`${c.label}: ${c.change}`}>
        <text x={16} y={20} className="fig-label">
          Umstand und das Wichtigste, was anders ist
        </text>
        {PAED_SPECIAL_ARREST.map((x, i) => {
          const y = 28 + i * ROW
          const active = x.id === c.id
          return (
            <g key={x.id}>
              <rect
                x={10}
                y={y}
                width={W - 20}
                height={ROW - 5}
                rx={5}
                fill={active ? 'var(--brand)' : 'var(--fig-ven)'}
                opacity={active ? 0.16 : 0.07}
              />
              <text x={22} y={y + 17} className={active ? 'fig-value' : 'fig-label'} style={{ fontSize: 11.5 }}>
                {x.label}
              </text>
              <text x={300} y={y + 17} className="fig-note">
                {x.key.length > 74 ? `${x.key.slice(0, 72)}…` : x.key}
              </text>
            </g>
          )
        })}
      </svg>

      <div className="controls">
        <div className="chips row">
          {PAED_SPECIAL_ARREST.map((x) => (
            <button key={x.id} type="button" className={`chip ${x.id === c.id ? 'on' : ''}`} onClick={() => setId(x.id)}>
              {x.label}
            </button>
          ))}
        </div>
        <div className="readout">
          <div>
            <span>Mechanismus</span>
            <strong>{c.mechanism}</strong>
          </div>
          <div>
            <span>was anders ist</span>
            <strong>{c.change}</strong>
          </div>
        </div>
        <Slider label="Körperkerntemperatur" min={24} max={37} step={0.5} value={temp} onChange={setTemp} unit="°C" />
        <div className="readout">
          <div>
            <span>Schocks</span>
            <strong>{hypo.shocks === 'unbegrenzt' ? 'nach Algorithmus' : `höchstens ${hypo.shocks}`}</strong>
          </div>
          <div>
            <span>Medikamente</span>
            <strong>{hypo.drugs ? 'ja, Abstand beachten' : 'nein, bis 30 °C erreicht sind'}</strong>
          </div>
        </div>
        <p className="fig-note">{hypo.note}</p>
      </div>
    </Figure>
  )
}
