import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { de } from '../physio/lib/scale'
import { burnArea, NINES, parkland, type Region } from './models/trauma'

/**
 * Neunerregel nach Wallace und Parkland-Formel: Regionen der Vorder- und
 * Rückseite anklicken, daraus verbrannte KOF und Infusionsplan der ersten
 * 24 h. Beim Kleinkind ist der Kopf größer, die Beine kleiner.
 */

type Side = 'v' | 'h'
type Part = { r: Region; shape: 'circle' | 'rect'; x: number; y: number; w: number; h: number; rot?: number }

const PARTS: Part[] = [
  { r: 'kopf', shape: 'circle', x: 0, y: 34, w: 26, h: 26 },
  { r: 'rumpfV', shape: 'rect', x: -38, y: 64, w: 76, h: 130 },
  { r: 'armL', shape: 'rect', x: -66, y: 68, w: 24, h: 128, rot: 8 },
  { r: 'armR', shape: 'rect', x: 42, y: 68, w: 24, h: 128, rot: -8 },
  { r: 'genital', shape: 'rect', x: -9, y: 194, w: 18, h: 18 },
  { r: 'beinL', shape: 'rect', x: -36, y: 198, w: 32, h: 176 },
  { r: 'beinR', shape: 'rect', x: 4, y: 198, w: 32, h: 176 },
]

const key = (s: Side, r: Region) => `${s}-${r}`

