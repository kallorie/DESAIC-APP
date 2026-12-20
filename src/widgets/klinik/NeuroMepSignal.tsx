import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { mepAmplitude } from './models/neuro'

/** Einfluss der Narkoseführung auf die Amplitude motorisch evozierter Potenziale. */

const W = 720
const H = 340
const PAD = { l: 64, r: 20, t: 24, b: 96 }

export default function NeuroMepSignal(props: FigureProps) {
  const [mac, setMac] = useState(0)
  const [propofol, setPropofol] = useState(3)
  const [n2o, setN2o] = useState(0)
  const [block, setBlock] = useState(0)

  const r = mepAmplitude({ mac, propofol, n2o, block })

  const plotW = W - PAD.l - PAD.r
  const plotH = H - PAD.t - PAD.b
  const y = (v: number) => PAD.t + plotH - v * plotH
  const ticks = [0, 0.25, 0.5, 0.75, 1]

  const barX = PAD.l + plotW * 0.1
  const barW = plotW * 0.18
  const tone = r.usable ? 'var(--fig-ven)' : 'var(--fig-art)'

  const dominantText: Record<typeof r.dominant, string> = {
    volatil: 'Das volatile Anästhetikum dämpft am stärksten.',
    propofol: 'Propofol dämpft am stärksten – hier ist noch Spielraum nach oben.',
    lachgas: 'Lachgas dämpft am stärksten und wird bei Neuromonitoring vermieden.',
    relaxans: 'Die neuromuskuläre Blockade dämpft am stärksten.',
    keiner: 'Keine der Größen dämpft das Signal nennenswert.',
  }

  return (
    <Figure title="Narkose und motorisch evozierte Potenziale" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Amplitude ${Math.round(r.amplitude * 100)} Prozent`}>
        {ticks.map((t) => (
          <g key={t}>
            <line className="grid" x1={PAD.l} x2={W - PAD.r} y1={y(t)} y2={y(t)} />
            <text className="tick" x={PAD.l - 8} y={y(t) + 4} textAnchor="end">
              {Math.round(t * 100)}
            </text>
          </g>
        ))}
        <text className="axis-label" x={18} y={PAD.t + plotH / 2} transform={`rotate(-90 18 ${PAD.t + plotH / 2})`} textAnchor="middle">
          Amplitude (% vom Ausgangswert)
        </text>

        <line className="fig-dash" x1={PAD.l} x2={W - PAD.r} y1={y(0.3)} y2={y(0.3)} />
        <text className="fig-note" x={W - PAD.r} y={y(0.3) - 8} textAnchor="end">
          unter 30 % nicht mehr sicher beurteilbar
        </text>

        <rect x={barX} width={barW} y={y(r.amplitude)} height={Math.max(1, y(0) - y(r.amplitude))} fill={tone} opacity={0.8} />
        <text className="fig-value" x={barX + barW + 16} y={y(r.amplitude) + 6} style={{ fill: tone }}>
          {Math.round(r.amplitude * 100)} % · {r.usable ? 'beurteilbar' : 'nicht beurteilbar'}
        </text>
        <text className="fig-note" x={barX} y={PAD.t + plotH + 26}>
          {dominantText[r.dominant]}
        </text>
      </svg>
      <div className="controls">
        <Slider label="volatiles Anästhetikum" value={mac} min={0} max={1.2} step={0.1} format={(v) => `${v.toFixed(1).replace('.', ',')} MAC`} onChange={setMac} />
        <Slider label="Propofol am Wirkort" value={propofol} min={0} max={8} step={0.5} format={(v) => `${v.toFixed(1).replace('.', ',')} µg/ml`} onChange={setPropofol} />
        <Slider label="Lachgas" value={n2o} min={0} max={60} step={5} unit=" %" onChange={setN2o} />
        <Slider label="neuromuskuläre Blockade" value={block} min={0} max={1} step={0.05} format={(v) => `${Math.round(v * 100)} % blockiert`} onChange={setBlock} />
        <p className="muted small">
          Modellhafte Darstellung der bekannten Rangfolge, keine Gerätekennlinie. Sie erklärt die Standardführung bei Neuromonitoring:
          totale intravenöse Anästhesie, kein Lachgas, keine oder nur eine partielle Relaxierung nach Einleitung.
        </p>
      </div>
    </Figure>
  )
}
