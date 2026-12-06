import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { correctedChloride, sidApparent, sidEffective, strongIonGap } from './models/acidbase'

/**
 * Stewart-Ansatz: starke Ionendifferenz, schwache Säuren und der
 * CO₂-Partialdruck als die drei unabhängigen Größen, aus denen sich der pH
 * ergibt. Zeigt insbesondere die Chlorid-Azidose nach Kochsalzinfusion.
 */

const de = (v: number, d = 1) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

export default function StewartModel(props: FigureProps) {
  const [na, setNa] = useState(140)
  const [cl, setCl] = useState(108)
  const [hco3, setHco3] = useState(24)
  const [lactate, setLactate] = useState(1)
  const [albumin, setAlbumin] = useState(40)

  const apparent = sidApparent(na, 4, 1.2, 0.8, cl, lactate)
  // Die effektive SID ist das, was Bikarbonat und die schwachen Säuren tatsächlich besetzen.
  const weak = albumin * (0.123 * 7.4 - 0.631) + 1.2 * (0.309 * 7.4 - 0.469)
  const effective = sidEffective(hco3, albumin, 1.2, 7.4)
  const gap = strongIonGap(apparent, effective)
  const clCorr = correctedChloride(cl, na)

  const deutung =
    apparent < 36
      ? 'niedrige SID: azidotisch wirkend, typisch nach großen Mengen NaCl 0,9 % oder bei Chloridüberschuss'
      : apparent > 44
        ? 'hohe SID: alkalotisch wirkend, typisch bei Chloridverlust durch Erbrechen oder Magensonde'
        : 'SID im Normbereich'

  const bars = [
    { label: 'Na⁺ + K⁺ + Ca²⁺ + Mg²⁺', value: na + 4 + 2.4 + 1.6, fill: 'var(--fig-art)' },
    { label: 'Cl⁻ + Laktat', value: cl + lactate, fill: 'var(--fig-ven)' },
    { label: 'SID', value: apparent, fill: 'var(--fig-cond)' },
  ]
  const max = 160
  const W = 700
  const LEFT = 240
  const BAR_W = 400

  return (
    <Figure title="Starke Ionendifferenz nach Stewart" interactive {...props}>
      <svg viewBox={`0 0 ${W} 230`} className="chart" role="img" aria-label="Starke Kationen, starke Anionen und die daraus folgende Ionendifferenz">
        {bars.map((b, i) => {
          const y = 34 + i * 54
          const w = (b.value / max) * BAR_W
          return (
            <g key={b.label}>
              <text x={LEFT - 12} y={y + 16} textAnchor="end" className="fig-label">
                {b.label}
              </text>
              <rect x={LEFT} y={y} width={w} height="22" rx="4" fill={b.fill} opacity="0.4" stroke="var(--fig-line)" strokeWidth="1" />
              <text x={LEFT + w + 10} y={y + 17} className="fig-value">
                {de(b.value)} mmol/l
              </text>
            </g>
          )
        })}
        <text x="40" y="212" className="fig-note">
          Die SID ist der Raum, den die starken Ionen für Bikarbonat und die schwachen Säuren frei lassen.
        </text>
      </svg>

      <div className="readout">
        <div>
          <span className="muted small">Starke Ionendifferenz</span>
          <strong className={apparent < 36 || apparent > 44 ? 'right' : ''}>{de(apparent)} mmol/l</strong>
          <span className="muted small">normal 38 bis 42</span>
        </div>
        <div>
          <span className="muted small">Schwache Säuren (Atot)</span>
          <strong>{de(weak)} mmol/l</strong>
          <span className="muted small">Albumin und Phosphat als Anionen</span>
        </div>
        <div>
          <span className="muted small">Lücke der starken Ionen</span>
          <strong className={Math.abs(gap) > 2 ? 'right' : ''}>{de(gap)} mmol/l</strong>
          <span className="muted small">über 2: unbekannte Anionen</span>
        </div>
        <div>
          <span className="muted small">Chlorid, natriumkorrigiert</span>
          <strong className={clCorr > 110 ? 'right' : ''}>{de(clCorr)} mmol/l</strong>
          <span className="muted small">normal 100 bis 110</span>
        </div>
      </div>
      <p className="muted small">{deutung}</p>

      <div className="controls">
        <Slider label="Natrium" value={na} min={120} max={160} step={1} unit="mmol/l" onChange={setNa} format={(v) => de(v, 0)} />
        <Slider label="Chlorid" value={cl} min={80} max={125} step={1} unit="mmol/l" onChange={setCl} format={(v) => de(v, 0)} />
        <Slider label="Bikarbonat" value={hco3} min={4} max={40} step={1} unit="mmol/l" onChange={setHco3} format={(v) => de(v, 0)} />
        <Slider label="Laktat" value={lactate} min={0.5} max={15} step={0.5} unit="mmol/l" onChange={setLactate} />
        <Slider label="Albumin" value={albumin} min={10} max={50} step={1} unit="g/l" onChange={setAlbumin} format={(v) => de(v, 0)} />
      </div>
    </Figure>
  )
}
