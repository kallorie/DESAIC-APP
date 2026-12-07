import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { de } from '../physio/lib/scale'
import { LOCAL_ANAESTHETICS } from './models/ra'
import { BLOCKS, laBudget } from './models/rp'

/**
 * Lokalanästhetika-Budget bei kombinierten Blockaden: Die Volumina mehrerer
 * Blockaden addieren sich, die Grenzdosis gilt für die Summe.
 */

const LONG = LOCAL_ANAESTHETICS.filter((l) => l.id === 'ropi' || l.id === 'bupi' || l.id === 'mepi' || l.id === 'prilo')

export default function RpLaBudget(props: FigureProps) {
  const [sel, setSel] = useState<string[]>(['tap', 'rsb'])
  const [la, setLa] = useState('ropi')
  const [pct, setPct] = useState(0.375)
  const [kg, setKg] = useState(70)
  const toggle = (id: string) => setSel((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))
  // Bilaterale Rumpfblockaden zählen doppelt
  const ids = sel.flatMap((id) => (BLOCKS.find((b) => b.id === id)?.region === 'rumpf' ? [id, id] : [id]))
  const b = laBudget(ids, la, pct, kg)
  const { ml, mg, fraction: frac } = b
  const color = frac > 1 ? 'var(--bad)' : frac > 0.8 ? 'var(--warn)' : 'var(--brand)'
  const BX = 40
  const BW = 560
  const scaleMax = Math.max(1.5, frac * 1.05)
  const bx = (f: number) => BX + (BW * f) / scaleMax
  return (
    <Figure title="Lokalanästhetika-Budget kombinierter Blockaden" interactive {...props}>
      <div className="chips row" role="group" aria-label="Blockaden">
        {BLOCKS.map((x) => (
          <button key={x.id} type="button" className={`chip ${sel.includes(x.id) ? 'on' : ''}`} onClick={() => toggle(x.id)}>
            {x.name}
          </button>
        ))}
      </div>
      <div className="chips row" role="group" aria-label="Lokalanästhetikum">
        {LONG.map((l) => (
          <button
            key={l.id}
            type="button"
            className={`chip ${la === l.id ? 'on' : ''}`}
            onClick={() => {
              setLa(l.id)
              setPct(l.concentrations[l.concentrations.length > 2 ? 1 : 0])
            }}
          >
            {l.name}
          </button>
        ))}
      </div>
      <svg
        viewBox="0 0 720 150"
        className="chart"
        role="img"
        aria-label={`${de(ml, 0)} ml, ${de(mg, 0)} mg, ${de(frac * 100, 0)} % der Grenzdosis`}
      >
        <rect x={BX} y={50} width={BW} height={30} rx={4} fill="var(--surface-2, var(--brand-soft))" opacity={0.5} />
        <rect x={BX} y={50} width={Math.max(0, bx(Math.min(frac, scaleMax)) - BX)} height={30} rx={4} fill={color} />
        <line x1={bx(1)} y1={36} x2={bx(1)} y2={94} stroke="var(--text)" strokeWidth={2} strokeDasharray="4 3" />
        <text x={bx(1)} y={30} textAnchor="middle" className="fig-note">
          Grenzdosis {de(b.maxMg, 0)} mg
        </text>
        <text x={BX} y={30} className="fig-label">
          {de(ml, 0)} ml × {de(pct * 10, pct * 10 < 10 ? 2 : 0)} mg/ml = {de(mg, 0)} mg
        </text>
        <text x={BX} y={112} className="fig-value" style={{ fontSize: 20, fill: color }}>
          {de(frac * 100, 0)} % der Grenzdosis
        </text>
        <text x={BX} y={134} className="fig-note">
          höchstens {de(b.maxMl, 0)} ml dieser Lösung bei {kg} kg; Rumpfblockaden beidseits gerechnet
        </text>
      </svg>
      <div className="controls">
        <Slider
          label="Konzentration"
          min={0.2}
          max={1}
          step={0.025}
          value={pct}
          onChange={setPct}
          format={(v) => `${de(v, 3).replace(/0+$/, '').replace(/,$/, '')} %`}
        />
        <Slider label="Körpergewicht" min={10} max={120} step={1} value={kg} onChange={setKg} format={(v) => `${v} kg`} />
        <p className="muted small">
          Grenzdosen ohne Adrenalin als Orientierung. Sie schützen nicht sicher vor einer Intoxikation, weil die Resorption vom
          Injektionsort abhängt (interkostal und Faszienebenen am höchsten). Bei Kindern, Älteren, Herz- und Leberinsuffizienz wird
          reduziert.
        </p>
      </div>
    </Figure>
  )
}
