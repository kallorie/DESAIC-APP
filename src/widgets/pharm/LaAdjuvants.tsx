import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { BLOCK_ADJUVANTS, adjuvantDuration } from './models/lokalanaesthetika'

/**
 * Zusätze verlängern die Analgesie einer peripheren Blockade um einen Faktor,
 * nicht um eine feste Zeit: Je länger der Block ohnehin hält, desto größer ist
 * der absolute Gewinn. Die Effekte verschiedener Zusätze addieren sich nicht.
 */

const X0 = 54
const W = 330
const ROW = 34

export default function LaAdjuvants(props: FigureProps) {
  const [base, setBase] = useState(600)
  const [sel, setSel] = useState<string | null>('dexamethason-iv')
  const rows = BLOCK_ADJUVANTS.map((a) => ({ a, minutes: adjuvantDuration(base, a) }))
  const max = Math.max(...rows.map((r) => r.minutes))
  const H = 56 + rows.length * ROW + 40
  const chosen = BLOCK_ADJUVANTS.find((a) => a.id === sel)
  const fmtH = (m: number) => `${(m / 60).toLocaleString('de-DE', { maximumFractionDigits: 1 })} h`
  return (
    <Figure title="Zusätze zur Verlängerung peripherer Blockaden" interactive {...props}>
      <svg viewBox={`0 0 720 ${H}`} className="chart" role="img" aria-label={`Blockdauer ohne Zusatz ${fmtH(base)}`}>
        <text x={X0} y={20} className="fig-label">
          ohne Zusatz {fmtH(base)}
        </text>
        <line x1={X0 + (base / max) * W} y1={28} x2={X0 + (base / max) * W} y2={H - 46} stroke="var(--text)" strokeWidth={1.6} strokeDasharray="3 3" />
        {rows.map((r, i) => {
          const y = 36 + i * ROW
          const on = r.a.id === sel
          return (
            <g key={r.a.id} onClick={() => setSel(r.a.id)} style={{ cursor: 'pointer' }}>
              <rect
                x={X0}
                y={y}
                width={Math.max(3, (r.minutes / max) * W)}
                height={22}
                rx={4}
                fill={r.a.route === 'systemisch' ? 'var(--fig-ven)' : 'var(--fig-art)'}
                opacity={on ? 0.95 : 0.45}
              />
              <text x={X0 + (r.minutes / max) * W + 10} y={y + 16} className="fig-value" style={{ fontSize: 13 }}>
                {fmtH(r.minutes)}
              </text>
              <text x={X0 + W + 86} y={y + 16} className="fig-note">
                {r.a.name} · {r.a.dose}
              </text>
            </g>
          )
        })}
        <text x={X0} y={H - 24} className="fig-note">
          {chosen ? `${chosen.name}: Faktor ${chosen.factor.toLocaleString('de-DE')} · ${chosen.note}` : 'Balken antippen für Einzelheiten'}
        </text>
      </svg>
      <div className="controls">
        <Slider
          label="Dauer ohne Zusatz"
          min={240}
          max={960}
          step={30}
          value={base}
          onChange={setBase}
          format={(v) => `${(v / 60).toLocaleString('de-DE', { maximumFractionDigits: 1 })} h`}
        />
        <p className="muted small">
          Blau: systemische Gabe, rot: perineurale Gabe. Dexamethason intravenös erreicht fast den Effekt der perineuralen Gabe, ist
          dafür zugelassen und wirkt zugleich antiemetisch; es ist deshalb der bevorzugte Zusatz. Die Faktoren sind gerundete
          Mittelwerte aus Metaanalysen und gelten für langwirksame Lokalanästhetika.
        </p>
      </div>
    </Figure>
  )
}
