import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { de } from './lib/pkScale'
import { FIBRE_TYPES, blockedFibres } from './models/lokalanaesthetika'

/**
 * Nicht jede Faser braucht dieselbe Konzentration. Daraus folgt die
 * Reihenfolge am Patienten: zuerst warm, dann schmerzfrei, zuletzt schwach.
 */

const W = 690
const H = 316
const P = { l: 70, r: 44, t: 84 }
const ROW = 36
const BAR_MAX = 300

const ORDER = [...FIBRE_TYPES].sort((a, b) => a.cm - b.cm)

export default function LaDifferentialBlock(props: FigureProps) {
  const [conc, setConc] = useState(1.2)
  const blocked = new Set(blockedFibres(conc).map((f) => f.id))
  const scale = (v: number) => (v / 3.2) * BAR_MAX

  return (
    <Figure title="Differenzialblock der Nervenfasern" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Blockierte Fasern bei relativer Konzentration ${de(conc, 1)}`}>
        <text x={P.l} y={26} className="fig-label">
          Konzentration, die zur Blockade nötig ist
        </text>
        <text x={P.l} y={46} className="fig-note">
          relativ zur C-Faser; gefüllt bedeutet bei der eingestellten Konzentration blockiert
        </text>
        {ORDER.map((fibre, i) => {
          const y = P.t + i * ROW
          const isBlocked = blocked.has(fibre.id)
          return (
            <g key={fibre.id}>
              <text x={P.l - 12} y={y + 14} textAnchor="end" className="fig-label">
                {fibre.label}
              </text>
              <rect
                x={P.l}
                y={y}
                width={scale(fibre.cm)}
                height={20}
                rx={2}
                fill={isBlocked ? 'var(--fig-art)' : 'var(--fig-fill)'}
                stroke="var(--fig-line)"
                strokeWidth={0.7}
              />
              <text x={W - P.r} y={y + 14} textAnchor="end" className="fig-note">
                {fibre.diameter}
                {fibre.myelin ? ' · myelinisiert' : ' · marklos'}
              </text>
            </g>
          )
        })}
        <line x1={P.l + scale(conc)} x2={P.l + scale(conc)} y1={P.t - 12} y2={P.t + ORDER.length * ROW - 6} stroke="var(--fig-line)" strokeWidth={1.6} />
        {ORDER.map((fibre, i) => (
          <text
            key={`f-${fibre.id}`}
            x={P.l + scale(fibre.cm) + 12}
            y={P.t + i * ROW + 14}
            className="fig-note"
            paintOrder="stroke"
            stroke="var(--surface)"
            strokeWidth={4}
          >
            {fibre.func}
          </text>
        ))}
        <text
          x={P.l + scale(conc) + (scale(conc) > BAR_MAX * 0.6 ? -6 : 6)}
          y={P.t - 16}
          textAnchor={scale(conc) > BAR_MAX * 0.6 ? 'end' : 'start'}
          className="fig-value"
        >
          eingestellte Konzentration
        </text>
      </svg>

      <div className="controls">
        <Slider
          label="Konzentration am Nerv, relativ zur C-Faser"
          value={conc}
          min={0.3}
          max={3.2}
          step={0.1}
          format={(v) => de(v, 1)}
          onChange={setConc}
        />
        <div className="readout">
          <div>
            <span className="fig-value">{blocked.size} von {FIBRE_TYPES.length}</span>
            <span>Faserklassen blockiert</span>
          </div>
          <div>
            <span className="fig-value">{blocked.has('aalpha') ? 'ja' : 'nein'}</span>
            <span>Motorik betroffen</span>
          </div>
        </div>
        <p className="fig-note">
          Die Reihenfolge erklärt den Alltag: Der Patient spürt zuerst die Wärme im Bein, weil die sympathischen B-Fasern
          als Erste ausfallen, dann verschwindet der Schmerz, und erst bei höherer Konzentration wird das Bein schwer.
          Eine verdünnte Lösung in der Epiduralanalgesie nutzt genau diesen Abstand, um die Motorik zu schonen.
        </p>
      </div>
    </Figure>
  )
}