export default function TrBurnArea(props: FigureProps) {
  const [age, setAge] = useState<'erwachsen' | 'kind'>('erwachsen')
  const [on, setOn] = useState<Set<string>>(() => new Set(['v-rumpfV', 'v-armR', 'h-armR']))
  const [kg, setKg] = useState(80)
  const [hours, setHours] = useState(1)
  const t = NINES[age]
  const toggle = (k: string) =>
    setOn((s) => {
      const n = new Set(s)
      if (n.has(k)) n.delete(k)
      else n.add(k)
      return n
    })
  const frac: Partial<Record<Region, number>> = {}
  for (const k of on) {
    const r = k.split('-')[1] as Region
    const whole = r === 'rumpfV' || r === 'rumpfH' || r === 'genital'
    frac[r] = (frac[r] ?? 0) + (whole ? 1 : 0.5)
  }
  const tbsa = burnArea(frac, age)
  const p = parkland(kg, tbsa, hours)
  const share = (s: Side, r: Region) => {
    const whole = r === 'rumpfV' || r === 'rumpfH' || r === 'genital'
    if (r === 'rumpfV' && s === 'h') return t.rumpfH
    return whole ? t[r] : t[r] / 2
  }
  const body = (s: Side, cx: number) => (
    <g transform={`translate(${cx} 20)`}>
      <text x={0} y={-4} textAnchor="middle" className="fig-note">
        {s === 'v' ? 'vorne' : 'hinten'}
      </text>
      {PARTS.filter((p) => !(s === 'h' && p.r === 'genital')).map((p) => {
        const r: Region = s === 'h' && p.r === 'rumpfV' ? 'rumpfH' : p.r
        if (t[r] === 0) return null
        const k = key(s, r)
        const burned = on.has(k)
        const common = {
          fill: burned ? 'color-mix(in srgb, var(--bad) 55%, var(--surface))' : 'color-mix(in srgb, var(--fig-line) 22%, var(--surface))',
          stroke: burned ? 'var(--bad)' : 'var(--fig-line)',
          strokeWidth: 1.3,
          style: { cursor: 'pointer' },
          onClick: () => toggle(k),
          role: 'button',
          'aria-label': `${r} ${s === 'v' ? 'vorne' : 'hinten'}`,
        }
        const lx = p.shape === 'circle' ? p.x : p.x + p.w / 2
        const ly = p.shape === 'circle' ? p.y + 4 : p.y + p.h / 2 + 4
        return (
          <g key={k} transform={p.rot ? `rotate(${p.rot} ${p.x + p.w / 2} ${p.y})` : undefined}>
            {p.shape === 'circle' ? (
              <circle cx={p.x} cy={p.y} r={p.w} {...common} />
            ) : (
              <rect x={p.x} y={p.y} width={p.w} height={p.h} rx={8} {...common} />
            )}
            {p.r !== 'genital' && (
              <text x={lx} y={ly} textAnchor="middle" className="fig-note" style={{ pointerEvents: 'none', fontSize: 11 }}>
                {de(share(s, r), 1)}
              </text>
            )}
          </g>
        )
      })}
    </g>
  )
  const big = tbsa >= 20
  return (
    <Figure title="Neunerregel und Parkland-Formel" interactive {...props}>
      <div className="chips row">
        <button type="button" className={`chip ${age === 'erwachsen' ? 'on' : ''}`} onClick={() => setAge('erwachsen')}>
          Erwachsener
        </button>
        <button type="button" className={`chip ${age === 'kind' ? 'on' : ''}`} onClick={() => setAge('kind')}>
          Kleinkind
        </button>
        <button type="button" className="chip" onClick={() => setOn(new Set())}>
          zurücksetzen
        </button>
      </div>
      <svg
        viewBox="0 0 720 400"
        className="chart"
        role="img"
        aria-label={`Verbrannte KOF ${de(tbsa, 1)} %, Parkland ${de(p.total)} ml in 24 h`}
      >
        {body('v', 90)}
        {body('h', 250)}
        <g transform="translate(360 40)">
          <text x={0} y={0} className="fig-note">
            Verbrannte KOF (nur II.- und III.-gradig)
          </text>
          <text x={0} y={26} className="fig-value" style={{ fontSize: 20, fill: big ? 'var(--bad)' : 'var(--text)' }}>
            {de(tbsa, 1)} %
          </text>
          <text x={0} y={64} className="fig-note">
            Parkland: 4 ml × kg × % KOF in 24 h
          </text>
          <text x={0} y={90} className="fig-value" style={{ fontSize: 18, fill: 'var(--text)' }}>
            {de(p.total)} ml
          </text>
          <text x={0} y={128} className="fig-note">
            bis Stunde 8 nach Unfall (Rest der 1. Hälfte)
          </text>
          <text x={0} y={154} className="fig-value" style={{ fontSize: 18, fill: 'var(--fig-art)' }}>
            {de(p.rateFirst)} ml/h
          </text>
          <text x={0} y={192} className="fig-note">
            Stunde 8–24
          </text>
          <text x={0} y={218} className="fig-value" style={{ fontSize: 18, fill: 'var(--fig-ven)' }}>
            {de(p.rateNext)} ml/h
          </text>
          <text x={0} y={256} className="fig-note">
            Steuerung nach Urinausscheidung
          </text>
          <text x={0} y={282} className="fig-value" style={{ fontSize: 18, fill: 'var(--brand)' }}>
            {de(p.urine[0])}–{de(p.urine[1])} ml/h
          </text>
          <text x={0} y={320} className="fig-note" style={{ fill: big ? 'var(--bad)' : 'var(--muted)' }}>
            {big ? 'Ab etwa 20 % KOF formelgesteuerte Infusion, Zentrum erwägen' : 'Unter etwa 15–20 % KOF meist keine Formel nötig'}
          </text>
        </g>
      </svg>
      <div className="controls">
        <Slider label="Körpergewicht" min={10} max={120} step={5} value={kg} onChange={setKg} format={(v) => `${v} kg`} />
        <Slider label="Zeit seit Unfall" min={0} max={8} step={0.5} value={hours} onChange={setHours} format={(v) => `${de(v, 1)} h`} />
        <p className="muted small">
          Regionen anklicken; Zahlen zeigen den Anteil in % KOF. Die Handfläche des Patienten entspricht etwa 1 %. Die Formel ist nur ein
          Startwert: Zu viel Volumen („fluid creep“) führt zu Ödemen und abdominellem Kompartmentsyndrom. Kinder erhalten zusätzlich
          Glukose, Ziel-Urin etwa 1 ml/kg/h.
        </p>
      </div>
    </Figure>
  )
}
