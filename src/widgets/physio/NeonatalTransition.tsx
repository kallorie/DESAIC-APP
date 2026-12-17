import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { neonatalTransition } from './models/lebensphasen'

/** Umstellung des Kreislaufs nach der Geburt: Abfall des Lungengefäßwiderstands und Ende des Ductusshunts. */

const X0 = 70
const W = 430
const Y0 = 195
const H = 150
const T = 48
const sx = (h: number) => X0 + (h / T) * W
const sy = (v: number) => Y0 - (v / 1.3) * H
const fmt = (v: number, d = 0) => v.toLocaleString('de-DE', { maximumFractionDigits: d })

export default function NeonatalTransition(props: FigureProps) {
  const [h, setH] = useState(2)
  const [pao2, setPao2] = useState(80)
  const [ph, setPh] = useState(7.35)
  const r = neonatalTransition(h, pao2, ph)
  const hs = Array.from({ length: T + 1 }, (_, i) => i)
  const curve = hs.map((x, i) => `${i ? 'L' : 'M'}${sx(x)},${sy(neonatalTransition(x, pao2, ph).pvr)}`).join(' ')
  const tone = r.state === 'adult' ? 'var(--brand)' : r.state === 'Übergangskreislauf' ? 'var(--fig-cond)' : 'var(--bad)'
  return (
    <Figure title="Kreislaufumstellung nach der Geburt" interactive {...props}>
      <svg viewBox="0 0 720 235" className="chart" role="img" aria-label={`Lungengefäßwiderstand ${fmt(r.pvr, 2)}, Ductusshunt ${fmt(r.ductalShunt)} Prozent, ${r.state}`}>
        <line x1={X0} x2={X0 + W} y1={Y0} y2={Y0} stroke="var(--fig-line)" />
        <line x1={X0} x2={X0} y1={Y0} y2={Y0 - H} stroke="var(--fig-line)" />
        {[0, 12, 24, 36, 48].map((v) => (
          <text key={v} x={sx(v)} y={Y0 + 16} textAnchor="middle" className="fig-note">
            {v}
          </text>
        ))}
        {[0, 0.5, 1].map((v) => (
          <text key={v} x={X0 - 8} y={sy(v) + 4} textAnchor="end" className="fig-note">
            {v.toLocaleString('de-DE')}
          </text>
        ))}
        <text x={X0 + W / 2} y={Y0 + 34} textAnchor="middle" className="fig-label">
          Stunden nach Geburt
        </text>
        <text x={16} y={Y0 - H / 2} textAnchor="middle" className="fig-label" transform={`rotate(-90 16 ${Y0 - H / 2})`}>
          Lungengefäßwiderstand (fetal = 1)
        </text>
        <path d={curve} fill="none" stroke="var(--fig-art)" strokeWidth={2.5} />
        <line x1={sx(h)} x2={sx(h)} y1={Y0} y2={Y0 - H} stroke="var(--fig-line)" strokeDasharray="3 3" />
        <circle cx={sx(h)} cy={sy(r.pvr)} r={6} fill="var(--fig-art)" />
        <text x={525} y={44} className="fig-value" style={{ fontSize: 16, fill: tone }}>
          {r.state}
        </text>
        <text x={525} y={70} className="fig-note">
          Widerstand {fmt(r.pvr, 2)} (fetal 1)
        </text>
        <text x={525} y={92} className="fig-note">
          Rechts-links-Shunt über
        </text>
        <text x={525} y={110} className="fig-note">
          den Ductus: {fmt(r.ductalShunt)} %
        </text>
        <text x={525} y={142} className="fig-note">
          {r.ductalShunt > 20 ? 'prä- und postduktale SpO₂' : 'prä- und postduktal gleich'}
        </text>
        <text x={525} y={160} className="fig-note">
          {r.ductalShunt > 20 ? 'unterscheiden sich' : ''}
        </text>
      </svg>
      <div className="controls">
        <Slider label="Zeit nach Geburt" min={0} max={T} step={1} value={h} onChange={setH} format={(v) => `${v} h`} />
        <Slider label="paO₂" min={20} max={120} step={5} value={pao2} onChange={setPao2} format={(v) => `${v} mmHg`} />
        <Slider label="pH" min={6.9} max={7.5} step={0.05} value={ph} onChange={setPh} format={(v) => v.toLocaleString('de-DE', { minimumFractionDigits: 2 })} />
        <p className="muted small">
          Mit dem ersten Atemzug entfalten sich die Lungen, der alveoläre Sauerstoffpartialdruck steigt, und der Lungengefäßwiderstand fällt rasch.
          Hypoxie, Azidose, Hypothermie und Hyperkapnie halten ihn hoch; dann bleibt der Rechts-links-Shunt über Ductus und Foramen ovale bestehen.
          Vereinfachtes Lehrmodell.
        </p>
      </div>
    </Figure>
  )
}
