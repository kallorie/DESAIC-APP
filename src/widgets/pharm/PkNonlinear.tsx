import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { mmClearance, mmDecay, mmRate, mmSteadyState } from './models/pkpd'
import { Axes } from './lib/pkChart'
import { de, path, scales, type Frame } from './lib/pkScale'

/**
 * Sättigbare Elimination nach Michaelis-Menten. Zwei Ansichten: die Eliminationsrate
 * über der Konzentration und der Konzentrationsverlauf nach einem Bolus.
 */

const RATE: Frame = { w: 600, h: 330, pad: { l: 58, r: 162, t: 24, b: 52 }, x: [0, 60], y: [0, 120] }
const DECAY: Frame = { w: 600, h: 330, pad: { l: 58, r: 162, t: 24, b: 52 }, x: [0, 48], y: [0, 60] }

const VOLUME = 50

export default function PkNonlinear(props: FigureProps) {
  const [view, setView] = useState<'rate' | 'decay'>('rate')
  const [vmax, setVmax] = useState(100)
  const [km, setKm] = useState(10)
  const [c, setC] = useState(50)

  const rateScales = scales(RATE)
  const ratePts = Array.from({ length: 241 }, (_, i) => {
    const x = (i * 60) / 240
    return [x, mmRate(x, vmax, km)] as [number, number]
  })
  const linearPts = Array.from({ length: 241 }, (_, i) => {
    const x = (i * 60) / 240
    return [x, (vmax / km) * x] as [number, number]
  })
  const decayPts = mmDecay(c, vmax, km, VOLUME, 48)
  const halfFirstOrder = (Math.LN2 * VOLUME) / mmClearance(0, vmax, km)
  const currentClearance = mmClearance(c, vmax, km)
  const apparentHalfLife = (Math.LN2 * VOLUME) / currentClearance
  const saturation = mmRate(c, vmax, km) / vmax
  const ssAt80 = mmSteadyState(0.8 * vmax, vmax, km)
  const ssAt95 = mmSteadyState(0.95 * vmax, vmax, km)

  return (
    <Figure title="Sättigbare Elimination: Michaelis-Menten-Kinetik" interactive {...props}>
      <div className="segmented">
        <button type="button" className={view === 'rate' ? 'is-active' : ''} onClick={() => setView('rate')}>
          Eliminationsrate
        </button>
        <button type="button" className={view === 'decay' ? 'is-active' : ''} onClick={() => setView('decay')}>
          Konzentrationsverlauf
        </button>
      </div>
      {view === 'rate' ? (
        <svg viewBox={`0 0 ${RATE.w} ${RATE.h}`} className="chart" role="img" aria-label={`Eliminationsrate ${de(mmRate(c, vmax, km))} mg/h bei ${de(c)} mg/l, Sättigung ${de(saturation * 100)} Prozent`}>
          <Axes
            f={RATE}
            xTicks={[0, 10, 20, 30, 40, 50, 60]}
            yTicks={[0, 20, 40, 60, 80, 100, 120]}
            xLabel="Plasmakonzentration [mg/l]"
            yLabel="Eliminationsrate [mg/h]"
          >
            <path d={path(RATE, linearPts)} className="fig-dash" />
            <line x1={rateScales.sx(0)} x2={rateScales.sx(60)} y1={rateScales.sy(vmax)} y2={rateScales.sy(vmax)} stroke="var(--fig-cond)" strokeWidth="1.3" strokeDasharray="2 4" />
            <path d={path(RATE, ratePts)} className="fig-art" />
            <line x1={rateScales.sx(km)} x2={rateScales.sx(km)} y1={rateScales.sy(0)} y2={rateScales.sy(vmax / 2)} stroke="var(--fig-ven)" strokeWidth="1.3" strokeDasharray="3 3" />
            <circle cx={rateScales.sx(c)} cy={rateScales.sy(mmRate(c, vmax, km))} r="4.5" fill="var(--fig-art)" />
            <text x={rateScales.sx(km) + 6} y={rateScales.sy(0) - 8} className="fig-note">
              km
            </text>
            <text x={rateScales.sx(60) - 6} y={rateScales.sy(vmax) - 8} textAnchor="end" className="fig-note">
              vmax
            </text>
          </Axes>
          <g transform={`translate(${RATE.w - RATE.pad.r + 14} ${RATE.pad.t + 18})`}>
            <line x1="0" x2="22" y1="-4" y2="-4" stroke="var(--fig-art)" strokeWidth="2.6" />
            <text x="0" y="14" className="fig-label">
              Michaelis-Menten
            </text>
            <line x1="0" x2="22" y1="38" y2="38" stroke="var(--fig-line)" strokeWidth="1.6" strokeDasharray="5 4" />
            <text x="0" y="56" className="fig-label">
              erster Ordnung
            </text>
            <text x="0" y="70" className="fig-note">
              gedachte Verlängerung
            </text>
            <text x="0" y="104" className="fig-label">
              vmax = {de(vmax)} mg/h
            </text>
            <text x="0" y="122" className="fig-value">
              Sättigung {de(saturation * 100)} %
            </text>
            <text x="0" y="140" className="fig-note">
              bei {de(c)} mg/l
            </text>
          </g>
        </svg>
      ) : (
        <svg viewBox={`0 0 ${DECAY.w} ${DECAY.h}`} className="chart" role="img" aria-label={`Konzentrationsverlauf ab ${de(c)} mg/l, scheinbare Halbwertszeit ${de(apparentHalfLife, 1)} Stunden`}>
          <Axes
            f={DECAY}
            xTicks={[0, 8, 16, 24, 32, 40, 48]}
            yTicks={[0, 10, 20, 30, 40, 50, 60]}
            xLabel="Zeit [h]"
            yLabel="Plasmakonzentration [mg/l]"
          >
            <path d={path(DECAY, decayPts)} className="fig-art" />
            <line x1={scales(DECAY).sx(0)} x2={scales(DECAY).sx(48)} y1={scales(DECAY).sy(km)} y2={scales(DECAY).sy(km)} stroke="var(--fig-ven)" strokeWidth="1.3" strokeDasharray="3 3" />
            <text x={scales(DECAY).sx(48) - 6} y={scales(DECAY).sy(km) - 8} textAnchor="end" className="fig-note">
              km = {de(km)} mg/l
            </text>
          </Axes>
          <g transform={`translate(${DECAY.w - DECAY.pad.r + 14} ${DECAY.pad.t + 18})`}>
            <text x="0" y="0" className="fig-label">
              oberhalb km
            </text>
            <text x="0" y="16" className="fig-note">
              fast gerade Linie,
            </text>
            <text x="0" y="30" className="fig-note">
              konstante Menge je Zeit
            </text>
            <text x="0" y="60" className="fig-label">
              unterhalb km
            </text>
            <text x="0" y="76" className="fig-note">
              exponentieller Abfall
            </text>
            <text x="0" y="110" className="fig-value">
              t½ bei {de(c)} mg/l
            </text>
            <text x="0" y="128" className="fig-label">
              {de(apparentHalfLife, 1)} h
            </text>
            <text x="0" y="146" className="fig-note">
              im linearen Bereich {de(halfFirstOrder, 1)} h
            </text>
          </g>
        </svg>
      )}
      <div className="controls">
        <Slider label="vmax (maximale Eliminationsrate)" value={vmax} min={40} max={120} step={5} unit="mg/h" onChange={setVmax} />
        <Slider label="km (Konzentration bei halbem vmax)" value={km} min={2} max={30} step={1} unit="mg/l" onChange={setKm} />
        <Slider label="aktuelle Konzentration" value={c} min={1} max={60} step={1} unit="mg/l" onChange={setC} />
        <div className="readout">
          <span className="muted small">Fließgleichgewicht</span>
          <strong>
            {de(ssAt80)} → {de(ssAt95)} mg/l
          </strong>
          <span className="muted small">wenn die Dosisrate von 80 auf 95 % von vmax steigt</span>
        </div>
        <p className="muted small">
          Modellhafte Parameter für ein Verteilungsvolumen von {de(VOLUME)} l. Eine Dosisrate über vmax führt zu keinem
          Fließgleichgewicht mehr.
        </p>
      </div>
    </Figure>
  )
}
