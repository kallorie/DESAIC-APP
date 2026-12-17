import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { AAG_SITUATIONS, LOCAL_ANAESTHETICS, freeFraction } from './models/lokalanaesthetika'

/**
 * Nur der freie Anteil wirkt. Wie groß er ist, hängt von der Proteinbindung der
 * Substanz, von der Konzentration des α₁-sauren Glykoproteins und vom pH ab.
 * Neugeborenes, Schwangerschaft und Azidose erhöhen den freien Anteil bei
 * gleicher Gesamtkonzentration.
 */

const DRUGS = ['lidocain', 'ropivacain', 'bupivacain']
const X0 = 54
const W = 380
const H = 230

function pct(v: number): string {
  return `${(v * 100).toLocaleString('de-DE', { maximumFractionDigits: 1 })} %`
}

export default function LaFreeFraction(props: FigureProps) {
  const [situation, setSituation] = useState<(typeof AAG_SITUATIONS)[number]>(AAG_SITUATIONS[0])
  const [pH, setPH] = useState(7.4)
  const drugs = DRUGS.map((id) => LOCAL_ANAESTHETICS.find((d) => d.id === id)!).filter(Boolean)
  const rows = drugs.map((d) => ({
    drug: d,
    free: freeFraction(d.binding, situation.relative, pH),
    reference: freeFraction(d.binding, 1, 7.4),
  }))
  const max = Math.max(0.3, ...rows.map((r) => r.free))
  return (
    <Figure title="Freier Anteil der Lokalanästhetika im Plasma" interactive {...props}>
      <div className="chips row">
        {AAG_SITUATIONS.map((s) => (
          <button key={s.id} type="button" className={`chip ${s.id === situation.id ? 'on' : ''}`} onClick={() => setSituation(s)}>
            {s.label}
          </button>
        ))}
      </div>
      <svg viewBox={`0 0 720 ${H}`} className="chart" role="img" aria-label={`Freier Anteil bei ${situation.label} und pH ${pH}`}>
        {rows.map((r, i) => {
          const y = 34 + i * 54
          const bar = (r.free / max) * W
          const ref = (r.reference / max) * W
          const risk = r.free > r.reference * 1.5
          return (
            <g key={r.drug.id}>
              <text x={X0} y={y - 6} className="fig-label">
                {r.drug.name} · Bindung {r.drug.binding} %
              </text>
              <rect x={X0} y={y} width={Math.max(2, bar)} height={22} rx={4} fill={risk ? 'var(--bad)' : 'var(--fig-ven)'} opacity={0.85} />
              <line x1={X0 + ref} y1={y - 3} x2={X0 + ref} y2={y + 25} stroke="var(--text)" strokeWidth={1.6} strokeDasharray="3 3" />
              <text x={X0 + Math.max(2, bar) + 10} y={y + 16} className="fig-value" style={{ fontSize: 14 }}>
                {pct(r.free)}
              </text>
              <text x={X0 + W + 110} y={y + 16} className="fig-note">
                {r.free > r.reference ? `${(r.free / r.reference).toLocaleString('de-DE', { maximumFractionDigits: 1 })}-fach` : 'Referenz'}
              </text>
            </g>
          )
        })}
        <text x={X0} y={H - 30} className="fig-note">
          gestrichelt: freier Anteil beim gesunden Erwachsenen bei pH 7,4
        </text>
        <text x={X0} y={H - 10} className="fig-note">
          {situation.note}
        </text>
      </svg>
      <div className="controls">
        <Slider
          label="Plasma-pH"
          min={7}
          max={7.5}
          step={0.05}
          value={pH}
          onChange={setPH}
          format={(v) => v.toLocaleString('de-DE', { minimumFractionDigits: 2 })}
        />
        <p className="muted small">
          Die Azidose wirkt doppelt: Sie löst Lokalanästhetikum von der Plasmabindung und verschiebt zugleich das Gleichgewicht zur
          geladenen Form, die den Kanal von innen blockiert. Bei einem Krampfanfall steigt deshalb der freie Anteil genau dann, wenn er
          am wenigsten vertragen wird.
        </p>
      </div>
    </Figure>
  )
}
