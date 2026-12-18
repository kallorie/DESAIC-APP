import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { CYP2D6_GROUPS, morphineFromCodeine } from './models/pkpd'

/**
 * Codein ist ein Prodrug: Erst CYP2D6 bildet daraus Morphin. Je nach Genotyp
 * entsteht aus derselben Dosis fast nichts oder ein Vielfaches des Erwarteten.
 * Das erklärt sowohl die fehlende Wirkung als auch die Todesfälle bei Kindern.
 */

const W = 700
const H = 340
const X0 = 220
const BAR = 400
const TOP = 86
const ROW = 50
const MAX_MG = 16
const de = (v: number, d = 0) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

export default function Cyp2d6Codeine(props: FigureProps) {
  const [dose, setDose] = useState(60)

  const werte = CYP2D6_GROUPS.map((g) => ({ g, morphin: morphineFromCodeine(dose, g.id) }))
  const normal = morphineFromCodeine(dose, 'normal')
  const scale = (mg: number) => Math.min(1, mg / MAX_MG) * BAR

  return (
    <Figure title="CYP2D6: aus Codein gebildetes Morphin" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Gebildetes Morphin nach CYP2D6-Phänotyp">
        <text x={16} y={24} className="fig-label">
          Aus {de(dose)} mg Codein gebildetes Morphin
        </text>
        <text x={16} y={44} className="fig-note">
          Der normale Metabolisierer wandelt etwa ein Zehntel der Dosis um; die Prozentangabe ist der Bevölkerungsanteil.
        </text>

        {werte.map(({ g, morphin }, i) => {
          const y = TOP + i * ROW
          const tone = g.id === 'ultraschnell' ? 'var(--bad)' : g.id === 'normal' ? 'var(--brand)' : 'var(--fig-ven)'
          return (
            <g key={g.id}>
              <text x={X0 - 12} y={y + 15} textAnchor="end" className="fig-value">
                {g.label}
              </text>
              <text x={X0 - 12} y={y + 31} textAnchor="end" className="fig-note">
                {de(g.share * 100)} % der Bevölkerung
              </text>
              <rect x={X0} y={y} width={Math.max(2, scale(morphin))} height={22} fill={tone} opacity={0.75} />
              <text x={X0 + Math.max(2, scale(morphin)) + 10} y={y + 16} className="fig-value" style={{ fill: tone }}>
                {de(morphin, 1)} mg
              </text>
            </g>
          )
        })}

        <line x1={X0 + scale(normal)} x2={X0 + scale(normal)} y1={TOP - 12} y2={TOP + 4 * ROW - 14} stroke="var(--fig-line)" strokeDasharray="4 4" />
        <text x={X0 + scale(normal)} y={TOP - 18} textAnchor="middle" className="fig-note">
          erwartete Menge
        </text>

        <text x={16} y={H - 26} className="fig-note">
          Langsame Metabolisierer erhalten kaum Analgesie, ultraschnelle ein Vielfaches des Erwarteten.
        </text>
        <text x={16} y={H - 8} className="fig-note" style={{ fill: 'var(--bad)' }}>
          Deshalb ist Codein bei Kindern und bei Stillenden nicht mehr zugelassen; dasselbe Prinzip gilt für Tramadol.
        </text>
      </svg>

      <div className="controls">
        <Slider label="Codeindosis" value={dose} min={15} max={120} step={15} unit="mg" onChange={setDose} />
        <p className="muted small">
          Die Umwandlungsrate ist eine Größenordnung, keine individuelle Vorhersage. Entscheidend ist das Prinzip des Prodrugs: Die
          Wirkung hängt nicht von der verabreichten Substanz ab, sondern von einem Enzym, dessen Aktivität um mehr als das
          Fünfzigfache streut. Morphin, Hydromorphon und Oxycodon sind davon nicht oder kaum betroffen.
        </p>
      </div>
    </Figure>
  )
}
