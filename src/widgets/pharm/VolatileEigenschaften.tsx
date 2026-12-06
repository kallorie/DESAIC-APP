import Figure, { type FigureProps } from '../../components/Figure'
import { AGENTS } from './models/inhalation'

/**
 * Physikochemische Kenngrößen der volatilen Anästhetika: Dampfdruck bei 20 °C
 * und Siedepunkt auf einer gemeinsamen Achse, mit der Sättigungskonzentration
 * als abgeleiteter Größe.
 */

const W = 680
const H = 360
const PAD = { l: 96, r: 150, t: 36, b: 92 }

const VOLATILE = AGENTS.filter((a) => a.dichte)
const MAX_DRUCK = 101.3

const de = (v: number, d = 1) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

export default function VolatileEigenschaften(props: FigureProps) {
  const plotW = W - PAD.l - PAD.r
  const rowH = (H - PAD.t - PAD.b) / VOLATILE.length
  const x = (kpa: number) => PAD.l + (Math.min(kpa, MAX_DRUCK) / MAX_DRUCK) * plotW

  return (
    <Figure title="Dampfdruck und Sättigungskonzentration" {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Dampfdruck der volatilen Anästhetika bei 20 Grad Celsius mit abgeleiteter Sättigungskonzentration">
        {[0, 20, 40, 60, 80, 100].map((t) => (
          <g key={t}>
            <line x1={x(t)} x2={x(t)} y1={PAD.t - 10} y2={H - PAD.b} className="grid" />
            <text x={x(t)} y={H - PAD.b + 18} textAnchor="middle" className="tick">
              {t}
            </text>
          </g>
        ))}
        <text x={PAD.l + plotW / 2} y={H - PAD.b + 44} textAnchor="middle" className="axis-label">
          Dampfdruck bei 20 °C [kPa]
        </text>

        {/* Atmosphärendruck als Grenze */}
        <line x1={x(MAX_DRUCK)} x2={x(MAX_DRUCK)} y1={PAD.t - 16} y2={H - PAD.b} className="fig-dash" />
        <text x={x(MAX_DRUCK) - 6} y={PAD.t - 20} textAnchor="end" className="fig-note">
          101,3 kPa = Umgebungsdruck
        </text>

        {VOLATILE.map((a, i) => {
          const y = PAD.t + i * rowH + rowH / 2
          const saett = (a.dampfdruck / MAX_DRUCK) * 100
          const heiss = a.siedepunkt < 25
          return (
            <g key={a.key}>
              <text x={PAD.l - 12} y={y + 4} textAnchor="end" className="fig-label">
                {a.name}
              </text>
              <rect
                x={PAD.l}
                y={y - 11}
                width={x(a.dampfdruck) - PAD.l}
                height={22}
                rx={3}
                fill={heiss ? 'var(--fig-art)' : 'var(--fig-ven)'}
                opacity={0.8}
              />
              <text x={x(a.dampfdruck) + 8} y={y + 4} className="fig-value">
                {de(saett, 0)} Vol.-%
              </text>
              <text x={x(a.dampfdruck) + 8} y={y + 18} className="fig-note">
                Siedepunkt {de(a.siedepunkt)} °C
              </text>
            </g>
          )
        })}

        <text x={PAD.l - 80} y={H - 26} className="fig-note">
          Sättigungskonzentration = Dampfdruck / Umgebungsdruck.
        </text>
        <text x={PAD.l - 80} y={H - 10} className="fig-note">
          Rot: Siedepunkt nahe der Raumtemperatur, deshalb beheizter Verdampfer mit Überdruck.
        </text>
      </svg>
    </Figure>
  )
}
