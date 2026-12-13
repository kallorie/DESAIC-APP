import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { Axes } from '../physio/lib/chart'
import { de, scales, type Frame } from '../physio/lib/scale'
import { COAG, coagCriticalAt, coagLevel, type CoagKey } from './models/fluid'

/**
 * Verdünnungskoagulopathie: Wird Blutverlust nur mit Erythrozyten und
 * zellfreien Lösungen ersetzt, fällt zuerst das Fibrinogen unter den
 * kritischen Wert, danach die Faktoren des Prothrombinkomplexes und zuletzt
 * die Thrombozyten. Darstellung in Prozent des Ausgangswerts.
 */

const f: Frame = { w: 470, h: 270, pad: { l: 56, r: 14, t: 16, b: 46 }, x: [0, 2], y: [0, 100] }
const { sx, sy } = scales(f)
const LINES: { k: CoagKey; t: string; c: string }[] = [
  { k: 'fibrinogen', t: 'Fibrinogen', c: 'var(--fig-art)' },
  { k: 'quick', t: 'Quick (Faktoren)', c: 'var(--fig-ven)' },
  { k: 'platelets', t: 'Thrombozyten', c: 'var(--fig-cond)' },
]
const X = Array.from({ length: 41 }, (_, i) => i * 0.05)

export default function FlDilutionCoag(props: FigureProps) {
  const [rep, setRep] = useState(0.8)
  return (
    <Figure title="Verdünnungskoagulopathie" interactive {...props}>
      <svg viewBox="0 0 720 270" className="chart" role="img" aria-label={`Nach ${de(rep, 2)} ersetzten Blutvolumina`}>
        <Axes
          f={f}
          xTicks={[0, 0.5, 1, 1.5, 2]}
          yTicks={[0, 25, 50, 75, 100]}
          xLabel="ersetzte Blutvolumina"
          yLabel="% des Ausgangswerts"
          xFormat={(v) => de(v, 1)}
        >
          <path
            d={X.map((x, i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(Math.exp(-x) * 100).toFixed(1)}`).join('')}
            fill="none"
            stroke="var(--text)"
            strokeWidth={2.2}
          />
          {LINES.map((l) => {
            const crit = coagCriticalAt(l.k)
            const y = sy((COAG[l.k].critical / COAG[l.k].start) * 100)
            return (
              <g key={l.k}>
                <line x1={sx(0)} x2={sx(2)} y1={y} y2={y} stroke={l.c} strokeWidth={1.6} strokeDasharray="5 4" />
                <circle cx={sx(crit)} cy={y} r={5} fill={l.c} />
                <text x={sx(crit) + 8} y={y - 6} className="fig-note" style={{ fill: l.c }}>
                  {l.t}
                </text>
              </g>
            )
          })}
          <line x1={sx(rep)} x2={sx(rep)} y1={sy(0)} y2={sy(100)} stroke="var(--text)" strokeDasharray="4 3" />
        </Axes>
        <g transform="translate(500 40)">
          {LINES.map((l, i) => {
            const v = coagLevel(l.k, rep)
            const low = v < COAG[l.k].critical
            return (
              <g key={l.k} transform={`translate(0 ${i * 62})`}>
                <text x={0} y={0} className="fig-note" style={{ fill: l.c }}>
                  {l.t}
                </text>
                <text x={0} y={24} className="fig-value" style={{ fontSize: 18, fill: low ? 'var(--bad)' : 'var(--text)' }}>
                  {de(v, l.k === 'fibrinogen' ? 1 : 0)} {COAG[l.k].unit}
                </text>
                <text x={0} y={42} className="fig-note">
                  {low
                    ? 'unter kritischem Wert'
                    : `kritisch unter ${de(COAG[l.k].critical, l.k === 'fibrinogen' ? 1 : 0)} ${COAG[l.k].unit}`}
                </text>
              </g>
            )
          })}
        </g>
      </svg>
      <div className="controls">
        <Slider label="Ersetzte Blutvolumina" min={0} max={2} step={0.05} value={rep} onChange={setRep} format={(v) => de(v, 2)} />
        <p className="muted small">
          Auswaschmodell bei Ausgangswerten von 3 g/l Fibrinogen, 100 % Quick und 250/nl Thrombozyten; Punkte markieren die kritische
          Schwelle. Hydroxyethylstärke senkt das Fibrinogen zusätzlich, Hypothermie, Azidose und Hypokalzämie verschlechtern die Funktion.
        </p>
      </div>
    </Figure>
  )
}
