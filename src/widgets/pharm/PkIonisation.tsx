import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { ionTrapRatio, unionisedFraction } from './models/pkpd'
import { Axes } from './lib/pkChart'
import { de, path, scales, type Frame } from './lib/pkScale'

/** Ungeladener Anteil eines Pharmakons in Abhängigkeit vom pH (Henderson-Hasselbalch). */

const SUBSTANCES = [
  { name: 'Alfentanil', pKa: 6.5, kind: 'base' as const },
  { name: 'Lidocain', pKa: 7.9, kind: 'base' as const },
  { name: 'Bupivacain', pKa: 8.1, kind: 'base' as const },
  { name: 'Fentanyl', pKa: 8.4, kind: 'base' as const },
  { name: 'Thiopental', pKa: 7.6, kind: 'acid' as const },
]

const F: Frame = { w: 600, h: 320, pad: { l: 56, r: 20, t: 20, b: 50 }, x: [6.5, 8.5], y: [0, 100] }

export default function PkIonisation(props: FigureProps) {
  const [idx, setIdx] = useState(1)
  const [pH, setPH] = useState(7.4)
  const s = SUBSTANCES[idx]
  const { sx, sy } = scales(F)
  const pts = Array.from({ length: 101 }, (_, i) => {
    const p = 6.5 + i * 0.02
    return [p, unionisedFraction(s.pKa, p, s.kind) * 100] as [number, number]
  })
  const fu = unionisedFraction(s.pKa, pH, s.kind) * 100
  const trap = ionTrapRatio(s.pKa, 7.4, pH, s.kind)

  return (
    <Figure title="Ionisation und pH" interactive {...props}>
      <svg viewBox={`0 0 ${F.w} ${F.h}`} className="chart" role="img" aria-label={`${s.name}: ${de(fu)} Prozent ungeladen bei pH ${de(pH, 2)}`}>
        <Axes f={F} xTicks={[6.5, 7, 7.5, 8, 8.5]} yTicks={[0, 25, 50, 75, 100]} xLabel="pH" yLabel="ungeladener Anteil [%]" xFormat={(v) => de(v, 1)}>
          <line x1={sx(7.4)} x2={sx(7.4)} y1={F.pad.t} y2={sy(0)} className="fig-dash" />
          <text x={sx(7.4) + 4} y={F.pad.t + 10} className="fig-note">
            Plasma 7,4
          </text>
          {s.pKa >= 6.5 && s.pKa <= 8.5 && (
            <>
              <line x1={sx(s.pKa)} x2={sx(s.pKa)} y1={sy(50)} y2={sy(0)} stroke="var(--fig-line)" strokeWidth="1" />
              <text x={sx(s.pKa)} y={sy(0) - 6} textAnchor="middle" className="fig-note">
                pKa {de(s.pKa, 1)}
              </text>
            </>
          )}
          <path d={path(F, pts)} className={s.kind === 'base' ? 'fig-art' : 'fig-ven'} />
          <circle cx={sx(pH)} cy={sy(fu)} r="5" fill="var(--fig-cond)" stroke="var(--fig-line)" />
          <text x={sx(pH) + 8} y={sy(fu) - 8} className="fig-value">
            {de(fu)} % ungeladen
          </text>
        </Axes>
      </svg>
      <div className="controls">
        <div className="row">
          {SUBSTANCES.map((x, i) => (
            <button key={x.name} className={`btn ${i === idx ? '' : 'secondary'}`} onClick={() => setIdx(i)}>
              {x.name}
            </button>
          ))}
        </div>
        <Slider label="pH des Kompartiments" value={pH} min={6.8} max={7.8} step={0.05} format={(v) => de(v, 2)} onChange={setPH} />
        <p className="muted small">
          {s.name} ist eine {s.kind === 'base' ? 'schwache Base' : 'schwache Säure'} mit pKa {de(s.pKa, 1)}. Im Gleichgewicht mit Plasma (pH 7,4)
          beträgt das Verhältnis der Gesamtkonzentrationen Kompartiment zu Plasma {de(trap, 2)}
          {trap > 1.02 ? ': Anreicherung durch Ionenfalle.' : '.'}
        </p>
      </div>
    </Figure>
  )
}
