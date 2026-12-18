import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { ALKALOSIS_CAUSES, alkalosisType, chlorideDeficit, expectedPaco2Alkalosis } from './models/acidbase'

/**
 * Die metabolische Alkalose wird nach dem Urinchlorid eingeteilt. Unter
 * 20 mmol/l ist sie chloridsensibel und spricht auf Kochsalz und Kalium an,
 * darüber chloridresistent, und Kochsalz nützt nicht. Der zweite Regler zeigt
 * die begrenzte respiratorische Kompensation.
 */

const W = 720
const H = 400
const X0 = 54
const SCALE = 8
const de = (v: number, d = 0) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

export default function AlkalosisChloride(props: FigureProps) {
  const [urineCl, setUrineCl] = useState(10)
  const [hco3, setHco3] = useState(34)

  const type = alkalosisType(urineCl)
  const matching = ALKALOSIS_CAUSES.filter((c) => c.type === type)
  const paco2 = expectedPaco2Alkalosis(hco3)
  const deficit = chlorideDeficit(70, 100 - Math.max(0, 40 - urineCl) / 2)

  return (
    <Figure title="Metabolische Alkalose: Einteilung nach dem Urinchlorid" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Einteilung der metabolischen Alkalose nach dem Urinchlorid">
        <text x={16} y={24} className="fig-label">
          Urinchlorid {de(urineCl)} mmol/l · {type}
        </text>

        <line x1={X0} x2={X0 + 60 * SCALE} y1={56} y2={56} stroke="var(--fig-line)" strokeWidth={1} />
        {[0, 10, 20, 30, 40, 50, 60].map((v) => (
          <g key={v}>
            <line x1={X0 + v * SCALE} x2={X0 + v * SCALE} y1={52} y2={60} stroke="var(--fig-line)" />
            <text x={X0 + v * SCALE} y={76} textAnchor="middle" className="tick">
              {v}
            </text>
          </g>
        ))}
        <rect x={X0} y={44} width={20 * SCALE} height={12} fill="var(--fig-art)" opacity={0.2} />
        <rect x={X0 + 20 * SCALE} y={44} width={40 * SCALE} height={12} fill="var(--fig-ven)" opacity={0.2} />
        <text x={X0 + 10 * SCALE} y={38} textAnchor="middle" className="fig-note" style={{ fill: 'var(--fig-art)' }}>
          chloridsensibel
        </text>
        <text x={X0 + 40 * SCALE} y={38} textAnchor="middle" className="fig-note" style={{ fill: 'var(--fig-ven)' }}>
          chloridresistent
        </text>
        <circle cx={X0 + Math.min(60, urineCl) * SCALE} cy={50} r={6} fill="var(--brand)" />
        <text x={X0 + 30 * SCALE} y={94} textAnchor="middle" className="fig-note">
          Urinchlorid [mmol/l], gemessen ohne laufende Diuretikatherapie
        </text>

        {matching.map((c, i) => {
          const y = 116 + i * 68
          return (
            <g key={c.id}>
              <rect x={16} y={y} width={W - 32} height={60} rx={6} fill="none" stroke="var(--fig-line)" strokeWidth={0.5} />
              <text x={28} y={y + 20} className="fig-value">
                {c.label}
              </text>
              <text x={W - 28} y={y + 20} textAnchor="end" className="fig-note" style={{ fill: 'var(--brand)' }}>
                Urinchlorid etwa {de(c.urineChloride)} mmol/l
              </text>
              <text x={28} y={y + 38} className="fig-note">
                {c.mechanism}
              </text>
              <text x={28} y={y + 54} className="fig-note" style={{ fill: 'var(--muted)' }}>
                Behandlung: {c.therapy}
              </text>
            </g>
          )
        })}

        <text x={16} y={H - 42} className="fig-note">
          Bei einem Bikarbonat von {de(hco3)} mmol/l ist ein PaCO₂ um {de(paco2, 1)} kPa zu erwarten; mehr als etwa 7,5 kPa
        </text>
        <text x={16} y={H - 24} className="fig-note">
          wird kaum erreicht, weil die Hypoxie die Hypoventilation begrenzt.
        </text>
        <text x={16} y={H - 6} className="fig-note" style={{ fill: type === 'chloridsensibel' ? 'var(--brand)' : 'var(--muted)' }}>
          {type === 'chloridsensibel'
            ? `Chloriddefizit eines 70 kg schweren Patienten in dieser Größenordnung: etwa ${de(deficit)} mmol`
            : 'Kochsalz behebt diese Form nicht; behandelt wird die zugrunde liegende Störung.'}
        </text>
      </svg>

      <div className="controls">
        <Slider label="Urinchlorid" min={0} max={60} step={5} value={urineCl} onChange={setUrineCl} format={(v) => `${v} mmol/l`} />
        <Slider label="Bikarbonat" min={26} max={50} step={2} value={hco3} onChange={setHco3} format={(v) => `${v} mmol/l`} />
        <p className="muted small">
          Das Urinchlorid trennt die beiden Gruppen zuverlässiger als das Urinnatrium, weil Natrium bei Erbrechen zusammen mit
          Bikarbonat ausgeschieden wird und dann trotz Volumenmangel hoch ist. Unter laufender Diuretikatherapie ist der Wert nicht
          verwertbar.
        </p>
      </div>
    </Figure>
  )
}
