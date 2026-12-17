import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { CAUDAL_MAX_ML_PER_KG, CAUDAL_TARGETS, type CaudalTarget, caudalTopSegment, caudalVolume, segmentName } from './models/ra'

/**
 * Ausbreitung der Kaudalanästhesie nach Volumen (Armitage). Mit dem Gewicht
 * steigt das nötige Volumen; oberhalb von etwa 25 ml wird nicht weiter
 * gesteigert, sodass hohe Blockaden beim größeren Kind nicht mehr erreichbar
 * sind.
 */

const W = 720
const TOP = 46
const ROW = 17
const COL = 150
const SEGMENTS = Array.from({ length: 15 }, (_, i) => 8 + i) // Th8 … S5

const de = (v: number, d = 1) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

export default function RaCaudalSpread(props: FigureProps) {
  const [target, setTarget] = useState<CaudalTarget>(CAUDAL_TARGETS[1])
  const [weight, setWeight] = useState(12)

  const { volume, capped } = caudalVolume(target, weight)
  const top = caudalTopSegment(target, weight)
  const mlPerKg = volume / weight
  const overDose = mlPerKg > CAUDAL_MAX_ML_PER_KG
  const H = TOP + SEGMENTS.length * ROW + 68

  return (
    <Figure title="Ausbreitung der Kaudalanästhesie nach Volumen" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Blockade bis ${segmentName(top)} mit ${de(volume)} Millilitern`}>
        <text x={40} y={26} className="fig-label">
          Segment
        </text>
        <text x={COL + 20} y={26} className="fig-label">
          Blockade
        </text>
        {SEGMENTS.map((seg, i) => {
          const y = TOP + i * ROW
          const covered = seg >= top
          return (
            <g key={seg}>
              <text x={40} y={y + 12} className="fig-note">
                {segmentName(seg)}
              </text>
              <rect
                x={COL}
                y={y + 2}
                width={320}
                height={ROW - 5}
                rx={3}
                fill={covered ? 'var(--brand)' : 'var(--fig-line)'}
                opacity={covered ? 0.55 : 0.15}
              />
            </g>
          )
        })}
        <text x={COL + 340} y={TOP + 14} className="fig-note">
          oberstes Segment {segmentName(top)}
        </text>
        <text x={COL + 340} y={TOP + 34} className="fig-note">
          {de(volume)} ml Bupivacain 0,25 % {capped ? '(auf 25 ml begrenzt)' : ''}
        </text>
        <text x={COL + 340} y={TOP + 54} className="fig-note" style={{ fill: overDose ? 'var(--bad)' : 'var(--muted)' }}>
          {de(mlPerKg, 2)} ml/kg · Höchstdosis {de(CAUDAL_MAX_ML_PER_KG, 1)} ml/kg
          {overDose ? ' überschritten' : ''}
        </text>
        <text x={COL + 340} y={TOP + 78} className="fig-note">
          Beispiel: {target.example}
        </text>
        <text x={40} y={H - 34} className="fig-note">
          {capped
            ? 'Das nötige Volumen übersteigt die Obergrenze: Die Blockade reicht nicht mehr so weit nach kranial. Beim größeren Kind wird statt dessen epidural oder peripher blockiert.'
            : 'Nach Armitage: 0,5 ml/kg sakral, 1,0 ml/kg bis etwa L1, 1,25 ml/kg bis etwa Th10.'}
        </text>
        <text x={40} y={H - 14} className="fig-note">
          Die Dosis begrenzt das Volumen: 0,8 ml/kg Bupivacain 0,25 % entsprechen 2 mg/kg. Für größere Volumina wird auf 0,2 % oder
          0,125 % verdünnt.
        </text>
      </svg>
      <div className="controls">
        <div className="chips row">
          {CAUDAL_TARGETS.map((t) => (
            <button key={t.id} type="button" className={t.id === target.id ? 'chip on' : 'chip'} onClick={() => setTarget(t)}>
              {t.label}
            </button>
          ))}
        </div>
        <Slider label="Körpergewicht" min={3} max={30} step={1} value={weight} onChange={setWeight} format={(v) => `${v} kg`} />
        <p className="muted small">
          Die Kaudalanästhesie ist das gebräuchlichste rückenmarknahe Verfahren im Kindesalter und wird fast immer in Allgemeinanästhesie
          angelegt. Der Hiatus sacralis ist bis etwa zum sechsten Lebensjahr sicher tastbar; danach verknöchert er zunehmend, und die
          erreichbare Höhe nimmt ab.
        </p>
      </div>
    </Figure>
  )
}
