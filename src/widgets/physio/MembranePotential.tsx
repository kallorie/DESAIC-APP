import { useState } from 'react'
import Figure, { type FigureProps } from '../../components/Figure'
import Slider from '../Slider'
import { goldman, IONS, nernst, REST_PERM } from './models/neuro'

/**
 * Gleichgewichtspotenziale und Ruhemembranpotenzial: Wie extrazelluläres
 * Kalium und die Natriumpermeabilität das Potenzial verschieben.
 */

const W = 560
const H = 290
const PAD = { l: 62, r: 20, t: 20, b: 40 }
const V_MIN = -110
const V_MAX = 80

const de = (v: number, d = 0) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })

export default function MembranePotential(props: FigureProps) {
  const [kOut, setKOut] = useState<number>(IONS.k.out)
  const [pNa, setPNa] = useState<number>(REST_PERM.pNa)

  const ek = nernst(kOut, IONS.k.in)
  const ena = nernst(IONS.na.out, IONS.na.in)
  const ecl = nernst(IONS.cl.out, IONS.cl.in, IONS.cl.valence)
  const vm = goldman({
    pK: 1,
    pNa,
    pCl: REST_PERM.pCl,
    kOut,
    kIn: IONS.k.in,
    naOut: IONS.na.out,
    naIn: IONS.na.in,
    clOut: IONS.cl.out,
    clIn: IONS.cl.in,
  })

  const x = (mv: number) => PAD.l + ((mv - V_MIN) / (V_MAX - V_MIN)) * (W - PAD.l - PAD.r)
  const rows = [
    { label: 'E(K⁺)', value: ek, color: 'var(--fig-ven)' },
    { label: 'E(Cl⁻)', value: ecl, color: 'var(--violet)' },
    { label: 'E(Na⁺)', value: ena, color: 'var(--fig-art)' },
  ]

  return (
    <Figure title="Gleichgewichtspotenziale und Ruhepotenzial" interactive {...props}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Ruhemembranpotenzial ${de(vm)} Millivolt`}>
        {[-100, -80, -60, -40, -20, 0, 20, 40, 60, 80].map((v) => (
          <g key={v}>
            <line x1={x(v)} x2={x(v)} y1={PAD.t} y2={H - PAD.b} className="grid" />
            <text x={x(v)} y={H - PAD.b + 18} textAnchor="middle" className="tick">
              {v}
            </text>
          </g>
        ))}
        <text x={(PAD.l + W - PAD.r) / 2} y={H - 8} textAnchor="middle" className="axis-label">
          Potenzial [mV]
        </text>

        {rows.map((r, i) => {
          const y = PAD.t + 30 + i * 36
          return (
            <g key={r.label}>
              <text x={PAD.l - 10} y={y + 4} textAnchor="end" className="fig-label">
                {r.label}
              </text>
              <line x1={x(V_MIN)} x2={x(r.value)} y1={y} y2={y} stroke={r.color} strokeWidth="6" opacity="0.25" />
              <circle cx={x(r.value)} cy={y} r="6" fill={r.color} />
              <text x={x(r.value) + 10} y={y + 4} className="fig-value" style={{ fill: r.color }}>
                {de(r.value)} mV
              </text>
            </g>
          )
        })}

        {/* Ruhepotenzial */}
        <line x1={x(vm)} x2={x(vm)} y1={PAD.t} y2={H - PAD.b} stroke="var(--fig-line)" strokeWidth="2.4" />
        <text x={x(vm)} y={PAD.t - 6} textAnchor="middle" className="fig-label">
          Vm {de(vm)} mV
        </text>
        <line x1={x(-55)} x2={x(-55)} y1={PAD.t} y2={H - PAD.b} className="fig-dash" />
        <text x={x(-55)} y={H - PAD.b - 6} textAnchor="middle" className="fig-note">
          Schwelle
        </text>
      </svg>

      <div className="controls">
        <Slider label="Kalium extrazellulär" value={kOut} min={2} max={9} step={0.1} unit="mmol/l" onChange={setKOut} format={(v) => de(v, 1)} />
        <Slider
          label="Natriumpermeabilität, relativ zu PK"
          value={pNa}
          min={0.01}
          max={1}
          step={0.01}
          onChange={setPNa}
          format={(v) => de(v, 2)}
        />
        <p className="muted small">
          Das Ruhepotenzial folgt dem Kalium, weil die Membran in Ruhe fast nur für Kalium durchlässig ist. Steigt das extrazelluläre
          Kalium, wird die Zelle depolarisiert und nähert sich der Schwelle. Steigt die Natriumpermeabilität, wandert das Potenzial in
          Richtung des Natriumgleichgewichts: der Vorgang des Aktionspotenzials.
        </p>
      </div>
    </Figure>
  )
}
