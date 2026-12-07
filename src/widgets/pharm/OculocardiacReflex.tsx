import Figure, { type FigureProps } from '../../components/Figure'
import { AUTONOMIC_REFLEXES } from './models/vegetativ'

/**
 * Der okulokardiale Reflex verbindet einen trigeminalen afferenten Schenkel (Zug
 * an den Augenmuskeln) über den Hirnstamm mit einem vagalen efferenten Schenkel
 * und löst eine Bradykardie bis zur Asystolie aus. Therapie: Reiz stoppen, bei
 * Persistenz Atropin. Die Tabelle fasst weitere anästhesierelevante Reflexe.
 */

const W = 720
const ARC_H = 190
const ROW_H = 40
const TABLE_TOP = ARC_H + 20

const oc = AUTONOMIC_REFLEXES[0]
const others = AUTONOMIC_REFLEXES.slice(1)

const STEPS = [
  { x: 60, label: 'Zug am Bulbus /\nAugenmuskel', accent: 'var(--fig-tissue)' },
  { x: 250, label: 'N. trigeminus\n(afferent)', accent: 'var(--violet)' },
  { x: 440, label: 'Hirnstamm\n(N.-vagus-Kerne)', accent: 'var(--brand)' },
  { x: 620, label: 'N. vagus →\nHerz: Bradykardie', accent: 'var(--bad)' },
]

const BOX_W = 130
const BOX_H = 56
const BOX_Y = 60

export default function OculocardiacReflex(props: FigureProps) {
  return (
    <Figure title="Okulokardialer Reflex und autonome Reflexe" {...props}>
      <svg viewBox={`0 0 ${W} ${TABLE_TOP + others.length * ROW_H + 20}`} className="chart" role="img" aria-label="Reflexbogen des okulokardialen Reflexes und weitere autonome Reflexe">
        <defs>
          <marker id="ocr-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="var(--fig-line)" />
          </marker>
        </defs>
        <text x={16} y={32} className="fig-value" style={{ fill: 'var(--text)', fontSize: 13 }}>
          {oc.reflex}
        </text>
        {STEPS.map((s, i) => {
          const cx = s.x
          return (
            <g key={i}>
              <rect x={cx - BOX_W / 2} y={BOX_Y} width={BOX_W} height={BOX_H} rx={9} fill="var(--surface)" stroke={s.accent} strokeWidth={1.4} />
              {s.label.split('\n').map((l, j) => (
                <text key={j} x={cx} y={BOX_Y + 24 + j * 15} textAnchor="middle" className="fig-value" style={{ fill: 'var(--text)', fontSize: 10.5 }}>
                  {l}
                </text>
              ))}
              {i < STEPS.length - 1 && (
                <line
                  x1={cx + BOX_W / 2}
                  y1={BOX_Y + BOX_H / 2}
                  x2={STEPS[i + 1].x - BOX_W / 2 - 4}
                  y2={BOX_Y + BOX_H / 2}
                  stroke="var(--fig-line)"
                  strokeWidth={1.4}
                  markerEnd="url(#ocr-arrow)"
                />
              )}
            </g>
          )
        })}
        <text x={16} y={BOX_Y + BOX_H + 34} className="fig-note" style={{ fontSize: 11, fontStyle: 'italic' }}>
          Therapie: {oc.therapie}
        </text>

        <text x={16} y={TABLE_TOP - 6} className="fig-value" style={{ fill: 'var(--text)', fontSize: 12 }}>
          Weitere Reflexe
        </text>
        <line x1={16} y1={TABLE_TOP + 4} x2={W - 16} y2={TABLE_TOP + 4} stroke="var(--fig-line)" strokeWidth={0.8} />
        {others.map((r, i) => {
          const y = TABLE_TOP + 20 + i * ROW_H
          return (
            <g key={r.reflex}>
              <text x={16} y={y} className="fig-value" style={{ fill: 'var(--brand)', fontSize: 11.5 }}>
                {r.reflex}
              </text>
              <text x={240} y={y} className="fig-note" style={{ fontSize: 10.5 }}>
                {r.ausloeser}
              </text>
              <text x={480} y={y} className="fig-note" style={{ fontSize: 10.5 }}>
                {r.folge}
              </text>
              <line x1={16} y1={y + 12} x2={W - 16} y2={y + 12} stroke="var(--fig-line)" strokeWidth={0.3} />
            </g>
          )
        })}
      </svg>
    </Figure>
  )
}
