import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { respiratoryRisk } from './models/neurointensiv'

/**
 * Neuromuskuläre Ateminsuffizienz bei Guillain-Barré-Syndrom und
 * myasthener Krise: Bettseitige Messungen der Atemmuskelkraft nach der
 * 20/30/40-Regel zeigen die Gefährdung, bevor die Blutgase entgleisen.
 */

const DISEASE = {
  gbs: {
    label: 'Guillain-Barré-Syndrom',
    lines: [
      'aufsteigende schlaffe Parese, Areflexie',
      'autonome Instabilität: Blutdruck, Rhythmus',
      'IVIG 0,4 g/kg/d über 5 Tage oder Plasmapherese',
      'kein Succinylcholin (Hyperkaliämie)',
    ],
  },
  mg: {
    label: 'Myasthene Krise',
    lines: [
      'belastungsabhängige Schwäche, Bulbärsymptome',
      'Auslöser: Infekt, Medikamente, Operation',
      'IVIG oder Plasmapherese, Immuntherapie',
      'cholinerge Krise abgrenzen (Muskarinzeichen)',
    ],
  },
}

export default function NiResp(props: FigureProps) {
  const [dz, setDz] = useState<'gbs' | 'mg'>('gbs')
  const [vc, setVc] = useState(24)
  const [nif, setNif] = useState(-28)
  const [pe, setPe] = useState(45)
  const r = respiratoryRisk(vc, nif, pe)
  const color = r.n === 0 ? 'var(--brand)' : r.n === 1 ? 'var(--fig-cond)' : 'var(--bad)'
  const bars = [
    { label: 'VK', value: vc, max: 70, thr: 20, unit: 'ml/kg', bad: vc < 20 },
    { label: 'PImax', value: -nif, max: 100, thr: 30, unit: 'cmH₂O', bad: nif > -30 },
    { label: 'PEmax', value: pe, max: 120, thr: 40, unit: 'cmH₂O', bad: pe < 40 },
  ]
  return (
    <Figure title="Neuromuskuläre Ateminsuffizienz: 20/30/40-Regel" interactive {...props}>
      <div className="chips row">
        {(['gbs', 'mg'] as const).map((k) => (
          <button key={k} type="button" className={`chip ${k === dz ? 'on' : ''}`} onClick={() => setDz(k)}>
            {DISEASE[k].label}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 720 230" className="chart" role="img" aria-label={`${r.n} von 3 Kriterien: ${r.level}`}>
        {bars.map((b, i) => {
          const y = 24 + i * 52
          const w = 300
          const sx = (v: number) => 90 + (Math.min(Math.max(v, 0), b.max) / b.max) * w
          return (
            <g key={b.label}>
              <text x={14} y={y + 16} className="fig-label">
                {b.label}
              </text>
              <rect x={90} y={y} width={w} height={22} rx={4} fill="var(--fig-grid)" opacity={0.5} />
              <rect x={90} y={y} width={sx(b.value) - 90} height={22} rx={4} fill={b.bad ? 'var(--bad)' : 'var(--brand)'} opacity={0.8} />
              <line x1={sx(b.thr)} x2={sx(b.thr)} y1={y - 4} y2={y + 26} stroke="var(--text)" strokeDasharray="3 2" />
              <text x={sx(b.thr)} y={y + 38} textAnchor="middle" className="fig-note" style={{ fontSize: 10 }}>
                {b.thr}
              </text>
              <text x={400} y={y + 16} className="fig-note">
                {b.value} {b.unit}
              </text>
            </g>
          )
        })}
        <text x={14} y={204} className="fig-value" style={{ fontSize: 17, fill: color }}>
          {r.n} von 3 Kriterien: {r.level}
        </text>
        <g transform="translate(480 30)">
          <text x={0} y={0} className="fig-label">
            {DISEASE[dz].label}
          </text>
          {DISEASE[dz].lines.map((l, i) => (
            <text key={l} x={0} y={26 + i * 22} className="fig-note" style={{ fontSize: 10.5 }}>
              · {l}
            </text>
          ))}
        </g>
      </svg>
      <div className="controls">
        <Slider label="Vitalkapazität" min={5} max={70} step={1} value={vc} onChange={setVc} format={(v) => `${v} ml/kg`} />
        <Slider
          label="Maximaler Inspirationsdruck"
          min={-100}
          max={-5}
          step={1}
          value={nif}
          onChange={setNif}
          format={(v) => `${v} cmH₂O`}
        />
        <Slider label="Maximaler Exspirationsdruck" min={10} max={120} step={1} value={pe} onChange={setPe} format={(v) => `${v} cmH₂O`} />
        <p className="muted small">
          Die Hyperkapnie ist ein spätes Zeichen. Entscheidend sind der Verlauf der Messwerte, Schluckstörung mit Aspirationsgefahr und
          schwacher Hustenstoß. Intubiert wird früh und elektiv, nicht erst in der Erschöpfung.
        </p>
      </div>
    </Figure>
  )
}
