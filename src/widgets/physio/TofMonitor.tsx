import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { tofCount, tofRatio, trainOfFour, twitchHeight } from './models/neuro'

/**
 * Train-of-four am Monitor: Rezeptorbesetzung bestimmt Zuckungshöhe, Fade und
 * die Zahl der sichtbaren Antworten.
 */

const W = 560
const H = 300
const PAD = { l: 48, r: 16, t: 24, b: 56 }

const de = (v: number, d = 0) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

export default function TofMonitor(props: FigureProps) {
  const [occupancy, setOccupancy] = useState(0.8)
  const [kind, setKind] = useState<'nondepolarising' | 'depolarising'>('nondepolarising')

  const twitches = trainOfFour(occupancy, kind)
  const ratio = tofRatio(twitches)
  const count = tofCount(twitches)
  const single = twitchHeight(occupancy)

  const plotH = H - PAD.t - PAD.b
  const barW = 34
  const gap = 26
  const x0 = PAD.l + 40
  const base = PAD.t + plotH

  const beurteilung =
    count === 0
      ? 'tiefe Blockade: keine Antwort, Beurteilung nur über die Post-Tetanic Count'
      : kind === 'depolarising'
        ? 'Phase-I-Block: alle Antworten gleich hoch, kein Fade, keine Antagonisierung mit Neostigmin'
        : ratio >= 0.9
          ? 'ausreichend erholt: TOF-Ratio ≥ 0,9, Extubation vertretbar'
          : ratio >= 0.4
            ? 'Restblockade: Antagonisierung mit Neostigmin möglich, mit Sugammadex sicher'
            : 'tiefe bis mittlere Blockade: chirurgische Relaxierung'

  return (
    <Figure title="Train-of-four" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Train-of-four, ${count} Antworten, Ratio ${de(ratio * 100)} Prozent`}>
        {[0, 0.5, 1].map((v) => (
          <g key={v}>
            <line x1={PAD.l} x2={W - PAD.r} y1={base - v * plotH} y2={base - v * plotH} className="grid" />
            <text x={PAD.l - 8} y={base - v * plotH + 4} textAnchor="end" className="tick">
              {v * 100}
            </text>
          </g>
        ))}
        <text className="axis-label" transform={`translate(13 ${PAD.t + plotH / 2}) rotate(-90)`} textAnchor="middle">
          Zuckung [%]
        </text>

        {/* Ausgangshöhe */}
        <line x1={PAD.l} x2={W - PAD.r} y1={base - plotH} y2={base - plotH} className="fig-dash" />

        {twitches.map((t, i) => {
          const x = x0 + i * (barW + gap)
          const h = t * plotH
          return (
            <g key={i}>
              <rect x={x} y={base - h} width={barW} height={h} fill={t >= 0.1 ? 'var(--fig-art)' : 'var(--border)'} opacity={t >= 0.1 ? 0.85 : 1} />
              <text x={x + barW / 2} y={base + 18} textAnchor="middle" className="fig-label">
                T{i + 1}
              </text>
              {t >= 0.1 && (
                <text x={x + barW / 2} y={base - h - 6} textAnchor="middle" className="fig-value">
                  {de(t * 100)} %
                </text>
              )}
            </g>
          )
        })}

        <text x={W - PAD.r} y={PAD.t - 8} textAnchor="end" className="fig-label">
          TOF-Count {count} · Ratio {count === 4 ? de(ratio * 100) + ' %' : 'nicht bestimmbar'}
        </text>
        <text x={PAD.l} y={H - 12} className="fig-note">
          Einzelzuckung gegenüber dem Ausgangswert: {de(single * 100)} %
        </text>
      </svg>

      <div className="controls">
        <Slider label="Besetzte Rezeptoren" value={occupancy * 100} min={0} max={100} step={1} unit="%" onChange={(v) => setOccupancy(v / 100)} />
        <div className="row">
          <button className={`btn ${kind === 'nondepolarising' ? '' : 'secondary'}`} onClick={() => setKind('nondepolarising')}>
            nichtdepolarisierend
          </button>
          <button className={`btn ${kind === 'depolarising' ? '' : 'secondary'}`} onClick={() => setKind('depolarising')}>
            depolarisierend (Phase I)
          </button>
        </div>
        <p className="muted small">{beurteilung}</p>
      </div>
    </Figure>
  )
}
