import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { de } from './lib/scale'
import { dantroleneInitialDose, dantroleneMaxDose, MH_SIGNS } from './models/thermoreg'

/**
 * Die Behandlung der malignen Hyperthermie ist zeitkritisch: Trigger stoppen,
 * sofort Dantrolen in steigender Dosis bis zum Sistieren, kühlen und die
 * Entgleisung behandeln. Der Schieber zeigt die gewichtsadaptierte Dosis.
 */

const W = 700

export default function MhManagement(props: FigureProps) {
  const [weight, setWeight] = useState(70)
  const initial = dantroleneInitialDose(weight)
  const max = dantroleneMaxDose(weight)

  return (
    <Figure title="Zeichen und Dantrolendosierung bei maligner Hyperthermie" interactive {...props}>
      <svg viewBox={`0 0 ${W} 310`} className="chart" role="img" aria-label={`Dantrolen initial ${de(initial, 0)} mg, maximal ${de(max, 0)} mg bei ${de(weight, 0)} kg`}>
        <text x={16} y={30} className="fig-label">
          Warnzeichen in der Reihenfolge ihres Auftretens
        </text>
        {MH_SIGNS.map((s, i) => {
          const y = 52 + i * 38
          return (
            <g key={s.zeichen}>
              <text x={24} y={y + 14} className="fig-value" style={{ fill: i === 0 ? 'var(--bad)' : 'var(--text)' }}>
                {i + 1}. {s.zeichen}
              </text>
              <text x={24} y={y + 30} className="fig-note">
                {s.stellenwert}
              </text>
            </g>
          )
        })}

        <g transform="translate(470 56)">
          <rect x={0} y={0} width={214} height={180} rx={10} fill="var(--surface)" stroke="var(--fig-line)" strokeWidth={0.6} />
          <text x={16} y={30} className="fig-note">
            Dantrolen bei {de(weight, 0)} kg
          </text>
          <text x={16} y={60} className="fig-note">
            Initialdosis (2,5 mg/kg)
          </text>
          <text x={16} y={84} className="fig-value" style={{ fontSize: 22, fill: 'var(--fig-art)' }}>
            {de(initial, 0)} mg
          </text>
          <text x={16} y={120} className="fig-note">
            Maximaldosis (10 mg/kg)
          </text>
          <text x={16} y={144} className="fig-value" style={{ fontSize: 22, fill: 'var(--warn)' }}>
            {de(max, 0)} mg
          </text>
          <text x={16} y={170} className="fig-note">
            Wiederholung bis Sistieren
          </text>
        </g>
      </svg>

      <div className="controls">
        <Slider label="Körpergewicht" value={weight} min={40} max={120} step={5} unit="kg" format={(v) => de(v, 0)} onChange={setWeight} />
        <p className="fig-note">
          Dantrolen 2,5 mg/kg als Bolus, alle 5 bis 10 min wiederholt bis zum Rückgang von etCO₂ und Rigidität, bis zu
          10 mg/kg. Parallel Trigger absetzen, mit 100 % Sauerstoff hyperventilieren, aktiv kühlen und Hyperkaliämie,
          Azidose und Rhabdomyolyse behandeln.
        </p>
      </div>
    </Figure>
  )
}
