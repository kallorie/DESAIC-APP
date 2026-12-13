import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { Axes } from '../physio/lib/chart'
import { de, scales, type Frame } from '../physio/lib/scale'
import { BASE_SHUNT, shuntFraction, shuntPaO2, upperLungFlow, type Side } from './models/thorax'

/**
 * Einlungenventilation als Rechts-links-Shunt: Die nicht beatmete, oben
 * liegende Lunge wird weiter durchblutet; die hypoxische pulmonale
 * Vasokonstriktion senkt diesen Fluss. Iso-Shunt-Modell mit Hb 13 g/dl und
 * avDO₂ 5 ml/dl.
 */

const f: Frame = { w: 430, h: 250, pad: { l: 56, r: 14, t: 16, b: 46 }, x: [30, 100], y: [0, 400] }
const { sx, sy } = scales(f)
const FIO2 = Array.from({ length: 36 }, (_, i) => 30 + i * 2)

export default function ThOneLungShunt(props: FigureProps) {
  const [side, setSide] = useState<Side>('rechts')
  const [hpv, setHpv] = useState(50)
  const [fio2, setFio2] = useState(0.8)
  const shunt = shuntFraction(side, hpv / 100)
  const upper = upperLungFlow(side, hpv / 100)
  const pao2 = shuntPaO2(shunt, fio2)
  const curve = (s: number) =>
    FIO2.map((x, i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(Math.min(400, shuntPaO2(s, x / 100))).toFixed(1)}`).join('')
  const color = pao2 < 60 ? 'var(--bad)' : pao2 < 80 ? 'var(--fig-cond)' : 'var(--brand)'
  return (
    <Figure title="Shunt unter Einlungenventilation" interactive {...props}>
      <div className="chips row">
        {(['rechts', 'links'] as Side[]).map((s) => (
          <button key={s} type="button" className={`chip ${s === side ? 'on' : ''}`} onClick={() => setSide(s)}>
            {s === 'rechts' ? 'rechte Lunge oben (nicht beatmet)' : 'linke Lunge oben (nicht beatmet)'}
          </button>
        ))}
      </div>
      <svg
        viewBox="0 0 720 250"
        className="chart"
        role="img"
        aria-label={`Shunt ${de(shunt)} %, paO2 ${pao2} mmHg bei FiO2 ${de(fio2, 2)}`}
      >
        <Axes f={f} xTicks={[30, 50, 70, 100]} yTicks={[0, 100, 200, 300, 400]} xLabel="FiO₂ [%]" yLabel="paO₂ [mmHg]">
          {[10, 20, 30, 50].map((s) => (
            <g key={s}>
              <path d={curve(s)} fill="none" stroke="var(--fig-line)" strokeWidth={1} strokeDasharray="3 3" />
              <text x={sx(100) - 4} y={sy(Math.min(400, shuntPaO2(s, 1))) + (s === 50 ? 14 : -4)} textAnchor="end" className="fig-note">
                {s} %
              </text>
            </g>
          ))}
          <line x1={sx(30)} x2={sx(100)} y1={sy(60)} y2={sy(60)} stroke="var(--bad)" strokeDasharray="5 4" opacity={0.6} />
          <path d={curve(shunt)} fill="none" stroke="var(--fig-art)" strokeWidth={2.6} />
          <circle cx={sx(fio2 * 100)} cy={sy(Math.min(400, pao2))} r={6} fill={color} />
        </Axes>
        <g transform="translate(470 40)">
          <text x={0} y={0} className="fig-note">
            Durchblutung der oberen Lunge
          </text>
          <text x={0} y={24} className="fig-value" style={{ fontSize: 18, fill: 'var(--text)' }}>
            {de(upper)} % des HZV
          </text>
          <text x={0} y={58} className="fig-note">
            Gesamtshunt (mit {BASE_SHUNT} % Restshunt)
          </text>
          <text x={0} y={82} className="fig-value" style={{ fontSize: 18, fill: 'var(--text)' }}>
            {de(shunt)} %
          </text>
          <text x={0} y={116} className="fig-note">
            paO₂ bei FiO₂ {de(fio2, 2)}
          </text>
          <text x={0} y={140} className="fig-value" style={{ fontSize: 18, fill: color }}>
            {pao2} mmHg
          </text>
        </g>
      </svg>
      <div className="controls">
        <Slider label="Wirkung der HPV" min={0} max={60} step={5} value={hpv} onChange={setHpv} format={(v) => `−${v} % Fluss`} />
        <Slider label="FiO₂" min={0.3} max={1} step={0.05} value={fio2} onChange={setFio2} format={(v) => de(v, 2)} />
        <p className="muted small">
          Gestrichelt: Iso-Shunt-Linien. Ab etwa 30 % Shunt hebt eine höhere FiO₂ den paO₂ kaum noch. Die rechte Lunge ist größer; liegt sie
          oben und wird nicht beatmet, ist der Shunt größer. Volatile Anästhetika in hoher Dosis, Vasodilatatoren, Hypokapnie und hoher PEEP
          der beatmeten Lunge schwächen die HPV.
        </p>
      </div>
    </Figure>
  )
}
