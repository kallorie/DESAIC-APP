import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { AIRWAY_RATES, BEDSIDE_TESTS, expectedEvents, npv, ppv, testCounts } from './models/airway'

/**
 * Warum die Bedside-Tests den schwierigen Atemweg nicht aussieben: 1000
 * Patienten als Punktefeld, aufgeteilt in richtig und falsch Vorhergesagte.
 */

const W = 680
const H = 440
const COLS = 40
const ROWS = 25
const DOT = 13
const GRID_X = 24
const GRID_Y = 54

export default function AirwayPrediction(props: FigureProps) {
  const [id, setId] = useState(BEDSIDE_TESTS[0].id)
  const [prevPct, setPrevPct] = useState(6)
  const test = BEDSIDE_TESTS.find((t) => t.id === id) ?? BEDSIDE_TESTS[0]
  const prev = prevPct / 100
  const c = testCounts(test.sens, test.spec, prev)
  const positive = ppv(test.sens, test.spec, prev)
  const negative = npv(test.sens, test.spec, prev)

  // Reihenfolge der Punkte: richtig positiv, falsch negativ, falsch positiv, Rest.
  const tp = Math.round(c.truePositive)
  const fn = Math.round(c.falseNegative)
  const fp = Math.round(c.falsePositive)
  const kind = (i: number) => (i < tp ? 'tp' : i < tp + fn ? 'fn' : i < tp + fn + fp ? 'fp' : 'tn')
  const fill = { tp: 'var(--fig-art)', fn: 'var(--warn)', fp: 'var(--fig-ven)', tn: 'var(--fig-fill)' }

  const pct = (v: number) => `${(v * 100).toLocaleString('de-DE', { maximumFractionDigits: 0 })} %`

  return (
    <Figure title="Was ein auffälliger Atemwegstest wirklich bedeutet" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`${test.label}: positiver Vorhersagewert ${pct(positive)}`}>
        <text x={GRID_X} y={24} className="fig-label">
          1000 Patienten, {prevPct.toLocaleString('de-DE')} % davon schwer zu intubieren
        </text>
        <text x={GRID_X} y={42} className="fig-note">
          {test.label}: Sensitivität {pct(test.sens)}, Spezifität {pct(test.spec)}
        </text>
        {Array.from({ length: COLS * ROWS }, (_, i) => {
          const k = kind(i) as keyof typeof fill
          return (
            <rect
              key={i}
              x={GRID_X + (i % COLS) * DOT}
              y={GRID_Y + Math.floor(i / COLS) * DOT}
              width={DOT - 3}
              height={DOT - 3}
              rx={2}
              fill={fill[k]}
              stroke="var(--fig-line)"
              strokeWidth={k === 'tn' ? 0.5 : 0}
            />
          )
        })}

        {[
          { k: 'tp', label: `${tp} erkannt`, note: 'Test positiv, wirklich schwierig' },
          { k: 'fn', label: `${fn} übersehen`, note: 'Test unauffällig, trotzdem schwierig' },
          { k: 'fp', label: `${fp} Fehlalarme`, note: 'Test positiv, Intubation problemlos' },
        ].map((l, i) => (
          <g key={l.k} transform={`translate(${GRID_X + i * 220} ${GRID_Y + ROWS * DOT + 26})`}>
            <rect width={11} height={11} y={-10} rx={2} fill={fill[l.k as keyof typeof fill]} />
            <text x={18} className="fig-label">
              {l.label}
            </text>
            <text x={18} y={16} className="fig-note">
              {l.note}
            </text>
          </g>
        ))}
      </svg>

      <div className="controls">
        <div className="segmented">
          {BEDSIDE_TESTS.map((t) => (
            <button key={t.id} type="button" className={t.id === id ? 'is-active' : ''} onClick={() => setId(t.id)}>
              {t.label}
            </button>
          ))}
        </div>
        <Slider
          label="Anteil schwieriger Intubationen in der Abteilung"
          value={prevPct}
          min={1}
          max={30}
          step={1}
          unit="%"
          onChange={setPrevPct}
        />
        <div className="readout">
          <div>
            <span className="fig-value">{pct(positive)}</span>
            <span>der positiv Getesteten sind wirklich schwierig</span>
          </div>
          <div>
            <span className="fig-value">{pct(1 - negative)}</span>
            <span>der unauffällig Getesteten sind es trotzdem</span>
          </div>
        </div>
        <p className="fig-note">{test.note}</p>
        <p className="fig-note">
          Zum Vergleich, auf 10 000 Narkosen gerechnet:{' '}
          {AIRWAY_RATES.filter((r) => ['dl', 'imv', 'cico'].includes(r.id))
            .map(
              (r) =>
                `${r.label} ${expectedEvents(10000, r.oneIn).toLocaleString('de-DE', { maximumFractionDigits: 1 })}×`,
            )
            .join(', ')}
          .
        </p>
      </div>
    </Figure>
  )
}
