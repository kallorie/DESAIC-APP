import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { Axes } from '../physio/lib/chart'
import { de, scales, type Frame } from '../physio/lib/scale'
import { netDepression, opioidEffect } from './models/prepacu'

/**
 * Remorphinisierung: Naloxon wirkt nur etwa 30–45 min. Hat das Opioid eine
 * längere Wirkdauer, steigt die Atemdepression nach Abklingen des
 * Antagonisten wieder an. Schematische relative Wirkung, Opioid zum
 * Zeitpunkt 0 überdosiert.
 */

const f: Frame = { w: 470, h: 270, pad: { l: 56, r: 14, t: 16, b: 46 }, x: [0, 240], y: [0, 1] }
const { sx, sy } = scales(f)
const THRESH = 0.5
const T = Array.from({ length: 121 }, (_, i) => i * 2)

export default function PacuRenarcotization(props: FigureProps) {
  const [hl, setHl] = useState(180)
  const [tn, setTn] = useState(20)
  const path = (fn: (t: number) => number) => T.map((t, i) => `${i ? 'L' : 'M'}${sx(t).toFixed(1)},${sy(fn(t)).toFixed(1)}`).join('')
  const after = T.filter((t) => t > tn + 5)
  const relapse = after.find((t) => netDepression(t, hl, tn) > THRESH)
  return (
    <Figure title="Naloxon und Remorphinisierung" interactive {...props}>
      <svg
        viewBox="0 0 720 270"
        className="chart"
        role="img"
        aria-label={relapse ? `Erneute Atemdepression nach ${relapse} min` : 'Keine erneute Atemdepression'}
      >
        <Axes
          f={f}
          xTicks={[0, 60, 120, 180, 240]}
          yTicks={[0, 0.5, 1]}
          xLabel="Minuten nach Opioidgabe"
          yLabel="Atemdepression (relativ)"
          yFormat={(v) => de(v, 1)}
        >
          <rect x={sx(0)} y={sy(1)} width={sx(240) - sx(0)} height={sy(THRESH) - sy(1)} fill="var(--bad)" opacity={0.08} />
          <line x1={sx(0)} x2={sx(240)} y1={sy(THRESH)} y2={sy(THRESH)} stroke="var(--bad)" strokeDasharray="5 4" />
          <text x={sx(236)} y={sy(THRESH) - 6} textAnchor="end" className="fig-note" style={{ fill: 'var(--bad)' }}>
            klinisch relevante Atemdepression
          </text>
          <path d={path((t) => opioidEffect(t, hl))} fill="none" stroke="var(--fig-line)" strokeWidth={1.6} strokeDasharray="6 4" />
          <path d={path((t) => netDepression(t, hl, tn))} fill="none" stroke={relapse ? 'var(--bad)' : 'var(--brand)'} strokeWidth={2.4} />
          <line x1={sx(tn)} x2={sx(tn)} y1={sy(0)} y2={sy(1)} stroke="var(--fig-ven)" strokeWidth={1.6} />
          <text x={sx(tn) + 4} y={sy(0.95)} className="fig-note" style={{ fill: 'var(--fig-ven)' }}>
            Naloxon
          </text>
        </Axes>
        <g transform="translate(510 50)">
          <text x={0} y={0} className="fig-note">
            gestrichelt: Opioid allein
          </text>
          <text x={0} y={20} className="fig-note">
            durchgezogen: mit Naloxon
          </text>
          <text x={0} y={60} className="fig-value" style={{ fontSize: 17, fill: relapse ? 'var(--bad)' : 'var(--brand)' }}>
            {relapse ? 'Remorphinisierung' : 'keine Remorphinisierung'}
          </text>
          <text x={0} y={82} className="fig-note">
            {relapse ? `ab etwa ${relapse} min` : 'Opioid klingt rechtzeitig ab'}
          </text>
        </g>
      </svg>
      <div className="controls">
        <Slider
          label="Wirkdauer des Opioids (Halbwertszeit)"
          min={20}
          max={240}
          step={10}
          value={hl}
          onChange={setHl}
          format={(v) => `${v} min`}
        />
        <Slider label="Zeitpunkt der Naloxongabe" min={5} max={90} step={5} value={tn} onChange={setTn} format={(v) => `${v} min`} />
        <p className="muted small">
          Schematisch. Naloxon wird verdünnt in kleinen Schritten titriert, damit die Analgesie erhalten bleibt. Nach jeder Antagonisierung
          wird mindestens so lange überwacht, bis die Opioidwirkung sicher abgeklungen ist.
        </p>
      </div>
    </Figure>
  )
}
