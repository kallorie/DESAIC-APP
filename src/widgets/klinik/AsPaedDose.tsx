import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { PAED_ANALGESICS, paedDose } from './models/akutschmerz'

/**
 * Gewichtsbezogene Analgetikadosierung im Kindesalter. Jede Dosis wird aus dem
 * Körpergewicht berechnet; bei größeren Kindern begrenzt die Erwachsenendosis
 * das Ergebnis.
 */

const X0 = 46
const W = 300
const ROW = 40

function fmt(v: number): string {
  const digits = v < 1 ? 2 : v < 10 ? 1 : 0
  return v.toLocaleString('de-DE', { minimumFractionDigits: digits, maximumFractionDigits: digits })
}

export default function AsPaedDose(props: FigureProps) {
  const [weight, setWeight] = useState(20)
  const rows = PAED_ANALGESICS.map((d) => ({ drug: d, dose: paedDose(d, weight) }))
  const maxSingle = Math.max(...rows.map((r) => r.dose.single))
  const H = 40 + rows.length * ROW + 34
  return (
    <Figure title="Analgetikadosierung nach Körpergewicht im Kindesalter" interactive {...props}>
      <svg viewBox={`0 0 720 ${H}`} className="chart" role="img" aria-label={`Einzeldosen für ein Kind mit ${weight} kg`}>
        <text x={X0} y={22} className="fig-label">
          Einzeldosis
        </text>
        <text x={X0 + W + 16} y={22} className="fig-label">
          Substanz und Tagesmaximum
        </text>
        {rows.map((r, i) => {
          const y = 40 + i * ROW
          const bar = Math.max(3, (r.dose.single / maxSingle) * W)
          const opioid = r.drug.perKg < 1
          return (
            <g key={r.drug.id}>
              <rect x={X0} y={y} width={bar} height={22} rx={4} fill={opioid ? 'var(--fig-art)' : 'var(--fig-ven)'} opacity={0.8} />
              <text
                x={bar > 80 ? X0 + 8 : X0 + bar + 8}
                y={y + 16}
                className="fig-value"
                style={{ fontSize: 13, fill: bar > 80 ? 'var(--surface)' : 'var(--text)' }}
              >
                {fmt(r.dose.single)} mg
              </text>
              <text x={X0 + W + 16} y={y + 16} className="fig-note">
                {r.drug.name} {r.drug.route} · alle {r.drug.intervalH} h · max. {fmt(r.dose.maxDaily)} mg/d
                {r.dose.capped ? ' (Erwachsenendosis)' : ''}
              </text>
            </g>
          )
        })}
        <text x={X0} y={H - 12} className="fig-note">
          {weight.toLocaleString('de-DE')} kg · Opioide rot, Nichtopioide blau · Opioiddosen werden titriert, nicht als Bolus gegeben
        </text>
      </svg>
      <div className="controls">
        <Slider label="Körpergewicht" min={3} max={50} step={1} value={weight} onChange={setWeight} format={(v) => `${v} kg`} />
        <p className="muted small">
          Die Werte gelten jenseits der Neugeborenenperiode. Säuglinge unter 3 Monaten erhalten etwa die halbe Opioiddosis und werden
          wegen der unreifen Atemregulation kontinuierlich überwacht; Ibuprofen und Metamizol sind erst ab 3 Monaten zugelassen.
        </p>
      </div>
    </Figure>
  )
}
