import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { de } from '../physio/lib/scale'
import { noninferiority, riskDifferenceCi } from './models/statistik'

/**
 * Nichtunterlegenheit: Entscheidend ist die Lage des Konfidenzintervalls der
 * Differenz zur vorab festgelegten Marge, nicht der p-Wert.
 */

const W = 720
const H = 300
const PAD = { l: 60, r: 24, t: 28, b: 86 }

export default function NoninferiorityPlot(props: FigureProps) {
  const [pNew, setPNew] = useState(0.12)
  const [pStd, setPStd] = useState(0.14)
  const [n, setN] = useState(400)
  const [margin, setMargin] = useState(0.05)

  // Differenz als Vorteil der neuen Therapie: weniger Ereignisse ist besser
  const ci = riskDifferenceCi(pStd, pNew, n)
  const verdict = noninferiority(ci.lower, ci.upper, margin)

  const span = 0.14
  const plotW = W - PAD.l - PAD.r
  const x = (v: number) => PAD.l + ((v + span) / (2 * span)) * plotW
  const yBar = PAD.t + 92
  const ticks = [-0.1, -0.05, 0, 0.05, 0.1]

  const tone =
    verdict === 'unterlegen' ? 'var(--fig-art)' : verdict === 'nicht nachgewiesen' ? 'var(--fig-tissue)' : 'var(--fig-ven)'

  return (
    <Figure title="Nichtunterlegenheit: Konfidenzintervall und Marge" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Ergebnis: ${verdict}`}>
        {ticks.map((t) => (
          <g key={t}>
            <line className="grid" x1={x(t)} x2={x(t)} y1={PAD.t} y2={PAD.t + 140} />
            <text className="tick" x={x(t)} y={PAD.t + 162} textAnchor="middle">
              {de(t * 100, 0)}
            </text>
          </g>
        ))}
        <text className="axis-label" x={PAD.l + plotW / 2} y={PAD.t + 188} textAnchor="middle">
          Unterschied der Ereignisraten in Prozentpunkten (positiv: neue Therapie besser)
        </text>

        <line x1={x(0)} x2={x(0)} y1={PAD.t} y2={PAD.t + 140} stroke="var(--fig-line)" strokeWidth={1.4} />
        <text className="fig-note" x={x(0)} y={PAD.t - 10} textAnchor="middle">
          kein Unterschied
        </text>
        <line className="fig-dash" x1={x(-margin)} x2={x(-margin)} y1={PAD.t} y2={PAD.t + 140} />
        <text className="fig-note" x={x(-margin) - 8} y={PAD.t + 136} textAnchor="end">
          Marge −{de(margin * 100, 1)}
        </text>

        <line x1={x(ci.lower)} x2={x(ci.upper)} y1={yBar} y2={yBar} stroke={tone} strokeWidth={5} />
        <line x1={x(ci.lower)} x2={x(ci.lower)} y1={yBar - 10} y2={yBar + 10} stroke={tone} strokeWidth={3} />
        <line x1={x(ci.upper)} x2={x(ci.upper)} y1={yBar - 10} y2={yBar + 10} stroke={tone} strokeWidth={3} />
        <circle cx={x(ci.diff)} cy={yBar} r={6} fill={tone} />
        <text className="fig-value" x={PAD.l} y={PAD.t + 220}>
          Punktschätzer {de(ci.diff * 100, 1)} · 95-%-Intervall {de(ci.lower * 100, 1)} bis {de(ci.upper * 100, 1)} Prozentpunkte
        </text>
        <text className="fig-value" x={PAD.l} y={PAD.t + 244} style={{ fill: tone }}>
          Ergebnis: {verdict}
        </text>
      </svg>
      <div className="controls">
        <Slider label="Ereignisrate der neuen Therapie" value={pNew} min={0.04} max={0.24} step={0.01} format={(v) => `${de(v * 100, 0)} %`} onChange={setPNew} />
        <Slider label="Ereignisrate des Standards" value={pStd} min={0.04} max={0.24} step={0.01} format={(v) => `${de(v * 100, 0)} %`} onChange={setPStd} />
        <Slider label="Fallzahl je Gruppe" value={n} min={100} max={2000} step={50} unit="" onChange={setN} />
        <Slider label="Nichtunterlegenheitsmarge" value={margin} min={0.01} max={0.1} step={0.005} format={(v) => `${de(v * 100, 1)} Prozentpunkte`} onChange={setMargin} />
        <p className="muted small">
          Nichtunterlegen heißt: Die untere Grenze des Intervalls liegt oberhalb der Marge. Liegt sie zugleich über null, ist die neue
          Therapie sogar überlegen. Ein breites Intervall bei kleiner Fallzahl führt zu „nicht nachgewiesen“, auch wenn der
          Punktschätzer günstig aussieht.
        </p>
      </div>
    </Figure>
  )
}
