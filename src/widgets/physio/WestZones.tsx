import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { pressureAtHeight, westZone } from './models/physiology'

/**
 * West-Zonen der Lunge. Die Zone einer Höhe folgt allein aus dem Vergleich
 * von Alveolardruck, pulmonalarteriellem und pulmonalvenösem Druck auf
 * dieser Höhe. Beatmung und Hypovolämie lassen Zone 1 entstehen, die es
 * beim stehenden Gesunden nicht gibt.
 */

const W = 760
const H = 380
const PAD = { l: 96, t: 40, b: 46 }
const COL_W = 210
const BANDS = 16

const de = (v: number, d = 0) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

const ZONE_FILL: Record<number, string> = { 1: 'var(--bad)', 2: 'var(--fig-cond)', 3: 'var(--fig-ven)' }

export default function WestZones(props: FigureProps) {
  const [pap, setPap] = useState(20)
  const [alveolar, setAlveolar] = useState(0)
  const [upright, setUpright] = useState(true)

  // Höhe der Lunge über und unter der Herzebene
  const span = upright ? 30 : 20
  const top = span * 0.5
  const bandH = (H - PAD.t - PAD.b) / BANDS
  const pvHeart = 8

  const bands = Array.from({ length: BANDS }, (_, i) => {
    // Höhe über dem Herzen in cm, von oben nach unten
    const height = top - ((i + 0.5) / BANDS) * span
    const pa = pressureAtHeight(pap, height)
    const pv = pressureAtHeight(pvHeart, height)
    return { i, height, pa, pv, zone: westZone(alveolar, pa, pv) }
  })

  const share = (z: number) => bands.filter((b) => b.zone === z).length / BANDS

  return (
    <Figure title="West-Zonen der Lunge" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Lunge in Höhenbänder geteilt, je nach Druckverhältnis einer West-Zone zugeordnet">
        <text x={PAD.l} y={PAD.t - 16} className="fig-note">
          {upright ? 'aufrecht, 30 cm Höhenunterschied' : 'Rückenlage, 20 cm Höhenunterschied'}
        </text>

        {bands.map((b) => (
          <g key={b.i}>
            <rect
              x={PAD.l}
              y={PAD.t + b.i * bandH}
              width={COL_W}
              height={bandH - 1}
              fill={ZONE_FILL[b.zone]}
              fillOpacity="0.3"
              stroke="var(--fig-line)"
              strokeWidth="0.6"
            />
            {(b.i === 0 || bands[b.i - 1].zone !== b.zone) && (
              <text x={PAD.l + COL_W + 12} y={PAD.t + b.i * bandH + 15} className="fig-label">
                Zone {b.zone}
              </text>
            )}
          </g>
        ))}

        {/* Höhenachse */}
        {[top, 0, top - span].map((h) => {
          const yy = PAD.t + ((top - h) / span) * (H - PAD.t - PAD.b)
          return (
            <g key={h}>
              <line x1={PAD.l - 6} x2={PAD.l} y1={yy} y2={yy} stroke="var(--fig-line)" strokeWidth="1" />
              <text x={PAD.l - 12} y={yy + 4} textAnchor="end" className="fig-note">
                {h === 0 ? 'Herzebene' : `${de(Math.abs(h))} cm ${h > 0 ? 'darüber' : 'darunter'}`}
              </text>
            </g>
          )
        })}

        {/* Drücke am oberen und unteren Rand */}
        <text x={PAD.l + COL_W + 108} y={PAD.t + 15} className="fig-note">
          apikal: Pa {de(bands[0].pa)} · Pv {de(bands[0].pv)} · PA {de(alveolar)}
        </text>
        <text x={PAD.l + COL_W + 108} y={H - PAD.b - 6} className="fig-note">
          basal: Pa {de(bands[BANDS - 1].pa)} · Pv {de(bands[BANDS - 1].pv)} · PA {de(alveolar)}
        </text>

        <text x={PAD.l + COL_W + 108} y={PAD.t + 60} className="fig-label">
          Zone 1: PA &gt; Pa &gt; Pv
        </text>
        <text x={PAD.l + COL_W + 108} y={PAD.t + 82} className="fig-note">
          ventiliert, kaum perfundiert: alveolärer Totraum
        </text>
        <text x={PAD.l + COL_W + 108} y={PAD.t + 116} className="fig-label">
          Zone 2: Pa &gt; PA &gt; Pv
        </text>
        <text x={PAD.l + COL_W + 108} y={PAD.t + 138} className="fig-note">
          Fluss folgt der Differenz Pa − PA, oft nur systolisch
        </text>
        <text x={PAD.l + COL_W + 108} y={PAD.t + 172} className="fig-label">
          Zone 3: Pa &gt; Pv &gt; PA
        </text>
        <text x={PAD.l + COL_W + 108} y={PAD.t + 194} className="fig-note">
          durchgehender Fluss, niedriges V̇/Q̇
        </text>
        <text x={PAD.l + COL_W + 108} y={PAD.t + 228} className="fig-label">
          V̇/Q̇ von apikal nach basal
        </text>
        <text x={PAD.l + COL_W + 108} y={PAD.t + 250} className="fig-note">
          Spitze etwa 3 · Mitte 0,8 · Basis etwa 0,6
        </text>
        <text x={PAD.l + COL_W + 108} y={PAD.t + 268} className="fig-note">
          beide nehmen zur Basis zu, die Perfusion stärker
        </text>
        <text x={PAD.l} y={H - 10} className="fig-note">
          Alle Drücke in cmH₂O; je cm Höhe über dem Herzen fällt der Gefäßdruck um 1 cmH₂O
        </text>
      </svg>

      <div className="controls">
        <Slider label="pulmonalarterieller Druck in Herzhöhe" value={pap} min={5} max={35} step={1} unit="cmH₂O" onChange={setPap} />
        <Slider label="Alveolardruck (PEEP, Beatmung)" value={alveolar} min={0} max={25} step={1} unit="cmH₂O" onChange={setAlveolar} />
        <div className="segmented">
          <button className={upright ? 'is-active' : ''} onClick={() => setUpright(true)}>
            aufrecht
          </button>
          <button className={upright ? '' : 'is-active'} onClick={() => setUpright(false)}>
            Rückenlage
          </button>
        </div>
      </div>

      <div className="readout">
        <div>
          <span className="muted small">Zone 1</span>
          <strong className={share(1) > 0 ? 'right' : ''}>{de(share(1) * 100)} %</strong>
          <span className="muted small">beim Gesunden nicht vorhanden</span>
        </div>
        <div>
          <span className="muted small">Zone 2</span>
          <strong>{de(share(2) * 100)} %</strong>
          <span className="muted small">größter Teil der Lunge</span>
        </div>
        <div>
          <span className="muted small">Zone 3</span>
          <strong>{de(share(3) * 100)} %</strong>
          <span className="muted small">erhält den größten Teil der Perfusion</span>
        </div>
      </div>
      <p className="muted small">
        {share(1) > 0
          ? 'Zone 1 entsteht, sobald der Alveolardruck den pulmonalarteriellen Druck in dieser Höhe übersteigt: hoher PEEP, Hypovolämie, aufrechte Lagerung. Die betroffenen Alveolen werden ventiliert, aber nicht perfundiert, und vergrößern den alveolären Totraum.'
          : 'Ohne Zone 1 wird jede ventilierte Alveole auch perfundiert. Die Zonen sind physiologisch klar getrennt, anatomisch aber unscharf; sie verschieben sich mit jedem Herzschlag und mit jedem Atemzug.'}
      </p>
    </Figure>
  )
}
