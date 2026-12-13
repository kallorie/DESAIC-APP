import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { de } from '../physio/lib/scale'
import { coagChecks, type CoagInput } from './models/trauma'

/**
 * Traumainduzierte Koagulopathie: Die letale Trias aus Hypothermie, Azidose
 * und Koagulopathie verstärkt sich gegenseitig. Rahmenbedingungen und
 * Zielwerte der Gerinnungstherapie im Überblick.
 */

const fmt: Record<keyof CoagInput, (v: number) => string> = {
  temp: (v) => `${de(v, 1)} °C`,
  ph: (v) => de(v, 2),
  ca: (v) => `${de(v, 2)} mmol/l`,
  fib: (v) => `${de(v, 1)} g/l`,
  plt: (v) => `${v}/nl`,
  hb: (v) => `${de(v, 1)} g/dl`,
}

export default function TrCoagTargets(props: FigureProps) {
  const [v, setV] = useState<CoagInput>({ temp: 34.5, ph: 7.18, ca: 0.95, fib: 1.2, plt: 90, hb: 8 })
  const [sht, setSht] = useState(false)
  const checks = coagChecks(v, sht)
  const set = (k: keyof CoagInput) => (x: number) => setV((s) => ({ ...s, [k]: x }))
  const tri = {
    hypo: !checks[0].ok,
    azid: !checks[1].ok,
    koag: checks.slice(2, 5).some((c) => !c.ok),
  }
  const node = (x: number, y: number, label: string, bad: boolean) => (
    <g>
      <circle
        cx={x}
        cy={y}
        r={44}
        fill={bad ? 'color-mix(in srgb, var(--bad) 22%, var(--surface))' : 'var(--surface)'}
        stroke={bad ? 'var(--bad)' : 'var(--fig-line)'}
        strokeWidth={bad ? 2.5 : 1.2}
      />
      <text x={x} y={y + 4} textAnchor="middle" className="fig-label" style={{ fontSize: 10 }}>
        {label}
      </text>
    </g>
  )
  const nBad = Object.values(tri).filter(Boolean).length
  return (
    <Figure title="Letale Trias und Gerinnungsziele" interactive {...props}>
      <div className="chips row">
        <button type="button" className={`chip ${!sht ? 'on' : ''}`} onClick={() => setSht(false)}>
          ohne SHT
        </button>
        <button type="button" className={`chip ${sht ? 'on' : ''}`} onClick={() => setSht(true)}>
          mit Schädel-Hirn-Trauma
        </button>
      </div>
      <svg viewBox="0 0 720 260" className="chart" role="img" aria-label={`${nBad} von 3 Elementen der letalen Trias aktiv`}>
        <g stroke={nBad >= 2 ? 'var(--bad)' : 'var(--fig-line)'} strokeWidth={nBad >= 2 ? 2.4 : 1.2}>
          <line x1={130} y1={56} x2={60} y2={196} />
          <line x1={130} y1={56} x2={200} y2={196} />
          <line x1={60} y1={196} x2={200} y2={196} />
        </g>
        {node(130, 56, 'Hypothermie', tri.hypo)}
        {node(60, 196, 'Azidose', tri.azid)}
        {node(200, 196, 'Koagulopathie', tri.koag)}
        <text x={130} y={252} textAnchor="middle" className="fig-note">
          {nBad === 0 ? 'Trias durchbrochen' : `${nBad} von 3 aktiv`}
        </text>
        {checks.map((c, i) => (
          <g key={c.key} transform={`translate(290 ${24 + i * 38})`}>
            <text x={0} y={0} className="fig-label" style={{ fill: c.ok ? 'var(--brand)' : 'var(--bad)' }}>
              {c.ok ? '✓' : '✗'} {c.label}: {fmt[c.key](c.value)}
            </text>
            <text x={0} y={17} className="fig-note">
              Ziel {c.target}
              {c.ok ? '' : ` → ${c.action}`}
            </text>
          </g>
        ))}
      </svg>
      <div className="controls">
        <Slider label="Temperatur" min={31} max={38} step={0.5} value={v.temp} onChange={set('temp')} format={fmt.temp} />
        <Slider label="pH" min={6.9} max={7.45} step={0.01} value={v.ph} onChange={set('ph')} format={fmt.ph} />
        <Slider label="ionisiertes Kalzium" min={0.6} max={1.3} step={0.05} value={v.ca} onChange={set('ca')} format={fmt.ca} />
        <Slider label="Fibrinogen" min={0.4} max={4} step={0.1} value={v.fib} onChange={set('fib')} format={fmt.fib} />
        <Slider label="Thrombozyten" min={20} max={250} step={10} value={v.plt} onChange={set('plt')} format={fmt.plt} />
        <Slider label="Hämoglobin" min={4} max={12} step={0.5} value={v.hb} onChange={set('hb')} format={fmt.hb} />
        <p className="muted small">
          Zusätzlich frühzeitig Tranexamsäure (innerhalb von 3 h), bei Massivtransfusion FFP zu EK 1:2 bis 1:1 und möglichst viskoelastisch
          gesteuerte Faktorengabe. Fibrinogen fällt als erster Faktor kritisch ab.
        </p>
      </div>
    </Figure>
  )
}
