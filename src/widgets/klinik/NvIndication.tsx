import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { de } from '../physio/lib/scale'
import { kdigoStage, rrtReasons } from './models/nierenersatz'

/**
 * Akute Nierenschädigung: KDIGO-Stadium aus Kreatinin und Urin sowie die
 * Notfallindikationen zur Nierenersatztherapie (AEIOU). Ein Stadium allein
 * ist keine Indikation; entscheidend sind refraktäre Komplikationen.
 */

export default function NvIndication(props: FigureProps) {
  const [crBase, setCrBase] = useState(0.9)
  const [cr, setCr] = useState(2.1)
  const [urine, setUrine] = useState(0.4)
  const [hours, setHours] = useState(14)
  const [ph, setPh] = useState(7.22)
  const [k, setK] = useState(6.1)
  const [overload, setOverload] = useState(false)
  const [uremia, setUremia] = useState(false)
  const [intox, setIntox] = useState(false)
  const stage = kdigoStage(crBase, cr, urine, hours)
  const reasons = rrtReasons({ ph, k, overload, uremia, intox })
  const n = reasons.filter((r) => r.present).length
  const verdict =
    n > 0
      ? 'Nierenersatztherapie indiziert (refraktäre Komplikation)'
      : stage === 3
        ? 'Stadium 3 ohne Notfallindikation: individuell abwägen, engmaschig überwachen'
        : 'Keine Notfallindikation: Ursachen behandeln, Nephrotoxine meiden'
  const stageColor = ['var(--brand)', 'var(--fig-cond)', 'var(--fig-art)', 'var(--bad)'][stage]
  const toggles: [string, boolean, (b: boolean) => void][] = [
    ['Lungenödem, diuretikarefraktär', overload, setOverload],
    ['urämische Symptome', uremia, setUremia],
    ['dialysierbare Intoxikation', intox, setIntox],
  ]
  return (
    <Figure title="KDIGO-Stadium und Indikation zur Nierenersatztherapie" interactive {...props}>
      <div className="chips row">
        {toggles.map(([label, on, set]) => (
          <button key={label} type="button" className={`chip ${on ? 'on' : ''}`} onClick={() => set(!on)}>
            {label}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 720 250" className="chart" role="img" aria-label={`KDIGO-Stadium ${stage}; ${verdict}`}>
        {[0, 1, 2, 3].map((s) => (
          <g key={s}>
            <rect
              x={14 + s * 62}
              y={20}
              width={56}
              height={56}
              rx={8}
              fill={s === stage ? stageColor : 'var(--surface)'}
              opacity={s === stage ? 0.85 : 1}
              stroke={s === stage ? stageColor : 'var(--fig-line)'}
            />
            <text
              x={42 + s * 62}
              y={55}
              textAnchor="middle"
              className="fig-value"
              style={{ fontSize: 20, fill: s === stage ? 'var(--surface)' : 'var(--muted)' }}
            >
              {s}
            </text>
          </g>
        ))}
        <text x={14} y={100} className="fig-note">
          KDIGO-Stadium · Kreatinin {de(cr / crBase, 1)}-fach
        </text>
        <text x={14} y={118} className="fig-note">
          Urin {de(urine, 2)} ml/kg/h über {hours} h
        </text>
        {reasons.map((r, i) => (
          <g key={r.id} transform={`translate(${300 + (i % 2) * 210} ${24 + Math.floor(i / 2) * 48})`}>
            <circle
              cx={14}
              cy={10}
              r={14}
              fill={r.present ? 'var(--bad)' : 'var(--surface)'}
              stroke={r.present ? 'var(--bad)' : 'var(--fig-line)'}
            />
            <text x={14} y={15} textAnchor="middle" className="fig-label" style={{ fill: r.present ? 'var(--surface)' : 'var(--muted)' }}>
              {r.id}
            </text>
            <text x={36} y={8} className="fig-label" style={{ fill: r.present ? 'var(--bad)' : 'var(--text)' }}>
              {r.label}
            </text>
            <text x={36} y={24} className="fig-note" style={{ fontSize: 11 }}>
              {r.detail}
            </text>
          </g>
        ))}
        <rect
          x={14}
          y={170}
          width={692}
          height={54}
          rx={8}
          fill="var(--surface)"
          stroke={n > 0 ? 'var(--bad)' : 'var(--fig-line)'}
          strokeWidth={n > 0 ? 2 : 1}
        />
        <text x={30} y={202} className="fig-label" style={{ fill: n > 0 ? 'var(--bad)' : 'var(--text)' }}>
          {verdict}
        </text>
      </svg>
      <div className="controls">
        <Slider
          label="Kreatinin vorher"
          min={0.5}
          max={2}
          step={0.1}
          value={crBase}
          onChange={setCrBase}
          format={(v) => `${de(v, 1)} mg/dl`}
        />
        <Slider label="Kreatinin aktuell" min={0.5} max={6} step={0.1} value={cr} onChange={setCr} format={(v) => `${de(v, 1)} mg/dl`} />
        <Slider
          label="Urinausscheidung"
          min={0}
          max={1.5}
          step={0.05}
          value={urine}
          onChange={setUrine}
          format={(v) => `${de(v, 2)} ml/kg/h`}
        />
        <Slider label="über" min={2} max={30} step={1} value={hours} onChange={setHours} format={(v) => `${v} h`} />
        <Slider label="pH" min={6.95} max={7.45} step={0.01} value={ph} onChange={setPh} format={(v) => de(v, 2)} />
        <Slider label="Kalium" min={3.5} max={8} step={0.1} value={k} onChange={setK} format={(v) => `${de(v, 1)} mmol/l`} />
        <p className="muted small">
          Grenzwerte gerundet; vorausgesetzt ist, dass konservative Maßnahmen versagen. Ein früherer, rein stadienbasierter Beginn hat in
          großen Studien das Überleben nicht verbessert.
        </p>
      </div>
    </Figure>
  )
}
