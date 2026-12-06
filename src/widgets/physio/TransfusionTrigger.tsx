import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { de } from './lib/scale'
import { PBM_PILLARS, PHYSIOLOGIC_TRIGGER, hbRise } from './models/haemostase'

/**
 * Der Transfusionstrigger ist keine Zahl allein. Die Abbildung legt den
 * Hämoglobinkorridor und die physiologischen Zeichen nebeneinander und
 * rechnet den zu erwartenden Anstieg nach einem Konzentrat aus.
 */

const W = 700
const H = 300
const BAR_X = 60
const BAR_W = 420
const BAR_Y = 74
const BAR_H = 36
const HB_MIN = 4
const HB_MAX = 14

const BANDS = [
  { from: 4, to: 6, label: 'Transfusion indiziert', color: 'var(--bad)' },
  { from: 6, to: 8, label: 'abhängig von den physiologischen Zeichen', color: 'var(--warn)' },
  { from: 8, to: 10, label: 'nur bei eingeschränkter Kompensation', color: 'var(--fig-cond)' },
  { from: 10, to: 14, label: 'praktisch nie indiziert', color: 'var(--fig-ven)' },
]

const sx = (hb: number) => BAR_X + ((hb - HB_MIN) / (HB_MAX - HB_MIN)) * BAR_W

export default function TransfusionTrigger(props: FigureProps) {
  const [hb, setHb] = useState(7.2)
  const [weight, setWeight] = useState(70)
  const [signs, setSigns] = useState<string[]>([])
  const rise = hbRise(weight)
  const band = BANDS.find((b) => hb >= b.from && hb < b.to) ?? BANDS.at(-1)!
  const indicated = hb < 6 || (hb < 8 && signs.length > 0) || (hb < 10 && signs.length > 1)

  const toggle = (s: string) => setSigns((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]))

  return (
    <Figure title="Transfusionstrigger und Patient Blood Management" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Transfusionskorridor bei einem Hämoglobin von ${de(hb, 1)} Gramm je Deziliter`}>
        <text x={16} y={26} className="fig-label">
          Hämoglobinkorridor nach den Querschnitts-Leitlinien
        </text>
        <text x={16} y={46} className="fig-note">
          Der Wert allein entscheidet nur an den Rändern; dazwischen entscheiden die physiologischen Zeichen.
        </text>

        {BANDS.map((b) => (
          <g key={b.label}>
            <rect x={sx(b.from)} y={BAR_Y} width={sx(b.to) - sx(b.from)} height={BAR_H} style={{ fill: b.color }} opacity={0.22} />
            <line x1={sx(b.from)} x2={sx(b.from)} y1={BAR_Y} y2={BAR_Y + BAR_H + 6} stroke="var(--fig-line)" strokeWidth={0.8} />
          </g>
        ))}
        <rect x={BAR_X} y={BAR_Y} width={BAR_W} height={BAR_H} fill="none" stroke="var(--fig-line)" strokeWidth={1} />
        {[4, 6, 8, 10, 12, 14].map((v) => (
          <text key={v} x={sx(v)} y={BAR_Y + BAR_H + 20} textAnchor="middle" className="tick">
            {de(v, 0)}
          </text>
        ))}
        <text x={BAR_X + BAR_W / 2} y={BAR_Y + BAR_H + 40} textAnchor="middle" className="axis-label">
          Hämoglobin [g/dl]
        </text>

        <line x1={sx(hb)} x2={sx(hb)} y1={BAR_Y - 14} y2={BAR_Y + BAR_H} stroke="var(--fig-art)" strokeWidth={2} />
        <circle cx={sx(hb)} cy={BAR_Y - 14} r={4} fill="var(--fig-art)" />
        <text x={sx(hb)} y={BAR_Y - 22} textAnchor="middle" className="fig-value">
          {de(hb, 1)}
        </text>
        <rect x={sx(hb)} y={BAR_Y + 8} width={Math.max(sx(hb + rise) - sx(hb), 2)} height={BAR_H - 16} fill="var(--fig-art)" opacity={0.3} />
        <text x={sx(hb + rise) + 6} y={BAR_Y + BAR_H - 12} className="fig-note">
          + {de(rise, 1)} nach einem Konzentrat
        </text>

        <text x={BAR_X} y={BAR_Y + BAR_H + 66} className="fig-label" style={{ fill: band.color }}>
          {band.label}
        </text>
        <text x={BAR_X} y={BAR_Y + BAR_H + 86} className="fig-value" style={{ fill: indicated ? 'var(--bad)' : 'var(--fig-ven)' }}>
          {indicated ? 'Transfusion begründbar' : 'keine Transfusion'}
        </text>
        <text x={BAR_X} y={BAR_Y + BAR_H + 104} className="fig-note">
          {signs.length === 0 ? 'kein physiologisches Zeichen angegeben' : `${de(signs.length, 0)} physiologische Zeichen angegeben`}
        </text>

        <g transform={`translate(${BAR_X + BAR_W + 32} ${BAR_Y - 20})`}>
          <text className="fig-label">Drei Säulen des Patient Blood Management</text>
          {PBM_PILLARS.map((p, i) => (
            <g key={p.id}>
              <circle cx={6} cy={20 + i * 30} r={6} fill="var(--brand)" opacity={0.7} />
              <text x={6} y={24 + i * 30} textAnchor="middle" className="fig-value" style={{ fill: 'var(--surface)' }}>
                {i + 1}
              </text>
              <text x={20} y={24 + i * 30} className="fig-note">
                {p.label}
              </text>
            </g>
          ))}
        </g>
      </svg>

      <div className="controls">
        <Slider label="Hämoglobin" value={hb} min={4} max={14} step={0.1} unit="g/dl" format={(v) => de(v, 1)} onChange={setHb} />
        <Slider label="Körpergewicht" value={weight} min={40} max={120} step={5} unit="kg" format={(v) => de(v, 0)} onChange={setWeight} />
        <div className="segmented">
          {PHYSIOLOGIC_TRIGGER.map((s) => (
            <button key={s} type="button" className={signs.includes(s) ? 'is-active' : ''} onClick={() => toggle(s)}>
              {s}
            </button>
          ))}
        </div>
        <p className="fig-note">
          Ein Erythrozytenkonzentrat enthält etwa 55 g Hämoglobin und hebt den Wert bei einem Erwachsenen von 70 kg um
          gut ein Gramm je Deziliter; bei kleinerem Blutvolumen entsprechend mehr. Transfundiert wird nach jeder
          einzelnen Einheit neu bewertet, nicht in Paaren.
        </p>
      </div>
    </Figure>
  )
}
