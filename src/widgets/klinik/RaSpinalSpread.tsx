import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { type Baricity, type Position, segmentName, spinalLevel } from './ra'

/**
 * Ausbreitung einer Spinalanästhesie in Abhängigkeit von Dosis, Barizität,
 * Lagerung und Liquorvolumen. Die Wirbelsäule ist in Rückenlage gezeichnet:
 * tiefster Punkt der Brustkyphose bei Th5/6, höchster Punkt der
 * Lendenlordose bei L3.
 */

const W = 680
const H = 330
const X0 = 50
const X1 = 640
/** C1 (−7) bis S5 (22). */
const FIRST = -7
const LAST = 22
const xOf = (s: number) => X0 + ((s - FIRST) / (LAST - FIRST)) * (X1 - X0)

/** Höhe der Wirbelsäule über der Unterlage in Rückenlage (größer = höher). */
function height(s: number) {
  // zwei überlagerte Bögen: zervikale und lumbale Lordose hoch, thorakale Kyphose tief
  return 40 * Math.cos(((s - 15) / 22) * Math.PI * 2) + 6 * Math.cos(((s + 3) / 10) * Math.PI)
}
const BASE = 170
const yOf = (s: number) => BASE - height(s)

const POS: [Position, string][] = [
  ['rueckenlage', 'Rückenlage'],
  ['sitzend', 'sitzend belassen'],
  ['kopftief', 'Kopftief'],
  ['seitenlage', 'Seitenlage'],
]
const BAR: [Baricity, string][] = [
  ['hyperbar', 'hyperbar'],
  ['isobar', 'isobar'],
  ['hypobar', 'hypobar'],
]

export default function RaSpinalSpread(props: FigureProps) {
  const [dose, setDose] = useState(12.5)
  const [baricity, setBaricity] = useState<Baricity>('hyperbar')
  const [position, setPosition] = useState<Position>('rueckenlage')
  const [reducedCsf, setReducedCsf] = useState(false)
  const r = spinalLevel({ doseMg: dose, baricity, position, reducedCsf })

  const segs: number[] = []
  for (let s = FIRST; s <= LAST; s += 0.25) segs.push(s)
  const spine = segs.map((s, i) => `${i ? 'L' : 'M'}${xOf(s).toFixed(1)} ${yOf(s).toFixed(1)}`).join(' ')
  const filled = segs.filter((s) => s >= r.level && s <= 22)
  const band = filled.length
    ? `M${xOf(filled[0])} ${yOf(filled[0]) + 9} ` +
      filled.map((s) => `L${xOf(s).toFixed(1)} ${(yOf(s) + 9).toFixed(1)}`).join(' ') +
      ` L${xOf(22)} ${yOf(22) + 21} ` +
      [...filled].reverse().map((s) => `L${xOf(s).toFixed(1)} ${(yOf(s) + 21).toFixed(1)}`).join(' ') +
      ' Z'
    : ''
  const lo = r.level - r.spread
  const hi = r.level + r.spread

  return (
    <Figure title="Ausbreitung der Spinalanästhesie" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Erwartete Blockadehöhe ${segmentName(r.level)}`}>
        {/* Unterlage */}
        <line x1={X0 - 20} x2={X1 + 20} y1={262} y2={262} stroke="var(--fig-line)" strokeWidth="1.2" />
        <text x={X1 + 20} y={298} textAnchor="end" className="fig-note">
          Unterlage: Rückenlage, kranial links
        </text>
        {/* Spinalkanal */}
        <path d={spine} transform="translate(0 9)" fill="none" stroke="var(--fig-line)" strokeWidth="1" />
        <path d={spine} transform="translate(0 21)" fill="none" stroke="var(--fig-line)" strokeWidth="1" />
        {/* Wirbelkörper als Kästchen */}
        {Array.from({ length: LAST - FIRST + 1 }, (_, i) => i + FIRST).map((s) => (
          <rect key={s} x={xOf(s) - 7} y={yOf(s) + 25} width={14} height={18} rx="2" fill="var(--fig-fill)" stroke="var(--fig-line)" strokeWidth="0.8" />
        ))}
        {/* Streuungsbereich */}
        <rect x={xOf(Math.max(FIRST, lo))} y={30} width={xOf(Math.min(LAST, hi)) - xOf(Math.max(FIRST, lo))} height={262 - 30} fill="var(--fig-art)" opacity="0.08" />
        {band && <path d={band} fill="var(--fig-art)" opacity="0.7" />}
        <line x1={xOf(r.level)} x2={xOf(r.level)} y1={36} y2={yOf(r.level) + 9} className="fig-dash" />
        <text x={xOf(r.level)} y={30} textAnchor="middle" className="fig-value">
          {segmentName(r.level)} (±{r.spread})
        </text>
        {/* Injektionsort */}
        <path d={`M${xOf(15.5)} ${yOf(15.5) - 30} L${xOf(15.5)} ${yOf(15.5) + 12}`} stroke="var(--fig-ven)" strokeWidth="2.5" />
        <text x={xOf(15.5)} y={yOf(15.5) - 34} textAnchor="middle" className="fig-note">
          L3/4
        </text>
        {[-7, 0, 5, 12, 15, 18].map((s) => (
          <text key={s} x={xOf(s)} y={278} textAnchor="middle" className="tick" style={{ fontSize: 10.5 }}>
            {s === -7 ? 'C1' : segmentName(s)}
          </text>
        ))}
        <text x={X0 - 20} y={318} className="fig-note">
          {r.note}
        </text>
      </svg>
      <div className="controls">
        <Slider label="Bupivacain 0,5 %" value={dose} min={5} max={20} step={0.5} unit="mg" format={(v) => v.toLocaleString('de-DE')} onChange={setDose} />
        <div className="row">
          {BAR.map(([b, label]) => (
            <button key={b} className={`btn small ${baricity === b ? '' : 'secondary'}`} onClick={() => setBaricity(b)}>
              {label}
            </button>
          ))}
        </div>
        <div className="row">
          {POS.map(([p, label]) => (
            <button key={p} className={`btn small ${position === p ? '' : 'secondary'}`} onClick={() => setPosition(p)}>
              {label}
            </button>
          ))}
        </div>
        <label className="check">
          <input type="checkbox" checked={reducedCsf} onChange={(e) => setReducedCsf(e.target.checked)} /> weniger lumbaler Liquor (Schwangerschaft, Adipositas)
        </label>
        <p className="muted small">Didaktisches Modell; die tatsächliche Ausbreitung streut interindividuell um mehrere Segmente.</p>
      </div>
    </Figure>
  )
}
