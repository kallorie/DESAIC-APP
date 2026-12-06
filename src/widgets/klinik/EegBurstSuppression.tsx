import { useMemo, useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { EEG_STATES, burstSuppressionTrace, suppressionFromSupply, suppressionRatio } from './models/eeg'

/**
 * Burst Suppression: Bursts wechseln mit Phasen elektrischer Stille. Der
 * Regler verstellt das Verhältnis von Energieangebot zu Bedarf; daraus folgt
 * der suppressierte Anteil, der als Suppression Ratio angezeigt wird.
 */

const W = 620
const H = 240
const P = { l: 54, r: 104, t: 18, b: 52 }
const SECONDS = 24
const FS = 100
const UV_MAX = 100
const THRESHOLD = 5

const NARKOSE = EEG_STATES[2]
const de = (v: number, d = 0) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

export default function EegBurstSuppression(props: FigureProps) {
  const [supply, setSupply] = useState(0.35)

  const ratio = suppressionFromSupply(supply)
  const { trace, measured } = useMemo(() => {
    const trace = burstSuppressionTrace(NARKOSE, ratio, SECONDS, FS, 7)
    return { trace, measured: suppressionRatio(trace, FS, THRESHOLD) }
  }, [ratio])

  const x = (t: number) => P.l + (t / SECONDS) * (W - P.l - P.r)
  const mid = P.t + (H - P.t - P.b) / 2
  const y = (v: number) => mid - (Math.max(-UV_MAX, Math.min(UV_MAX, v)) / UV_MAX) * ((H - P.t - P.b) / 2)
  const path = trace.map((v, i) => `${i ? 'L' : 'M'}${x(i / FS).toFixed(1)},${y(v).toFixed(1)}`).join('')

  return (
    <Figure title="Burst Suppression und ihr Maß" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Suppressionsanteil ${de(measured * 100)} Prozent`}>
        <line x1={P.l} x2={W - P.r} y1={mid} y2={mid} className="grid" />
        {[-THRESHOLD, THRESHOLD].map((v) => (
          <line key={v} x1={P.l} x2={W - P.r} y1={y(v)} y2={y(v)} className="fig-dash" />
        ))}
        <text x={W - P.r + 6} y={y(0) + 4} className="fig-note">
          Schwelle ± {THRESHOLD} µV
        </text>
        {[-50, -25, 0, 25, 50].map((v) => (
          <text key={v} x={P.l - 8} y={y(v) + 4} textAnchor="end" className="tick">
            {v}
          </text>
        ))}
        <text className="axis-label" transform={`translate(14 ${mid}) rotate(-90)`} textAnchor="middle">
          Spannung [µV]
        </text>
        <path d={path} className="fig-art" strokeWidth={1.3} />
        {[0, 4, 8, 12, 16, 20, 24].map((t) => (
          <text key={t} x={x(t)} y={H - P.b + 18} textAnchor="middle" className="tick">
            {t}
          </text>
        ))}
        <text x={(W - P.r + P.l) / 2} y={H - 10} textAnchor="middle" className="axis-label">
          Zeit [s]
        </text>
      </svg>
      <div className="controls">
        <Slider
          label="Gedeckter Anteil des zerebralen Energiebedarfs"
          value={supply}
          min={0.05}
          max={1}
          step={0.05}
          format={(v) => `${Math.round(v * 100)} %`}
          onChange={setSupply}
        />
        <div className="readout">
          <div>
            <span className="muted small">Suppression Ratio</span>
            <strong>{de(measured * 100)} %</strong>
            <div className="meter">
              <div className="meter-fill" style={{ width: `${measured * 100}%`, background: 'var(--fig-art)' }} />
            </div>
          </div>
          <div>
            <span className="muted small">Zustand</span>
            <strong>{ratio === 0 ? 'keine Suppression' : ratio > 0.8 ? 'nahe Nulllinie' : 'Burst Suppression'}</strong>
          </div>
        </div>
        <p className="muted small">
          Schematisch nach dem Stoffwechselmodell: Bursts verbrauchen das verfügbare ATP, danach bleibt das Neuron still, bis die
          Vorräte für den nächsten Burst reichen. Sinkt das Angebot weiter, werden die stillen Phasen länger. Darum entsteht
          dasselbe Bild bei Überdosierung, Hypothermie, Hypoglykämie und bei zu niedrigem zerebralem Sauerstoffangebot.
        </p>
      </div>
    </Figure>
  )
}
