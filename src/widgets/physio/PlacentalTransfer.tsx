import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { ionTrapping, PLACENTAL_DRUGS } from './models/lebensphasen'

/** Plazentagängigkeit gebräuchlicher Substanzen und das Ion Trapping bei fetaler Azidose. */

const X0 = 190
const W = 260
const fmt = (v: number, d = 2) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

export default function PlacentalTransfer(props: FigureProps) {
  const [fetalPh, setFetalPh] = useState(7.3)
  const trap = ionTrapping(8.1, 7.4, fetalPh)
  const rowH = 22
  return (
    <Figure title="Plazentare Übertragung und Ion Trapping" interactive {...props}>
      <svg viewBox={`0 0 720 ${PLACENTAL_DRUGS.length * rowH + 110}`} className="chart" role="img" aria-label={`Verhältnis fetaler zu maternaler Konzentration; Anreicherung von Lidocain bei pH ${fmt(fetalPh, 2)} um Faktor ${fmt(trap)}`}>
        <text x={X0} y={16} className="fig-label">
          fetale / maternale Konzentration
        </text>
        {PLACENTAL_DRUGS.map((d, i) => {
          const y = 34 + i * rowH
          return (
            <g key={d.name}>
              <text x={X0 - 10} y={y + 11} textAnchor="end" className="fig-note">
                {d.name}
              </text>
              <rect x={X0} y={y} width={d.fm * W} height={14} rx={3} fill={d.ionised ? 'var(--fig-ven)' : 'var(--fig-art)'} />
              <text x={X0 + W + 14} y={y + 11} className="fig-note">
                {fmt(d.fm, 2)} · {d.mw.toLocaleString('de-DE')} g/mol · {d.ionised ? 'ionisiert' : 'nicht ionisiert'}
              </text>
            </g>
          )
        })}
        <text x={X0} y={PLACENTAL_DRUGS.length * rowH + 58} className="fig-label">
          Lidocain (pKa 8,1) bei maternalem pH 7,40 und fetalem pH {fmt(fetalPh, 2)}:
        </text>
        <text x={X0} y={PLACENTAL_DRUGS.length * rowH + 82} className="fig-value" style={{ fontSize: 16, fill: trap > 1.3 ? 'var(--bad)' : 'var(--brand)' }}>
          Anreicherung im Feten um den Faktor {fmt(trap)}
        </text>
      </svg>
      <div className="controls">
        <Slider label="Fetaler pH" min={6.9} max={7.45} step={0.05} value={fetalPh} onChange={setFetalPh} format={(v) => fmt(v, 2)} />
        <p className="muted small">
          Die Plazenta wird durch Diffusion überwunden: Kleine, lipophile, wenig proteingebundene und nicht ionisierte Moleküle passieren leicht,
          große und geladene kaum. Schwache Basen wie Lokalanästhetika liegen im azidotischen Feten vermehrt ionisiert vor und können die Membran
          nicht zurückpassieren; sie reichern sich an (Ion Trapping). Die Werte sind gerundete Mittelwerte aus Nabelvenenmessungen.
        </p>
      </div>
    </Figure>
  )
}
