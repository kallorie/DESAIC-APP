import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { anionGap, correctedAnionGap, deltaRatio } from './models/acidbase'

/**
 * Anionenlücke als Säulenbild der Ladungsbilanz, mit Albuminkorrektur und
 * Delta-Ratio zur Abgrenzung der Additions- von der Subtraktionsazidose.
 */

const W = 700
const H = 330
const BASE = 272
const TOP = 40
const SCALE = 1.45

const de = (v: number, d = 1) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

export default function AnionGapTool(props: FigureProps) {
  const [na, setNa] = useState(140)
  const [cl, setCl] = useState(104)
  const [hco3, setHco3] = useState(24)
  const [albumin, setAlbumin] = useState(40)

  const gap = anionGap(na, cl, hco3)
  const corrected = correctedAnionGap(gap, albumin)
  const ratio = deltaRatio(corrected, hco3)
  const widened = corrected > 16

  const h = (v: number) => Math.max(0, v * SCALE)
  const colLeft = 190
  const colRight = 400
  const colW = 110

  const deutung = widened
    ? 'vergrößerte Anionenlücke: Additionsazidose durch Laktat, Ketone, Urämie oder Intoxikation'
    : hco3 < 22
      ? 'normale Anionenlücke: hyperchlorämische Azidose durch Bikarbonatverlust oder Kochsalzzufuhr'
      : 'Ladungsbilanz unauffällig'

  const ratioText = !widened
    ? '—'
    : ratio < 0.4
      ? 'unter 0,4: zusätzliche hyperchlorämische Komponente'
      : ratio > 2
        ? 'über 2: zusätzliche metabolische Alkalose oder chronische Hyperkapnie'
        : '1 bis 2: reine Additionsazidose'

  return (
    <Figure title="Anionenlücke und Delta-Ratio" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Ladungsbilanz aus Natrium gegen Chlorid, Bikarbonat und Anionenlücke">
        <line x1="120" x2="620" y1={BASE} y2={BASE} stroke="var(--fig-line)" strokeWidth="1.4" />
        <text x="120" y={TOP - 14} className="fig-note">
          Ladungsbilanz (mmol/l)
        </text>

        {/* Kationen */}
        <rect x={colLeft} y={BASE - h(na)} width={colW} height={h(na)} fill="var(--fig-art)" opacity="0.35" stroke="var(--fig-line)" strokeWidth="1" />
        <text x={colLeft + colW / 2} y={BASE - h(na) - 10} textAnchor="middle" className="fig-value">
          Na⁺ {de(na, 0)}
        </text>
        <text x={colLeft + colW / 2} y={BASE + 20} textAnchor="middle" className="fig-label">
          Kationen
        </text>

        {/* Anionen gestapelt */}
        <rect x={colRight} y={BASE - h(cl)} width={colW} height={h(cl)} fill="var(--fig-ven)" opacity="0.35" stroke="var(--fig-line)" strokeWidth="1" />
        <text x={colRight + colW / 2} y={BASE - h(cl) / 2} textAnchor="middle" className="fig-note">
          Cl⁻ {de(cl, 0)}
        </text>
        <rect
          x={colRight}
          y={BASE - h(cl) - h(hco3)}
          width={colW}
          height={h(hco3)}
          fill="var(--fig-cond)"
          opacity="0.45"
          stroke="var(--fig-line)"
          strokeWidth="1"
        />
        <text x={colRight + colW / 2} y={BASE - h(cl) - h(hco3) / 2 + 4} textAnchor="middle" className="fig-note">
          HCO₃⁻ {de(hco3, 0)}
        </text>
        <rect
          x={colRight}
          y={BASE - h(cl) - h(hco3) - h(gap)}
          width={colW}
          height={h(gap)}
          fill="var(--bad)"
          opacity="0.3"
          stroke="var(--fig-line)"
          strokeWidth="1"
          strokeDasharray="4 3"
        />
        <text x={colRight + colW + 12} y={BASE - h(cl) - h(hco3) - h(gap) / 2 + 4} className="fig-value">
          Anionenlücke {de(gap)}
        </text>
        <text x={colRight + colW / 2} y={BASE + 20} textAnchor="middle" className="fig-label">
          Anionen
        </text>

        <line
          x1={colLeft + colW}
          x2={colRight}
          y1={BASE - h(na)}
          y2={BASE - h(na)}
          stroke="var(--fig-line)"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
      </svg>

      <div className="readout">
        <div>
          <span className="muted small">Anionenlücke</span>
          <strong className={widened ? 'right' : ''}>{de(gap)} mmol/l</strong>
          <span className="muted small">normal 8 bis 16</span>
        </div>
        <div>
          <span className="muted small">albuminkorrigiert</span>
          <strong className={widened ? 'right' : ''}>{de(corrected)} mmol/l</strong>
          <span className="muted small">+2,5 je 10 g/l unter 40</span>
        </div>
        <div>
          <span className="muted small">Delta-Ratio</span>
          <strong>{widened && Number.isFinite(ratio) ? de(ratio, 2) : '—'}</strong>
          <span className="muted small">{ratioText}</span>
        </div>
      </div>
      <p className="muted small">{deutung}</p>

      <div className="controls">
        <Slider label="Natrium" value={na} min={120} max={160} step={1} unit="mmol/l" onChange={setNa} format={(v) => de(v, 0)} />
        <Slider label="Chlorid" value={cl} min={80} max={125} step={1} unit="mmol/l" onChange={setCl} format={(v) => de(v, 0)} />
        <Slider label="Bikarbonat" value={hco3} min={4} max={40} step={1} unit="mmol/l" onChange={setHco3} format={(v) => de(v, 0)} />
        <Slider label="Albumin" value={albumin} min={10} max={50} step={1} unit="g/l" onChange={setAlbumin} format={(v) => de(v, 0)} />
      </div>
    </Figure>
  )
}
