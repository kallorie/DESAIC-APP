import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { ESOPHAGECTOMY_APPROACHES, conduitPerfusion } from './models/thorax'

/**
 * Durchblutung des Magenhochzugs nach Ösophagusresektion: Sie hängt am
 * Perfusionsdruck, am Vasopressor und an der Volumenbilanz zugleich.
 */

const de = (v: number, d = 0) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

export default function ThConduitPerfusion(props: FigureProps) {
  const [map, setMap] = useState(70)
  const [nor, setNor] = useState(0.1)
  const [balance, setBalance] = useState(3)
  const c = conduitPerfusion({ map, noradrenaline: nor, balance })
  const colour = c.band === 'gut' ? 'var(--brand)' : c.band === 'grenzwertig' ? 'var(--fig-cond)' : 'var(--bad)'
  const bars: [string, number][] = [
    ['Perfusionsdruck', c.pressure],
    ['kein Vasopressorüberschuss', c.vasoconstriction],
    ['kein Ödem', c.oedema],
  ]

  return (
    <Figure title="Durchblutung des Magenhochzugs" interactive {...props}>
      <svg viewBox="0 0 720 230" className="chart" role="img" aria-label={`Durchblutung ${de(c.perfusion * 100)} Prozent, ${c.band}`}>
        <text x={16} y={24} className="fig-label">
          Die drei Beiträge und ihr Produkt
        </text>
        {bars.map(([label, v], i) => (
          <g key={label} transform={`translate(16 ${40 + i * 40})`}>
            <text x={0} y={18} className="fig-note">
              {label}
            </text>
            <rect x={260} y={4} width={360} height={18} rx={4} fill="var(--fig-ven)" opacity={0.14} />
            <rect x={260} y={4} width={Math.max(2, v * 360)} height={18} rx={4} fill="var(--fig-ven)" opacity={0.7} />
            <text x={632} y={18} className="fig-note">
              {de(v * 100)} %
            </text>
          </g>
        ))}
        <rect x={16} y={168} width={688} height={46} rx={8} fill={colour} opacity={0.14} />
        <text x={28} y={190} className="fig-value" style={{ fontSize: 16, fill: colour }}>
          Durchblutung {de(c.perfusion * 100)} % des Ausgangswerts: {c.band}
        </text>
        <text x={28} y={208} className="fig-note">
          Der Schlauch lebt von submukösen Gefäßen; Druck, Vasopressor und Volumen wirken zugleich auf ihn.
        </text>
      </svg>

      <div className="controls">
        <Slider label="Arterieller Mitteldruck" value={map} min={50} max={95} step={1} unit="mmHg" onChange={setMap} />
        <Slider label="Noradrenalin" value={nor} min={0} max={0.4} step={0.01} unit="µg/kg/min" format={(v) => v.toFixed(2).replace('.', ',')} onChange={setNor} />
        <Slider label="Positive Volumenbilanz" value={balance} min={0} max={8} step={0.5} unit="l" format={(v) => v.toFixed(1).replace('.', ',')} onChange={setBalance} />
        <ul className="muted small">
          {ESOPHAGECTOMY_APPROACHES.map((a) => (
            <li key={a.id}>
              <strong>{a.label}</strong>: {a.access}. Anästhesie: {a.anaesthesia}. Gefahr: {a.risk}.
            </li>
          ))}
        </ul>
      </div>
    </Figure>
  )
}
